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
  all('[data-calc]').forEach(function (c) {
    var k = c.getAttribute('data-calc'), r = all('input[type=range]', c), out = c.querySelector('[data-out]'), nf = function (x) { return Math.round(x).toLocaleString('de-DE'); };
    var run = function () { var a = +r[0].value, b = +r[1].value; r.forEach(function (e) { var o = e.parentNode.querySelector('output'), u = o.getAttribute('data-u'); o.textContent = nf(+e.value) + (u ? ' ' + u : ''); e.style.setProperty('--f', (e.value - e.min) / (e.max - e.min) * 100 + '%'); }); out.textContent = nf(k === 'hours' ? a * b * 46 : k === 'missed' ? a * 48 * b / 5 : a / 100 * 12 * b / 5); };
    r.forEach(function (e) { e.addEventListener('input', run); });
  });
  if (!still && window.IntersectionObserver) {
    var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } }); }, { threshold: .2 });
    all('.bto .mi').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('mi-go'); io.observe(e); } });
    all('.tr-v, .stl-v, .bnd').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) { e.style.setProperty('--opr', getComputedStyle(e).borderRadius); e.classList.add('op'); io.observe(e); } });
  }
})();
