// The free check: four questions, one tap each, then where to send the result.
// Sends to Mango's own endpoint (worker/check-form.js), which tells the team on Telegram and saves the lead in Mango Loop.
(function () {
  var form = document.getElementById('wf-form-Kostenloser-Check');
  if (!form) return;
  var HOOK = 'https://mango-check.mangostudio.workers.dev/', loaded = Date.now(), en = document.documentElement.lang === 'en';
  var steps = [].slice.call(form.querySelectorAll('.fnl-s')), bars = [].slice.call(form.querySelectorAll('.fnl-b i')), back = form.querySelector('.fnl-z');
  var done = form.parentElement.querySelector('.fnl-d'), fail = form.querySelector('.fl-e'), btn = form.querySelector('[type="submit"]'), at = 0, from = '', theme = '';
  var q = new URLSearchParams(location.search), get = function (k) { return (q.get(k) || '').replace(/[^\w\/.-]/g, '').slice(0, 60); };

  // Small forms on other pages pass the website and the topic along in the address.
  if (q.get('website')) form.elements['Website'].value = q.get('website').slice(0, 256);
  from = get('von'); theme = get('thema');
  var li = theme && document.querySelector('#ck-themen [data-k="' + theme + '"]');
  if (li) { document.getElementById('h1').textContent = li.querySelector('b').textContent + (en ? ': your free check' : ': Ihr kostenloser Check'); document.querySelector('.ckh .ph-l').textContent = li.querySelector('span').textContent; document.documentElement.classList.add('ck-thema');
    // The first question is about ChatGPT and only fits the visibility check
    steps[0].hidden = true; steps.shift(); bars.shift().remove(); }
  // Where the visitor came from: ?src=, ?utm_source=, the page before, or the app the page is opened in
  var ref = document.referrer, ua = navigator.userAgent, src = get('src') || get('utm_source') || (/tiktok/i.test(ref) || /musical_ly|bytedance|tiktok/i.test(ua) ? 'tiktok' : /instagram/i.test(ref + ua) ? 'instagram' : /linkedin/i.test(ref) ? 'linkedin' : /chatgpt|openai/i.test(ref) ? 'chatgpt' : /google\./i.test(ref) ? 'google' : '');
  if (location.search && window.history.replaceState) history.replaceState(null, '', location.pathname);

  var show = function (n, focus) {
    at = Math.max(0, Math.min(steps.length - 1, n));
    steps.forEach(function (s, i) { s.hidden = i !== at; }); bars.forEach(function (b, i) { b.classList.toggle('is-on', i <= at); }); back.hidden = !at;
    if (!focus) return;
    var last = at === steps.length - 1, el = last ? [].slice.call(steps[at].querySelectorAll('input:not([type=hidden])')).filter(function (x) { return !x.value; })[0] : steps[at].querySelector('input:checked') || steps[at].querySelector('input');
    // On a phone the keyboard would cover the form, so the first field waits for a tap
    if (el && !(last && matchMedia('(pointer: coarse)').matches)) el.focus({ preventScroll: true });
    if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: 'center' });
  };
  show(0);
  back.addEventListener('click', function () { show(at - 1, true); });
  // A tap or Enter goes on at once. Moving through the answers with the arrow keys does not.
  var arrow = false;
  form.addEventListener('keydown', function (e) { if (e.target.type !== 'radio') return; arrow = /^Arrow/.test(e.key); if (e.key === 'Enter') { e.preventDefault(); e.target.checked = true; show(at + 1, true); } });
  form.addEventListener('click', function (e) { if (e.target.type !== 'radio') return; if (arrow) { arrow = false; return; } var n = at; setTimeout(function () { if (at === n) show(n + 1, true); }, 180); });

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
    var cheap = /^(open|to 500)$/.test(v('q2')), hot = !cheap && v('q2') && v('q3') !== 'someone else' && /^this/.test(v('q4'));
    var showDone = function () { form.hidden = true; done.hidden = false; done.querySelector('[data-wa]').hidden = !!mail; done.querySelector('[data-mail]').hidden = !mail; done.querySelector('[data-hot]').hidden = !hot; done.querySelector('[data-self]').hidden = !cheap || !!li; done.focus({ preventScroll: true }); if (done.getBoundingClientRect().top < 0) done.scrollIntoView({ block: 'center' }); };
    // Filled trap or a submit within two seconds of loading: treat as a program, send nothing.
    if (trap.value || Date.now() - loaded < 2000) { showDone(); return; }
    var site = v('Website').replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[\/?#]/)[0];
    var data = {
      'Website': v('Website'), 'Vorname': v('Vorname'), 'Firmenname': site || v('Website'),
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
    }).catch(function () { clearTimeout(early); form.hidden = false; done.hidden = true; fail.hidden = false; btn.disabled = false; });
  });
})();
