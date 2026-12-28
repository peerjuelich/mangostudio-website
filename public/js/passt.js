// Large screens: a section that is a little taller than the window is drawn evenly smaller until headline, content and button are visible together.
// Text never falls below 12 pixels and nothing shrinks by more than a quarter. Phones stay as they are.
(function () {
  var big = matchMedia('(min-width: 901px)'), skip = '[data-frei], .phx, .vh, .cl-h, .wg, .kiq, .ks, .gl-x, .ab, .ab *, .dml, [data-lang]';
  var list = function () { return [].slice.call(document.querySelectorAll('main section, .chq, .kiq-w')).filter(function (s) { return !s.matches(skip) && !s.closest('article .ab') && (!s.parentElement.closest('section') || s.matches('.chq, .kiq-w')); }); };
  var span = function (s) { var t = 1e9, b = -1e9; [].forEach.call(s.querySelectorAll('h1, h2, h3, p, li, img, svg, video, iframe, a, button, form, figure, table, .dm-s, .twn, .rt-n'), function (e) { if (!e.offsetHeight && !(e.getBoundingClientRect && e.tagName === 'svg')) return; if (e.matches('.sec-p, .sec-f, .sec-r, .z-ph, .z-bg') || e.closest('.sec-r')) return; var r = e.getBoundingClientRect(); if (!r.height || !r.width) return; for (var p = e.parentElement; p && p !== s; p = p.parentElement) { var c = getComputedStyle(p); if (c.overflowY !== 'visible') { var q = p.getBoundingClientRect(); r = { top: Math.max(r.top, q.top), bottom: Math.min(r.bottom, q.bottom) }; if (r.bottom <= r.top) return; } } t = Math.min(t, r.top); b = Math.max(b, r.bottom); }); return b - t; };
  var small = function (w) { var m = 99; [].forEach.call(w.querySelectorAll('p, li, a, span, b, dt, dd, td, button'), function (e) { if (!e.offsetHeight || e.closest('[aria-hidden=true], .dm-s, .fnz-s, .win, .fon')) return; for (var i = 0; i < e.childNodes.length; i++) if (e.childNodes[i].nodeType === 3 && e.childNodes[i].data.trim()) { m = Math.min(m, parseFloat(getComputedStyle(e).fontSize)); return; } }); return m; };
  // First the space above and below the section, down to 26 pixels; then, only where that is not enough, the content itself.
  var wide = function (s, room) {
    ['padding-top', 'padding-bottom'].forEach(function (p) { s.style.removeProperty(p); }); if (!big.matches) return;
    var c = getComputedStyle(s), h = s.offsetHeight, pt = parseFloat(c.paddingTop), pb = parseFloat(c.paddingBottom), a = Math.max(0, pt - 26), b = Math.max(0, pb - 26), cut = Math.min(h - room + 1, a + b);
    if (h <= room || h > room * 2.2 || cut <= 0) return;
    s.style.setProperty('padding-top', (pt - cut * a / (a + b)).toFixed(1) + 'px', 'important'); s.style.setProperty('padding-bottom', (pb - cut * b / (a + b)).toFixed(1) + 'px', 'important');
  };
  var one = function (s, room, free) {
    var w = [].filter.call(s.children, function (c) { return c.offsetHeight && getComputedStyle(c).position !== 'absolute'; }).reduce(function (a, c) { return a.concat(c.matches('.wx') && getComputedStyle(c).display === 'block' ? [].filter.call(c.children, function (x) { return getComputedStyle(x).position !== 'absolute'; }) : [c]); }, []);
    w.forEach(function (c) { c.style.zoom = ''; }); wide(s, free); if (!big.matches) return;
    var over = function () { var b = s.offsetHeight, h = span(s); return Math.max(h / room, b <= free * 1.6 ? b / free : 0); }, h = over(); if (h <= 1) return;
    var lo = Math.max(.74, 12 / small(s)), z = 1; for (var i = 0; i < 14 && h > 1 && z > lo; i++) { z = Math.max(lo, Math.min(z - .012, z * Math.sqrt(1 / h) - .003)); w.forEach(function (c) { c.style.zoom = z.toFixed(3); }); h = over(); }
    if (h > 1.15) w.forEach(function (c) { c.style.zoom = ''; }); // a long list stays a list
  };
  var run = function () {
    var hd = document.querySelector('.hd'), free = innerHeight - (hd ? hd.offsetHeight : 0), l = list();
    [].forEach.call(document.querySelectorAll('main section'), function (s) { if (l.indexOf(s) < 0 && !s.matches('[data-frei], .vh, .ks') && !s.parentElement.closest('section')) wide(s, free); });
    l.forEach(function (s) { one(s, free - 28, free); });
  };
  var last = 0, t, go = function () { var k = innerWidth + 'x' + innerHeight; if (k === last) return; last = k; run(); };
  go(); addEventListener('resize', function () { clearTimeout(t); t = setTimeout(go, 160); });
  addEventListener('load', function () { last = 0; go(); });
  // A browser that translates the page makes the texts longer: measure again
  if (window.MutationObserver) new MutationObserver(function () { [500, 1800, 4000].forEach(function (ms) { setTimeout(function () { last = 0; go(); }, ms); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'lang'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { last = 0; go(); });
})();
