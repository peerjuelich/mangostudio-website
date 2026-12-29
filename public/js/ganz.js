// Nothing inside a demo is ever cut off: a panel whose content is taller than its place is drawn a little smaller, down to the size where everything shows.
// Runs again after every click, window change and translation. Phones have pages that grow, so this is for large screens.
(function () {
  var big = matchMedia('(min-width: 901px)'), LOW = .72, S = '.gw-l, .gw-d, .dm-pp, .dm-e, .qv, .sh-f.is-shop, .dsk-l';
  var box = function (e) { return e.getBoundingClientRect(); };
  var fits = function (p, st) {
    var s = box(st), b = box(p);
    var h0 = p.querySelector('.sh-p'); if (h0 && h0.lastElementChild && box(h0.lastElementChild).bottom > box(h0).bottom + 1) return false;
    if (p.matches('.dm-pp')) { var h = st.querySelector('.dsk-h'); return b.height <= s.bottom - (h ? box(h).bottom : s.top) - 24; }
    if (p.matches('.gw-l')) { var l = p.querySelector('li:last-child'); return !l || box(l).bottom <= s.bottom - 10; }
    if (p.matches('.qk') && [].some.call(p.querySelectorAll('.qk-g > *'), function (c) { return c.scrollHeight > c.clientHeight + 1; })) return false;
    return p.scrollHeight <= p.clientHeight + 1 && b.bottom <= s.bottom + 1;
  };
  var one = function (p, st) {
    if (p.style.zoom) p.style.zoom = ''; if (!big.matches || !p.offsetHeight) return;
    for (var z = 1; !fits(p, st) && z > LOW; z -= .02) p.style.zoom = (z - .02).toFixed(2);
  };
  // Lists that scroll show whole rows and whole messages only
  var rows = function (l) { if (!l.offsetHeight) return; var b = box(l), on = big.matches && l.scrollHeight > l.clientHeight + 3; [].reduce.call(l.children, function (o, c) { return o.concat(getComputedStyle(c).display === 'contents' ? [].slice.call(c.children) : c); }, []).forEach(function (c) { var r = box(c), half = on && r.height < b.height && ((r.top < b.top - 3 && r.bottom > b.top + 1) || (r.bottom > b.bottom + 3 && r.top < b.bottom - 1)); if (half) c.style.setProperty('visibility', 'hidden'); else if (c.style.visibility) c.style.visibility = ''; }); };
  document.querySelectorAll('main .dm-s .dsk-c, main .dm-s .st7-g').forEach(function (l) { l.addEventListener('scroll', function () { rows(l); }, { passive: true }); });
  var all = function (st) { if (st.offsetHeight) st.querySelectorAll(S).forEach(function (p) { one(p, st); }); st.querySelectorAll('.dsk-c, .st7-g').forEach(rows); st.querySelectorAll('.gad-c').forEach(function (g) { if (!g.offsetHeight) return; var b = box(g).bottom - 10; g.querySelectorAll('.gad-o > div').forEach(function (d) { d.style.setProperty('visibility', big.matches && box(d).bottom > b ? 'hidden' : 'inherit'); }); }); };
  var list = document.querySelectorAll('main .dm-s'), go = function () { list.forEach(all); };
  list.forEach(function (st) { var w = 0; new MutationObserver(function () { if (!w) w = requestAnimationFrame(function () { w = 0; all(st); }); }).observe(st, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'hidden', 'data-f'] }); if (window.ResizeObserver) new ResizeObserver(function () { all(st); }).observe(st); });
  // Small scenes beside a sentence: a list that is taller than its picture is drawn smaller as well
  var scenes = function () { document.querySelectorAll('main .szn').forEach(function (n) { if (getComputedStyle(n).overflowY === 'visible') return; [].forEach.call(n.children, function (c) { if (c.tagName === 'IMG' || !c.offsetHeight) return; if (c.style.zoom) c.style.zoom = ''; var out = function () { var b = box(n); return [].some.call(c.querySelectorAll('*'), function (x) { var r = box(x); return r.height && r.height < b.height && r.bottom > b.bottom - 6 && r.top < b.bottom && x.textContent.trim() && !x.children.length; }); }; if (big.matches) for (var z = 1; out() && z > .7; z -= .03) c.style.zoom = (z - .03).toFixed(2); }); }); };
  scenes(); addEventListener('load', scenes); addEventListener('resize', scenes);
  go(); addEventListener('load', go); if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
})();
