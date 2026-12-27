// Glossary links: a small card with one sentence, beside the term. Mouse, keyboard and first tap on a phone.
(function () {
  var as = [].slice.call(document.querySelectorAll('main a[href*="/glossar/"]')).filter(function (a) { return /\/glossar\/[a-z0-9-]+$/.test(a.getAttribute('href')) && !a.closest('.gl'); });
  if (!as.length) return;
  var en = document.documentElement.lang === 'en', D, c, cur, t1, t2, touch = false;
  var load = function () { return D ? Promise.resolve(D) : fetch('/begriffe.json').then(function (r) { return r.json(); }).then(function (j) { return (D = j); }); };
  var slug = function (a) { return a.getAttribute('href').split('/').pop(); };
  var make = function () {
    c = document.createElement('span'); c.className = 'bgr'; c.id = 'bgr'; c.setAttribute('role', 'dialog'); c.hidden = true;
    c.innerHTML = '<b></b><span class="bgr-t"></span><a></a>';
    c.addEventListener('mouseenter', function () { clearTimeout(t2); }); c.addEventListener('mouseleave', later);
    c.addEventListener('focusout', function (e) { if (!c.contains(e.relatedTarget) && e.relatedTarget !== cur) shut(); });
  };
  var place = function () {
    var g = 10, m = 12, w = document.documentElement.clientWidth, h = window.innerHeight, rs = cur.getClientRects(), r = rs[0], l = rs[rs.length - 1], hd = document.querySelector('.hd'), top0 = Math.max(m, hd ? hd.getBoundingClientRect().bottom + 6 : 0), W = c.offsetWidth, H = c.offsetHeight;
    var up = r.top - g - H >= top0, a = up ? r : l, y = up ? r.top - g - H : l.bottom + g;
    if (!up && y + H > h - m) { window.scrollBy(0, y + H - h + m); l = cur.getClientRects()[rs.length - 1]; a = l; y = l.bottom + g; }
    var x = Math.max(m, Math.min(w - m - W, a.left + a.width / 2 - W / 2));
    c.style.left = x + scrollX + 'px'; c.style.top = y + scrollY + 'px'; c.style.setProperty('--ax', Math.max(18, Math.min(W - 18, a.left + a.width / 2 - x)) + 'px'); c.classList.toggle('is-under', !up);
  };
  var open = function (a) {
    clearTimeout(t2); if (cur === a && c && !c.hidden) return;
    load().then(function (d) {
      var x = d[slug(a)]; if (!x || (wish !== a)) return; if (!c) make(); if (cur) cur.removeAttribute('aria-expanded'); cur = a;
      c.children[0].textContent = x[0]; c.children[1].textContent = x[1]; c.children[2].textContent = en ? 'Learn more' : 'Mehr erfahren'; c.children[2].href = a.getAttribute('href');
      c.setAttribute('aria-label', x[0]); document.body.appendChild(c); c.hidden = false; a.setAttribute('aria-expanded', 'true'); a.setAttribute('aria-describedby', 'bgr'); place(); c.classList.remove('is-in'); void c.offsetWidth; c.classList.add('is-in');
    }).catch(function () {});
  };
  var wish = null;
  function shut() { clearTimeout(t1); clearTimeout(t2); wish = null; if (c && !c.hidden) { c.hidden = true; cur.removeAttribute('aria-expanded'); cur.removeAttribute('aria-describedby'); } }
  function later() { clearTimeout(t1); clearTimeout(t2); t2 = setTimeout(shut, 220); }
  as.forEach(function (a) {
    a.classList.add('bgr-a');
    a.addEventListener('pointerdown', function (e) { touch = e.pointerType !== 'mouse'; });
    a.addEventListener('mouseenter', function () { if (touch) return; clearTimeout(t1); clearTimeout(t2); t1 = setTimeout(function () { wish = a; open(a); }, 120); });
    a.addEventListener('mouseleave', function () { if (!touch) later(); });
    a.addEventListener('focus', function () { if (touch) return; wish = a; open(a); });
    a.addEventListener('keydown', function (e) { if (e.key === 'Tab' && !e.shiftKey && c && !c.hidden && cur === a) { e.preventDefault(); c.children[2].focus(); } });
    a.addEventListener('blur', function (e) { if (c && c.contains(e.relatedTarget)) return; later(); });
    a.addEventListener('click', function (e) { if (!touch) return; if (c && !c.hidden && cur === a) return; e.preventDefault(); wish = a; open(a); });
  });
  document.addEventListener('keydown', function (e) {
    if (!c || c.hidden) return;
    if (e.key === 'Escape') { var back = c.contains(document.activeElement), a = cur; shut(); if (back) { touch = true; a.focus(); touch = false; } }
    if (e.key === 'Tab' && c.contains(document.activeElement)) { e.preventDefault(); var x = cur, all = [].filter.call(document.querySelectorAll('a[href], button, input, select, textarea'), function (y) { return y.offsetHeight && !c.contains(y); }), i = all.indexOf(x) + (e.shiftKey ? 0 : 1); shut(); if (e.shiftKey) { touch = true; x.focus(); touch = false; } else if (all[i]) all[i].focus(); }
  });
  document.addEventListener('pointerdown', function (e) { if (c && !c.hidden && !c.contains(e.target) && e.target.closest && e.target.closest('a') !== cur) shut(); });
  addEventListener('resize', shut);
  if ('requestIdleCallback' in window) requestIdleCallback(load); else setTimeout(load, 1500);
})();
