// Website plan for 39 euros: five typical mistakes and the order form.
(function () {
  // Pictures further down move once, when they come into view. Without JavaScript or with reduced motion they stand finished.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('is-vor'); io.unobserve(e.target); } }); }, { threshold: .3 }); [].forEach.call(document.querySelectorAll('[data-da]'), function (e) { if (e.getBoundingClientRect().top > innerHeight * .8) { e.classList.add('is-vor'); io.observe(e); } }); }
  var box = document.querySelector('[data-plx]'), en = document.documentElement.lang === 'en';
  if (box) {
    // The five mistakes on the phone: moves on by itself until somebody picks one
    var tabs = [].slice.call(box.querySelectorAll('[role=tab]')), days = [].slice.call(box.querySelectorAll('.cm-d')), at = 0, held = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pick = function (n) { at = (n + tabs.length) % tabs.length; tabs.forEach(function (t, i) { t.setAttribute('aria-selected', i === at); t.tabIndex = i === at ? 0 : -1; days[i].classList.toggle('is-on', i === at); }); };
    var hold = function () { held = true; box.classList.add('is-halt'); };
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { hold(); pick(i); }); t.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); hold(); pick(at + d); tabs[at].focus(); } }); });
    pick(0); if (held) hold(); setInterval(function () { if (!held && !document.hidden && box.getBoundingClientRect().bottom > 200) pick(at + 1); }, 5200);
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-copy]'); if (!b || !navigator.clipboard) return; hold(); var was = b.dataset.was || (b.dataset.was = b.textContent); navigator.clipboard.writeText(b.parentElement.querySelector('.cm-q').textContent).then(function () { b.textContent = en ? 'Copied' : 'Kopiert'; setTimeout(function () { b.textContent = was; }, 1600); }); });
  }
  var form = document.getElementById('plan-form'); if (!form) return;
  var loaded = Date.now(), done = form.parentElement.querySelector('.plo-d'), fail = form.querySelector('.fl-e'), btn = form.querySelector('[type=submit]'), pay = form.dataset.pay;
  var trap = document.createElement('input'); trap.type = 'text'; trap.name = 'Faxnummer'; trap.tabIndex = -1; trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true'); trap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0'; form.appendChild(trap);
  form.addEventListener('submit', function (e) {
    e.preventDefault(); fail.hidden = true;
    var v = function (n) { return String(form.elements[n].value || '').trim(); }, tel = v('WhatsApp'), t = form.elements['WhatsApp'], mail = /^\S+@\S+\.\S+$/.test(tel) ? tel : '';
    t.setCustomValidity(mail || tel.replace(/\D/g, '').length > 6 ? '' : (en ? 'Please enter a phone number or an email address.' : 'Bitte geben Sie eine Telefonnummer oder eine E-Mail-Adresse ein.')); t.oninput = function () { t.setCustomValidity(''); };
    if (!form.reportValidity()) return;
    var ok = function () { form.hidden = true; done.hidden = false; done.focus({ preventScroll: true }); if (done.getBoundingClientRect().top < 0) done.scrollIntoView({ block: 'center' }); };
    if (trap.value || Date.now() - loaded < 2000) { ok(); return; }
    btn.disabled = true;
    fetch('https://mango-check.mangostudio.workers.dev/', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      Art: 'plan', Website: v('Website'), Vorname: 'WEBSITE-PLAN 39 €', Firmenname: v('Angebot'), WhatsApp: mail ? 'per E-Mail' : tel, 'E-Mail': mail || 'keine-email-' + tel.replace(/\D/g, '') + '@mangostudio.invalid', 'Follow-up-E-Mails': 'false',
      Branche: 'Bestellung, Zahlung offen, gebaut mit ' + v('Werkzeug'), trap: '', pageUrl: location.origin + location.pathname }) })
      .then(function (r) {
        if (!r.ok) throw new Error('status ' + r.status);
        if (!pay) { ok(); return; }
        try { sessionStorage.setItem('ms-plan', en ? 'en' : 'de'); } catch (x) {}
        // The website travels along, so that Peer sees in Stripe whose payment it is
        location.href = pay + (pay.indexOf('?') < 0 ? '?' : '&') + 'locale=' + (en ? 'en' : 'de') + '&client_reference_id=' + encodeURIComponent(v('Website').replace(/^https?:\/\//i, '').replace(/[^\w-]+/g, '_').slice(0, 100));
      }).catch(function () { fail.hidden = false; btn.disabled = false; });
  });
})();
