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
  // The list of all countries' number ranges comes from our own server, and only once somebody fills in the form.
  // It runs in the browser: the number goes to nobody.
  var asked = ''; form.addEventListener('focusin', function get() { form.removeEventListener('focusin', get); var s = document.createElement('script'); s.src = '/js/telefon.js'; s.async = true; document.head.appendChild(s); });
  // An old message would keep the browser from submitting at all. Every press on the button is judged anew.
  btn.addEventListener('click', function () { form.elements['WhatsApp'].setCustomValidity(''); form.elements['E-Mail'].setCustomValidity(''); });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); fail.hidden = true;
    var v = function (n) { return String(form.elements[n].value || '').trim(); }, t = form.elements['WhatsApp'], tel = v('WhatsApp').replace(/^00/, '+'), num = tel.replace(/\(0\)/, '').replace(/\D/g, '');
    // With country code, so that the number opens in WhatsApp straight away
    t.setCustomValidity(tel.charAt(0) === '+' && num.length > 7 && num.length < 16 && num.charAt(0) !== '0' ? '' : (en ? 'Please enter the number with its country code, for example +44 7700 900123.' : 'Bitte geben Sie die Nummer mit Ländervorwahl ein, zum Beispiel +49 170 1234567.')); t.oninput = function () { t.setCustomValidity(''); };
    // A digit too many or missing: say it once. Whoever sends the same number again knows it better than the list.
    if (t.validity.valid && window.libphonenumber && asked !== num) { var p = window.libphonenumber.parsePhoneNumberFromString('+' + num); if (!p || !p.isValid()) { asked = num; t.setCustomValidity(en ? 'This number does not exist. Is there a digit too many or missing?' : 'Diese Nummer gibt es so nicht. Ist eine Ziffer zu viel oder fehlt eine?'); } }
    var m = form.elements['E-Mail']; m.setCustomValidity(!v('E-Mail') || /^\S+@\S+\.\S{2,}$/.test(v('E-Mail')) ? '' : (en ? 'Please check your email address.' : 'Bitte prüfen Sie Ihre E-Mail-Adresse.')); m.oninput = function () { m.setCustomValidity(''); };
    if (!form.reportValidity()) return;
    var ok = function () { form.hidden = true; done.hidden = false; done.focus({ preventScroll: true }); if (done.getBoundingClientRect().top < 0) done.scrollIntoView({ block: 'center' }); };
    if (trap.value || Date.now() - loaded < 2000) { ok(); return; }
    btn.disabled = true;
    // One reference per order. Stripe sends it back with the payment, and the worker finds the order again.
    var ref = 'wp-' + Array.from(crypto.getRandomValues(new Uint8Array(8)), function (x) { return (x % 36).toString(36); }).join('') + Date.now().toString(36) + '-' + v('Website').replace(/^https?:\/\//i, '').replace(/[^\w-]+/g, '_').slice(0, 100);
    fetch('https://mango-check.mangostudio.workers.dev/', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      Art: 'plan', Bestellung: ref, Werkzeug: v('Werkzeug'), Website: v('Website'), Vorname: 'WEBSITE-PLAN, NOCH NICHT BEZAHLT', Firmenname: v('Angebot'), WhatsApp: '+' + num, 'E-Mail': v('E-Mail'), 'Follow-up-E-Mails': 'false',
      Branche: 'Website-Plan 39 €, noch nicht bezahlt, gebaut mit ' + v('Werkzeug'), trap: '', pageUrl: location.origin + location.pathname }) })
      .then(function (r) {
        if (!r.ok) throw new Error('status ' + r.status);
        if (!pay) { ok(); return; }
        try { sessionStorage.setItem('ms-plan', en ? 'en' : 'de'); } catch (x) {}
        // The reference travels along and ends with the website, so that Peer also sees in Stripe whose payment it is
        location.href = pay + (pay.indexOf('?') < 0 ? '?' : '&') + 'locale=' + (en ? 'en' : 'de') + '&client_reference_id=' + ref;
      }).catch(function () { fail.hidden = false; btn.disabled = false; });
  });
})();
