// Movement for the whole site. Everything is readable without it, and it stops when the visitor asks for less motion.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  all('[data-rvc]').forEach(function (r) {
    var t = r.querySelector('.rvc-t'), c = all('li', t), m = 0;
    var mark = function () { var x = t.scrollLeft + t.clientWidth / 2, b = 1e9; c.forEach(function (e, i) { var d = Math.abs(e.offsetLeft - t.offsetLeft + e.offsetWidth / 2 - x); if (d < b) { b = d; m = i; } }); c.forEach(function (e, i) { e.classList.toggle('is-on', i === m); }); };
    var to = function (i, now) { i = (i + c.length) % c.length; t.scrollTo({ left: c[i].offsetLeft - t.offsetLeft + c[i].offsetWidth / 2 - t.clientWidth / 2, behavior: now || still ? 'auto' : 'smooth' }); };
    t.addEventListener('scroll', mark, { passive: true }); c.forEach(function (e, i) { e.addEventListener('click', function () { if (i !== m) to(i); }); });
    all('[data-v]', r).forEach(function (b) { b.addEventListener('click', function () { to(m + +b.getAttribute('data-v')); }); });
    to(1, true); mark();
  });
  if (!still && window.IntersectionObserver) {
    var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } }); }, { threshold: .2 });
    all('.tr-v, .stl-v, .bnd').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) { e.style.setProperty('--opr', getComputedStyle(e).borderRadius); e.classList.add('op'); io.observe(e); } });
  }
})();
