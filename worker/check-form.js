// Cloudflare Worker for the free check form on mangostudio.ai.
// The website posts the form here. The Worker tells the team on Telegram and saves the lead
// in Mango Loop. It replaces the n8n workflow. Secrets live in the Worker, never in the website.
//
// Secrets (wrangler secret put ...):
//   TELEGRAM_BOT_TOKEN   token of the bot "AA Lead Sub Mango Bot"
//   LOOP_AUTH_NAME       header name Mango Loop expects (same as the n8n credential "Mango Loop · audit funnel")
//   LOOP_AUTH_VALUE      header value of that credential
//   STRIPE_WEBHOOK_SECRET  signing secret (whsec_...) of the Stripe webhook that points to <worker address>/stripe.
//                        As long as it is missing, a website plan order is reported at once, marked as not paid.
//   TURNSTILE_SECRET     optional. If set, every request needs a valid Turnstile token.
// Variables (wrangler.toml [vars]):
//   TELEGRAM_CHATS       comma-separated chat ids
//   LOOP_URL             e.g. https://loop.mangostudio.ai/v1/forms/Kostenloser%20Check
//   ALLOWED_ORIGINS      comma-separated origins allowed to post
// Storage (wrangler.toml [[kv_namespaces]]):
//   ORDERS               website plan orders until they are paid, deleted after 30 days
//
// Website plan, 39 euros: the order is kept in ORDERS and nobody is told. When Stripe reports the payment to /stripe,
// the team gets one Telegram message with the whole order.

const clean = (v, max = 300) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const DAYS = 60 * 60 * 24;
const berlin = (d) => d.toLocaleString('de-DE', { timeZone: 'Europe/Berlin' });

// Tells every chat. Answers with one true or false per chat.
const tell = (env, lines) => {
  const text = lines.filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
  const chats = (env.TELEGRAM_CHATS || '').split(',').map((s) => s.trim()).filter(Boolean);
  return Promise.all(chats.map((chat_id) =>
    fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id, text: esc(text), parse_mode: 'HTML', disable_web_page_preview: true }),
    }).then((r) => r.ok).catch(() => false)));
};

// Only Stripe can sign with our secret. Older than five minutes counts as a replay.
const signed = async (raw, header, secret) => {
  const parts = header.split(',').map((x) => x.trim().split('='));
  const t = (parts.find(([k]) => k === 't') || [])[1];
  if (!t || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  for (const [k, v] of parts) {
    if (k !== 'v1' || !/^[0-9a-f]{64}$/.test(v || '')) continue;
    const bytes = Uint8Array.from(v.match(/../g), (h) => parseInt(h, 16));
    if (await crypto.subtle.verify('HMAC', key, bytes, enc.encode(`${t}.${raw}`))) return true;
  }
  return false;
};

// Stripe says that somebody paid.
const paid = async (request, env) => {
  const done = (status, text) => new Response(text, { status });
  if (request.method !== 'POST' || !env.STRIPE_WEBHOOK_SECRET) return done(404, 'not found');
  const raw = await request.text();
  if (!await signed(raw, request.headers.get('Stripe-Signature') || '', env.STRIPE_WEBHOOK_SECRET)) return done(400, 'signature');
  let event; try { event = JSON.parse(raw); } catch { return done(400, 'json'); }
  if (!['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event.type)) return done(200, 'ignored');
  const pay = event.data.object, ref = clean(pay.client_reference_id, 200);
  // Bank debits report "completed" before the money is there. Their second event comes when it is.
  if (pay.payment_status !== 'paid') return done(200, 'not paid yet');
  // Other Stripe payments of the company are none of our business here.
  if (!ref.startsWith('wp-')) return done(200, 'other payment');
  if (await env.ORDERS.get(`paid:${pay.id}`)) return done(200, 'known');
  const o = JSON.parse(await env.ORDERS.get(ref) || '{}'), who = pay.customer_details || {};
  const digits = (o.whatsapp || '').replace(/^00/, '').replace(/\D/g, '');
  const sent = await tell(env, [
    `✅ Website-Plan BEZAHLT, ${((pay.amount_total || 0) / 100).toFixed(2).replace('.', ',')} ${clean(pay.currency, 5).toUpperCase()}`,
    '',
    who.name ? `👤 ${clean(who.name, 120)}` : '',
    o.company ? `🏢 ${o.company}` : '',
    `🌐 ${o.website || ref.replace(/^wp-[a-z0-9]+-/, '').replace(/_/g, '.')}`,
    o.tool ? `🛠 ${o.tool}` : '',
    o.language ? `Sprache: ${o.language === 'en' ? 'Englisch' : 'Deutsch'}` : '',
    '',
    digits ? `📱 ${o.whatsapp}` : '',
    digits ? `Chat öffnen: https://wa.me/${digits}` : '',
    o.email ? `✉️ ${o.email}` : '',
    who.email && who.email !== o.email ? `✉️ bei Stripe: ${clean(who.email, 160)}` : '',
    o.website ? '' : 'Die Angaben aus dem Formular fehlen. Sie stehen in Mango Loop.',
    '',
    `Lieferung bis ${berlin(new Date(Date.now() + 2 * DAYS * 1000))}`,
  ]);
  // Telegram did not take it: an error makes Stripe try again later.
  if (!sent.some(Boolean)) return done(500, 'telegram');
  await env.ORDERS.put(`paid:${pay.id}`, '1', { expirationTtl: 30 * DAYS });
  return done(200, 'ok');
};

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname === '/stripe') return paid(request, env);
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

    // 1. A website plan waits for its payment. Everything else goes to Telegram at once.
    const plan = clean(body.Art) === 'plan', ref = clean(body.Bestellung, 200);
    let waits = false;
    if (plan && env.STRIPE_WEBHOOK_SECRET && env.ORDERS && /^wp-[\w-]+$/.test(ref)) {
      const order = { website: lead.website, company: lead.company, whatsapp: lead.whatsapp, email: lead.email, tool: clean(body.Werkzeug, 60), language: /\/en(\/|$)/.test(lead.page) ? 'en' : 'de' };
      waits = await env.ORDERS.put(ref, JSON.stringify(order), { expirationTtl: 30 * DAYS }).then(() => true).catch(() => false);
    }
    // Plain text, so nothing a visitor types can break the message.
    const telegram = waits ? [true] : await tell(env, [
      plan ? '⏳ Website-Plan 39 €, NOCH NICHT BEZAHLT' : '📥 Kostenloser Check (Website)',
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
      berlin(now),
    ]);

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
