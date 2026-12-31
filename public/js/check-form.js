// The free check as one scene: the visitor picks the business as a photograph, the photograph fills the screen, and a phone shows
// what a customer asks ChatGPT, three hidden names and the visitor's own place. After that: where to send the names.
// Sends to Mango's own endpoint (worker/check-form.js), which tells the team on Telegram and saves the lead in Mango Loop.
(function () {
  var box = document.querySelector('[data-ckt]'), form = document.getElementById('wf-form-Kostenloser-Check');
  if (!box || !form) return;
  var $ = function (s, r) { return (r || box).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || box).querySelectorAll(s)); };
  var HOOK = 'https://mango-check.mangostudio.workers.dev/', loaded = Date.now(), en = document.documentElement.lang === 'en', still = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
  var intro = $('.ckt-i'), stage = $('.ckt-s'), bg = $('.ckt-b'), steps = $$('.ckt-f'), bars = $$('.ckt-z i'), back = $('.ckt-z button'), done = $('.ckt-d'), fail = $('.fl-e'), btn = $('[type="submit"]', form), ort = $('#ckt-ort');
  var chat = { q: $('.gp-q'), dot: $('.ckt-dot'), r: $('.ckt-r'), li: $('.ckt-li'), me: $('.is-me'), hi: $('.ckt-hi'), c: $('.ckt-c span') };
  var ku = $('.ckt-ku'), X = {}, at = 0, art = null, tile = null, timers = [];
  $$('#ckt-x li').forEach(function (l) { var b = $('b', l); X[l.dataset.k] = b ? { q: b.textContent, p: $('i', l).textContent, t: $('span', l).textContent, r: $('em', l).textContent, d: $$('q', l).map(function (x) { return x.textContent; }), s: $('small', l).textContent } : l.textContent; });
  var later = function (f, ms) { timers.push(setTimeout(f, still ? 0 : ms)); }, stop = function () { timers.forEach(clearTimeout); timers = []; };

  // Small forms on other pages pass the website and the topic along in the address.
  var q = new URLSearchParams(location.search), get = function (k) { return (q.get(k) || '').replace(/[^\w\/.-]/g, '').slice(0, 60); };
  if (q.get('website')) form.elements['Website'].value = q.get('website').slice(0, 256);
  var from = get('von'), theme = get('thema'), li = theme && document.querySelector('#ck-themen [data-k="' + theme + '"]');
  if (li) { document.getElementById('h1').textContent = li.querySelector('b').textContent + (en ? ': your free check' : ': Ihr kostenloser Check'); $('.ph-l').textContent = li.querySelector('span').textContent; document.documentElement.classList.add('ck-thema'); box.classList.add('is-ohne');
    // Place, list and phone are about ChatGPT and only fit the visibility check
    steps.splice(0, 2).forEach(function (s) { s.remove(); }); bars.splice(0, 2).forEach(function (b) { b.remove(); });
    $('[data-q="q2"] legend').textContent = en ? 'What budget feels comfortable for you?' : 'Welches Budget fühlt sich für Sie gut an?'; $('.is-ziel legend').textContent = en ? 'Where should we send your result?' : 'Wohin schicken wir Ihr Ergebnis?'; btn.textContent = en ? 'Send me my result' : 'Mein Ergebnis anfordern'; }
  // Where the visitor came from: ?src=, ?utm_source=, the page before, or the app the page is opened in
  var ref = document.referrer, ua = navigator.userAgent, src = get('src') || get('utm_source') || (/tiktok/i.test(ref) || /musical_ly|bytedance|tiktok/i.test(ua) ? 'tiktok' : /instagram/i.test(ref + ua) ? 'instagram' : /linkedin/i.test(ref) ? 'linkedin' : /chatgpt|openai/i.test(ref) ? 'chatgpt' : /google\./i.test(ref) ? 'google' : '');
  if (location.search && window.history.replaceState) history.replaceState(null, '', location.pathname);

  /* The phone */
  var ask = function (v) { return art.t.replace('{Ort}', v); };
  var write = function () { var v = ort.value.trim(), p = art.t.split('{Ort}'); chat.c.textContent = ''; chat.c.append(p[0]); var m = document.createElement(v ? 'b' : 'i'); m.textContent = v || art.p; chat.c.append(m, p[1]); chat.c.parentElement.classList.add('is-on'); chat.hi.hidden = false; };
  // Moves rows of the list to their new place instead of letting them jump
  var place = function (n, cls) { var L = [].slice.call(chat.li.children), a = L.map(function (e) { return e.offsetTop; }), rest = L.filter(function (e) { return e !== chat.me; }); chat.li.insertBefore(chat.me, rest[n] || null); chat.me.className = 'is-me' + (cls ? ' ' + cls : ''); if (still || !chat.me.animate) return; L.forEach(function (e, i) { var d = a[i] - e.offsetTop; if (d) e.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.3,1.25,.4,1)' }); }); };
  var reset = function () { stop(); chat.q.hidden = chat.r.hidden = chat.dot.hidden = true; $('.ckt-c').hidden = false; chat.li.className = 'ckt-li'; place(9); chat.me.firstElementChild.textContent = en ? 'You?' : 'Sie?'; write(); };
  var answer = function () {
    stop(); var v = ort.value.trim(); chat.q.textContent = ask(v); chat.q.hidden = false; chat.hi.hidden = true; chat.c.parentElement.classList.remove('is-on'); chat.c.textContent = X.stelle; chat.dot.hidden = false; chat.r.hidden = true; chat.li.className = 'ckt-li'; box.classList.add('is-warten');
    later(function () { chat.dot.hidden = true; chat.r.hidden = false; var p = chat.r.firstElementChild, w = art.r.split(' '); p.textContent = still ? art.r : ''; if (!still) w.forEach(function (x, i) { later(function () { p.textContent += (i ? ' ' : '') + x; }, i * 55); });
      [1, 2, 3, 4].forEach(function (n) { later(function () { chat.li.className = 'ckt-li is-' + n; }, w.length * 55 + n * 230); }); later(function () { box.classList.remove('is-warten'); }, w.length * 55 + 900); }, 1000);
  };

  /* From question to question */
  var show = function (n, focus) {
    at = Math.max(0, Math.min(steps.length - 1, n)); var s = steps[at], k = s.dataset.q;
    steps.forEach(function (x) { x.hidden = x !== s; }); bars.forEach(function (b, i) { b.className = i < at ? 'is-on' : i === at ? 'is-on is-now' : ''; }); box.dataset.at = k;
    if (k === 'ort') { reset(); ort.placeholder = art.p; $('legend', s).textContent = art.q; }
    // Question 2 shows the place at the top it asks about, 3 and 4 what comes of it: a new customer writes
    if (!li) { if (k === 'q2') later(function () { place(0, 'is-top'); }, 450); if (/q[34]/.test(k)) place(0, 'is-top'); if (k !== 'ziel') { ku.hidden = !/q[34]/.test(k); $$('span', ku).forEach(function (x, i) { x.textContent = art.d[i]; }); ku.lastElementChild.hidden = k !== 'q4'; } else ku.hidden = true; }
    if (focus && !(touch && /ort|ziel/.test(k))) { var el = $$('input', s).filter(function (x) { return x.checked || (x.type !== 'radio' && !x.value); })[0] || $('input', s); setTimeout(function () { el.focus({ preventScroll: true }); }, still ? 0 : k === 'ort' ? 820 : 60); }
    if (stage.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
  };
  var full = function (f) { return '/m/' + f + (innerWidth < 700 ? '-h' : '') + '.webp'; };
  var open = function (b) {
    tile = b; art = X[b.dataset.k]; art.n = b.textContent.trim(); art.k = b.dataset.k;
    var a = $('img', b).getBoundingClientRect(), f = b.dataset.f; bg.onerror = function () { bg.onerror = null; bg.src = '/m/' + f + '.webp'; }; bg.src = full(f); bg.className = 'ckt-b is-' + b.dataset.k; stage.style.setProperty('--t', 'url(/m/tl-' + b.dataset.k + '.webp)');
    stage.classList.add('is-neu'); setTimeout(function () { stage.classList.remove('is-neu'); }, 1300); stage.hidden = false; box.classList.add('is-auf'); show(0, true);
    if (!still && stage.animate) { var s = stage.getBoundingClientRect(), from = 'inset(' + [a.top - s.top, s.right - a.right, s.bottom - a.bottom, a.left - s.left].map(function (x) { return Math.max(0, x) + 'px'; }).join(' ') + ' round 14px)'; stage.animate([{ clipPath: from }, { clipPath: 'inset(0 round 16px)' }], { duration: 760, easing: 'cubic-bezier(.7,0,.15,1)' }); }
    if (innerWidth < 900) { var y = box.getBoundingClientRect().top; if (y < 0 || y > 90) scrollTo({ top: scrollY + y - 72, behavior: still ? 'auto' : 'smooth' }); }
  };
  $$('.ckt-t button').forEach(function (b) { b.addEventListener('pointerenter', function () { new Image().src = full(b.dataset.f); }, { once: true }); b.addEventListener('click', function () { open(b); }); });
  back.addEventListener('click', function () { box.classList.remove('is-warten'); if (at) { show(at - 1, true); return; } stop(); stage.hidden = true; box.classList.remove('is-auf'); if (tile) tile.focus({ preventScroll: true }); });
  var send = function () { if (!ort.value.trim()) { ort.focus(); $('.ckt-o').animate && $('.ckt-o').animate([{ translate: '0' }, { translate: '-7px' }, { translate: '6px' }, { translate: '-3px' }, { translate: '0' }], 300); return; } ort.blur(); show(1, false); answer(); };
  if (!li) { ort.addEventListener('input', write); $('[data-ask]').addEventListener('click', send); }

  // A tap or Enter goes on at once. Moving through the answers with the arrow keys does not.
  var arrow = false, next = function (r) {
    if (!li) { if (r.name === 'q1') { stop(); chat.li.className = 'ckt-li is-4'; place(r.value === 'yes' ? 0 : r.value === 'sometimes' ? 2 : 3); } }
    var n = at; setTimeout(function () { if (at === n) show(n + 1, true); }, still ? 0 : r.name === 'q1' || r.name === 'q2' ? 620 : 340);
  };
  form.addEventListener('keydown', function (e) { if (e.target === ort && e.key === 'Enter') { e.preventDefault(); send(); return; } if (e.target.type !== 'radio') return; arrow = /^Arrow/.test(e.key); if (e.key === 'Enter') { e.preventDefault(); e.target.checked = true; next(e.target); } });
  form.addEventListener('click', function (e) { if (e.target.type !== 'radio') return; if (arrow) { arrow = false; return; } next(e.target); });
  var host = function () { return String(form.elements['Website'].value || '').trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[\/?#]/)[0]; };
  form.elements['Website'].addEventListener('input', function () { chat.me.firstElementChild.textContent = host() || (en ? 'You?' : 'Sie?'); });

  // A field people never see. Programs that fill in every field give themselves away here.
  var trap = document.createElement('input');
  trap.type = 'text'; trap.name = 'Faxnummer'; trap.tabIndex = -1; trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true');
  trap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0'; form.appendChild(trap);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (at < steps.length - 1) return;
    fail.hidden = true;
    var v = function (n) { var el = form.elements[n]; return el ? String(el.value || '').trim() : ''; };
    var ct = form.elements['WhatsApp'], to = v('WhatsApp'), mail = /^\S+@\S+\.\S+$/.test(to) ? to : '';
    ct.setCustomValidity(!to || mail || to.replace(/\D/g, '').length > 6 ? '' : (en ? 'Please enter a phone number or an email address.' : 'Bitte geben Sie eine Telefonnummer oder eine E-Mail-Adresse ein.')); ct.oninput = function () { ct.setCustomValidity(''); };
    if (!form.reportValidity()) return;
    var cheap = /^(open|to 500)$/.test(v('q2')), hot = !cheap && v('q2') && v('q3') !== 'someone else' && /^this/.test(v('q4')), site = host() || v('Website');
    var showDone = function () {
      form.hidden = true; done.hidden = false; back.parentElement.hidden = true; $('[data-wa]').hidden = !!mail; $('[data-mail]').hidden = !mail; $('[data-hot]').hidden = !hot; $('[data-self]').hidden = !cheap || !!li; box.dataset.at = 'fertig';
      // The phone locks and shows the message that is on its way
      var k = $('.ckt-k'); if (!li) $('img', k).src = '/m/' + art.s + '.webp'; $('.ckt-m span').textContent = X.msg.replace('{Name}', v('Vorname').split(' ')[0]).replace('{Seite}', site); k.hidden = false;
      done.focus({ preventScroll: true }); if (stage.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
    };
    // Filled trap or a submit within two seconds of loading: treat as a program, send nothing.
    if (trap.value || Date.now() - loaded < 2000) { showDone(); return; }
    var data = {
      'Website': v('Website'), 'Vorname': v('Vorname'), 'Firmenname': (site + ' · ' + art.n + (v('Ort') ? ', ' + v('Ort') : '')).slice(0, 160),
      // The Worker wants an email, so a phone number gets a placeholder on .invalid, a domain that can never receive mail.
      'WhatsApp': mail ? 'per E-Mail' : to, 'E-Mail': mail || 'keine-email-' + to.replace(/\D/g, '') + '@mangostudio.invalid', 'Follow-up-E-Mails': 'false',
      // At most 80 characters reach Telegram, so the answers come first
      'Branche': [li ? theme : 'KI ' + (v('q1') || '-'), v('q2'), v('q3'), v('q4'), src || from].filter(Boolean).join(' | '),
      trap: '', pageUrl: location.origin + location.pathname + (from || src ? '?von=' + (from || src) : '')
    };
    btn.disabled = true;
    // Nobody should wait for the filing system: after a second the thank-you appears, a failure brings the form back.
    var early = setTimeout(showDone, 1000);
    fetch(HOOK, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(function (r) {
      if (!r.ok) throw new Error('status ' + r.status);
      clearTimeout(early); if (done.hidden) showDone();
      if (window.gtag) window.gtag('event', 'check_abgeschickt');
    }).catch(function () { clearTimeout(early); form.hidden = false; done.hidden = true; $('.ckt-k').hidden = true; back.parentElement.hidden = false; box.dataset.at = 'ziel'; fail.hidden = false; btn.disabled = false; });
  });
  var erg = document.querySelector('[data-da]'); if (erg && !still && 'IntersectionObserver' in window && erg.getBoundingClientRect().top > innerHeight) { erg.classList.add('is-vor'); var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { erg.classList.remove('is-vor'); io.disconnect(); } }, { threshold: .35 }); io.observe(erg); }
})();
