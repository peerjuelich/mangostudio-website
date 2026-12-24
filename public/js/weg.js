// The story: a panel starts moving when it comes into view; the buttons change the trade without moving the page.
(function () {
  var all = function (s, e) { return [].slice.call((e || document).querySelectorAll(s)); }, r = document.querySelector('[data-wg]');
  var io = 'IntersectionObserver' in window && new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: .3 });
  all('[data-wc], [data-kiq]').forEach(function (e) { if (io) io.observe(e); else e.classList.add('is-in'); });
  if (!r) return; var g = all('[data-wv]', r), b = all('[data-w]', r);
  b.forEach(function (e) { e.addEventListener('click', function () { b.forEach(function (x) { x.setAttribute('aria-pressed', x === e); }); g.forEach(function (x) { x.hidden = x.dataset.wv !== e.dataset.w; }); }); });
})();
