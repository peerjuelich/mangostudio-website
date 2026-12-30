// Website plan for 39 euros: the plan viewer and the order form.
(function () {
  var box = document.querySelector('[data-pln]'), en = document.documentElement.lang === 'en';
  if (box) {
    var tabs = [].slice.call(box.querySelectorAll('[role=tab]')), panes = [].slice.call(box.querySelectorAll('[role=tabpanel]'));
    var pick = function (n, f) { tabs.forEach(function (t, i) { t.setAttribute('aria-selected', i === n); t.tabIndex = i === n ? 0 : -1; panes[i].hidden = i !== n; }); if (f) tabs[n].focus(); };
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { pick(i); }); t.addEventListener('keydown', function (e) { var d = /^Arrow(Down|Right)$/.test(e.key) ? 1 : /^Arrow(Up|Left)$/.test(e.key) ? -1 : 0; if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true); } }); });
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-copy]'); if (!b || !navigator.clipboard) return; var was = b.dataset.was || (b.dataset.was = b.textContent); navigator.clipboard.writeText([].map.call(b.closest('.pln-c').querySelectorAll('[data-prompt] p'), function (p) { return p.textContent; }).join('\n\n')).then(function () { b.textContent = en ? 'Copied' : 'Kopiert'; setTimeout(function () { b.textContent = was; }, 1600); }); });
  }
  var form = document.getElementById('plan-form'); if (!form) return;
  var loaded = Date.now(), done = form.parentElement.querySelector('.plo-d'), fail = form.querySelector('.fl-e'), btn = form.querySelector('[type=submit]'), pay = form.dataset.pay;
  var trap = document.createElement('input'); trap.type = 'text'; trap.name = 'Faxnummer'; trap.tabIndex = -1; trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true'); trap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0'; form.appendChild(trap);
  form.addEventListener('submit', function (e) {
    e.preventDefault(); fail.hidden = true;
    var v = function (n) { return String(form.elements[n].value || '').trim(); }, tel = v('WhatsApp'), t = form.elements['WhatsApp'];
    t.setCustomValidity(tel.replace(/\D/g, '').length > 6 ? '' : (en ? 'Please enter your WhatsApp number.' : 'Bitte geben Sie Ihre WhatsApp-Nummer ein.')); t.oninput = function () { t.setCustomValidity(''); };
    if (!form.reportValidity()) return;
    var ok = function () { form.hidden = true; done.hidden = false; done.focus({ preventScroll: true }); if (done.getBoundingClientRect().top < 0) done.scrollIntoView({ block: 'center' }); };
    if (trap.value || Date.now() - loaded < 2000) { ok(); return; }
    btn.disabled = true;
    fetch('https://mango-check.mangostudio.workers.dev/', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      Art: 'plan', Website: v('Website'), Vorname: 'WEBSITE-PLAN 39 €', Firmenname: v('Angebot'), WhatsApp: tel, 'E-Mail': 'keine-email-' + tel.replace(/\D/g, '') + '@mangostudio.invalid', 'Follow-up-E-Mails': 'false',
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
