// Booking: opens at once, needs no third party. The wish goes to Mango's own endpoint, Peer confirms the time.
(function () {
  var HOOK = 'https://mango-check.mangostudio.workers.dev/', born = Date.now(), dlg = document.getElementById('bk');
  var days = function (box) {
    if (box.children.length) return; var d = new Date(), n = 0, wd = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], off = ['1-1', '25-12', '26-12', '24-12', '31-12'];
    while (n < 10) { d.setDate(d.getDate() + 1); var w = d.getDay(); if (w === 0 || w === 6 || off.indexOf(d.getDate() + '-' + (d.getMonth() + 1)) > -1) continue;
      var t = d.getDate() + '.' + (d.getMonth() + 1) + '.', l = document.createElement('label'); l.className = 'o';
      l.innerHTML = '<input type="radio" name="Tag" required value="' + wd[w] + ' ' + t + '"><span><b>' + wd[w] + '</b>' + t + '</span>'; box.appendChild(l); n++; }
  };
  [].forEach.call(document.querySelectorAll('[data-bkf]'), function (f) {
    days(f.querySelector('.bkf-d'));
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var v = function (n) { return String((f.elements[n] || {}).value || '').trim(); }, er = f.querySelector('.bkf-e');
      var wish = v('Tag') + ', ' + v('Zeit'), a = f.querySelector('.bkf-a'), k = f.querySelector('.bkf-k'), site = v('Website') || 'noch keine Website';
      var show = function (sent) { k.querySelector('[data-w]').textContent = wish; a.hidden = true; if (k.hidden) { k.hidden = false; k.focus(); } k.classList.toggle('is-sent', sent); k.querySelector('[data-s0]').hidden = sent; k.querySelector('[data-s1]').hidden = !sent; }, ok = function () { show(true); };
      er.hidden = true; if (v('Faxnummer') || Date.now() - born < 2000) return ok();
      show(false); // the answer appears at once, the tick follows when the message has arrived
      fetch(HOOK, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ Website: site, Vorname: v('Name'), Firmenname: 'GESPRÄCHSTERMIN ' + wish + ' | ' + site, WhatsApp: /@/.test(v('Telefon')) ? 'per E-Mail' : v('Telefon'), 'E-Mail': /^\S+@\S+\.\S+$/.test(v('Telefon')) ? v('Telefon') : 'keine-email-' + (v('Telefon').replace(/\D/g, '') || Date.now()) + '@mangostudio.invalid', 'Follow-up-E-Mails': 'false', Branche: 'Gesprächstermin gewünscht: ' + wish + (window.mangoTrade && mangoTrade() ? ', führt ' + mangoTrade().replace(/^/, '') : ''), pageUrl: location.href.split('?')[0] }) })
        .then(function (r) { if (!r.ok) throw 0; ok(); if (window.gtag) window.gtag('event', 'termin_angefragt'); }).catch(function () { k.hidden = true; a.hidden = false; er.hidden = false; er.scrollIntoView({ block: 'nearest' }); });
    });
  });
  if (!dlg || !dlg.showModal) return;
  // The page dims at once, the window follows; closing is one short fade. Same way from every button.
  var out, open = function () { clearTimeout(out); if (!dlg.open) dlg.showModal(); dlg.getBoundingClientRect(); requestAnimationFrame(function () { dlg.classList.add('is-in'); }); dlg.setAttribute('tabindex', '-1'); dlg.focus({ preventScroll: true }); },
    shut = function () { dlg.classList.remove('is-in'); clearTimeout(out); out = setTimeout(function () { dlg.close(); }, 210); };
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); shut(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href$="/kontakt"]');
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && (a.hasAttribute('data-book') || /Gespräch( .+)? buchen\s*$|^\s*Book a call/.test(a.textContent)) && !/^\/kontakt/.test(location.pathname)) { e.preventDefault(); var m = document.querySelector('[data-hd-burger][aria-expanded="true"]'); if (m) m.click(); open(); return; }
    if (e.target === dlg || (e.target.closest && e.target.closest('.bk-x'))) shut();
  });
})();
