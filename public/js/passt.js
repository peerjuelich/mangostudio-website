// Large screens: a section that is a little taller than the window loses empty space until headline and content are visible together.
// Letters and pictures keep their size: at most four percent smaller, and only where that makes the section fit. Phones stay as they are.
(function () {
  var big = matchMedia('(min-width: 901px)'), skip = '[data-frei], .phx, .vh, .ks', soft = '.cl-h, .wg, .kiq, .gl-x, .ab, .ab *, .dml, [data-lang]', LOW = .96;
  var list = function () { return [].filter.call(document.querySelectorAll('main section, .chq, .kiq-w'), function (s) { return !s.matches(skip) && (!s.parentElement.closest('section') || s.matches('.chq, .kiq-w')); }); };
  var px = function (v) { return parseFloat(v) || 0; };
  var set = function (e, p, v) { e.style.setProperty(p, v.toFixed(1) + 'px', 'important'); (e._pt = e._pt || {})[p] = 1; };
  var clear = function (e) { if (e._pt) { for (var p in e._pt) e.style.removeProperty(p); e._pt = 0; } if (e._z) { e.style.zoom = ''; e._z = 0; } };
  var kids = function (e) { return [].filter.call(e.children, function (c) { var s = getComputedStyle(c); return c.offsetHeight && s.position !== 'absolute' && s.position !== 'fixed'; }); };
  // The empty space inside a section: margins between its blocks and row gaps, three levels deep, never inside a picture, a program or a card
  var gaps = function (s) {
    var o = [], go = function (e, d) { var c = getComputedStyle(e), k = kids(e), g = px(c.rowGap);
      if (/grid|flex/.test(c.display) && g > 22 && k.length > 1) o.push([e, 'row-gap', g]);
      k.forEach(function (x, i) { var m = getComputedStyle(x), t = px(m.marginTop), b = px(m.marginBottom); if (i && t > 22) o.push([x, 'margin-top', t]); if (i < k.length - 1 && b > 22) o.push([x, 'margin-bottom', b]);
        if (d < 3 && !x.matches('ul, ol, figure, form, details, article, [style*="zoom"], .dm, .dm-s, .win, .wg-c, .twn, .fz, .fon')) go(x, d + 1); }); };
    go(s, 1); return o; };
  // What does not fit anyway keeps all of its air
  var undo = function (s) { clear(s); s.querySelectorAll('*').forEach(clear); };
  var one = function (s, free) {
    var h = s.offsetHeight; if (h <= free || h > free * 1.9) return;
    var c = getComputedStyle(s), pt = px(c.paddingTop), pb = px(c.paddingBottom), a = Math.max(0, pt - 44), b = Math.max(0, pb - 44), cut = Math.min(h - free + 1, a + b);
    if (cut > 0) { set(s, 'padding-top', pt - cut * a / (a + b)); set(s, 'padding-bottom', pb - cut * b / (a + b)); }
    if (s.offsetHeight <= free) return; if (s.matches(soft)) return undo(s);
    var g = gaps(s); [.8, .62].forEach(function (f) { if (s.offsetHeight > free) g.forEach(function (x) { set(x[0], x[1], Math.max(20, x[2] * f)); }); });
    h = s.offsetHeight; if (h <= free) return; if (h * LOW > free + 20) return undo(s);
    var w = kids(s); for (var z = .99; z >= LOW - .001 && s.offsetHeight > free; z -= .01) w.forEach(function (x) { if (!x.style.zoom || x._z) { x.style.zoom = z.toFixed(2); x._z = 1; } });
    if (s.offsetHeight > free) undo(s);
  };
  var run = function () {
    var hd = document.querySelector('.hd'), free = innerHeight - (hd ? hd.offsetHeight : 0), l = list();
    document.querySelectorAll('main *').forEach(clear); if (big.matches) l.forEach(function (s) { one(s, free); });
  };
  var last = 0, t, go = function () { var k = innerWidth + 'x' + innerHeight; if (k === last) return; last = k; run(); };
  go(); addEventListener('resize', function () { clearTimeout(t); t = setTimeout(go, 160); });
  addEventListener('load', function () { last = 0; go(); });
  // A browser that translates the page makes the texts longer: measure again
  if (window.MutationObserver) new MutationObserver(function () { [500, 1800, 4000].forEach(function (ms) { setTimeout(function () { last = 0; go(); }, ms); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'lang'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { last = 0; go(); });
})();
