// One enquiry, five moments: the step in the middle of the screen decides what the stage shows.
(function () {
  var r = document.querySelector('[data-wg]'); if (!r) return;
  var all = function (s, e) { return [].slice.call((e || r).querySelectorAll(s)); }, g = all('[data-wv]'), b = all('[data-w]'), wait = false;
  var show = function () {
    wait = false; var v = g.filter(function (e) { return !e.hidden; })[0], st = v.querySelector('.wg-s'), l = all('.wg-t > li', v), m = innerWidth > 900 ? innerHeight * .52 : st.getBoundingClientRect().bottom + 90, n = 0;
    l.forEach(function (e, i) { if (e.getBoundingClientRect().top < m) n = i; });
    if (+st.dataset.k === n && v.dataset.ok) return; v.dataset.ok = 1; st.dataset.k = n;
    l.forEach(function (e, i) { e.classList.toggle('is-on', i === n); }); all('.wg-c', st).forEach(function (e, i) { e.classList.toggle('is-on', i === n); });
  };
  addEventListener('scroll', function () { if (!wait) { wait = true; requestAnimationFrame(show); } }, { passive: true }); addEventListener('resize', show);
  b.forEach(function (e) { e.addEventListener('click', function () { var y = e.getBoundingClientRect().top; b.forEach(function (x) { x.setAttribute('aria-pressed', x === e); }); g.forEach(function (x) { x.hidden = x.dataset.wv !== e.dataset.w; }); scrollBy({ top: e.getBoundingClientRect().top - y, behavior: 'instant' }); show(); }); });
  show();
})();
