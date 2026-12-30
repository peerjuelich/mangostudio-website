// Cloudflare Worker for the free check form on mangostudio.ai.
// The website posts the form here. The Worker tells the team on Telegram and saves the lead
// in Mango Loop. It replaces the n8n workflow. Secrets live in the Worker, never in the website.
//
// Secrets (wrangler secret put ...):
//   TELEGRAM_BOT_TOKEN   token of the bot "AA Lead Sub Mango Bot"
//   LOOP_AUTH_NAME       header name Mango Loop expects (same as the n8n credential "Mango Loop · audit funnel")
//   LOOP_AUTH_VALUE      header value of that credential
//   TURNSTILE_SECRET     optional. If set, every request needs a valid Turnstile token.
// Variables (wrangler.toml [vars]):
//   TELEGRAM_CHATS       comma-separated chat ids
//   LOOP_URL             e.g. https://loop.mangostudio.ai/v1/forms/Kostenloser%20Check
//   ALLOWED_ORIGINS      comma-separated origins allowed to post

const clean = (v, max = 300) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
    const cors = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0] || '',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin',
    };
    const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...cors } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return reply(405, { ok: false, error: 'method' });
    if (!allowed.includes(origin)) return reply(403, { ok: false, error: 'origin' });

    let body;
    try { body = await request.json(); } catch { return reply(400, { ok: false, error: 'json' }); }

    // A filled trap field means a program, not a person. Answer ok and do nothing.
    if (clean(body.trap)) return reply(200, { ok: true });

    if (env.TURNSTILE_SECRET) {
      const form = new FormData();
      form.append('secret', env.TURNSTILE_SECRET);
      form.append('response', clean(body.turnstile, 4000));
      form.append('remoteip', request.headers.get('CF-Connecting-IP') || '');
      const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form }).then((r) => r.json()).catch(() => ({}));
      if (!check.success) return reply(403, { ok: false, error: 'turnstile' });
    }

    const lead = {
      website: clean(body.Website), first_name: clean(body.Vorname, 80), company: clean(body.Firmenname, 160),
      whatsapp: clean(body.WhatsApp, 40), email: clean(body['E-Mail'], 160).replace(/^.*@mangostudio\.invalid$/, ''), // placeholder of the short form
      follow_up: body['Follow-up-E-Mails'] === true || body['Follow-up-E-Mails'] === 'true',
      branche: clean(body.Branche, 400), page: clean(body.pageUrl, 300),
    };
    // Website and WhatsApp are enough. An email is optional, but if one is given it has to look like one.
    if (!lead.website || !lead.whatsapp || (lead.email && !/^\S+@\S+\.\S+$/.test(lead.email))) {
      return reply(400, { ok: false, error: 'fields' });
    }
    const requestId = crypto.randomUUID();
    const now = new Date();

    // 1. Telegram, plain text so nothing a visitor types can break the message.
    const text = [
      clean(body.Art) === 'plan' ? '💳 Website-Plan 39 €, neue Bestellung' : '📥 Kostenloser Check (Website)',
      '',
      lead.first_name ? `👤 ${lead.first_name}` : '',
      `🏢 ${lead.company || lead.website}`,
      '',
      `📱 ${lead.whatsapp}`,
      lead.email ? `✉️ ${lead.email}` : '',
      `🌐 ${lead.website}`,
      lead.branche ? `Branche: ${lead.branche}` : '',
      `Follow-up-E-Mails: ${lead.follow_up ? 'ja' : 'nein'}`,
      '',
      now.toLocaleString('de-DE', { timeZone: 'Europe/Berlin' }),
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
    const chats = (env.TELEGRAM_CHATS || '').split(',').map((s) => s.trim()).filter(Boolean);
    const telegram = await Promise.all(chats.map((chat_id) =>
      fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id, text: esc(text), parse_mode: 'HTML', disable_web_page_preview: true }),
      }).then((r) => r.ok).catch(() => false)));

    // 2. Mango Loop, in the flat shape of the Loop form ai-visibility.
    // The visitor does not wait for it: once Telegram has the message, Loop is saved in the background.
    let loop = false;
    if (env.LOOP_URL) {
      const save = fetch(env.LOOP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [env.LOOP_AUTH_NAME]: env.LOOP_AUTH_VALUE },
        body: JSON.stringify({
          submission_id: `ai-visibility-${requestId}`, submitted_at: now.toISOString().replace(/\.\d{3}Z$/, 'Z'),
          name: lead.first_name || lead.company || lead.website, ...(lead.email ? { email: lead.email } : {}), whatsapp: lead.whatsapp, website: lead.website, company: lead.company || lead.website,
          language: /\/en(\/|$)/.test(lead.page) ? 'en' : 'de',
          message: [lead.branche ? `Branche: ${lead.branche}` : '', `Follow-up-E-Mails: ${lead.follow_up ? 'ja' : 'nein'}`].filter(Boolean).join(' | '),
          page_url: lead.page || 'https://mangostudio.ai/kostenloser-check',
        }),
      }).then((r) => r.ok).catch(() => false);
      if (telegram.some(Boolean) && ctx) { ctx.waitUntil(save); loop = 'saving'; } else loop = await save;
    }

    // The visitor sees success if the lead reached at least one place. Nothing reached: say so.
    const delivered = telegram.some(Boolean) || loop;
    if (!delivered) return reply(502, { ok: false, error: 'delivery' });
    return reply(200, { ok: true, telegram: telegram.every(Boolean), loop });
  },
};
