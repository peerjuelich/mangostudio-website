// Movement for the whole site. Everything is readable without it, and it stops when the visitor asks for less motion.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var st = document.querySelector('[data-mrn]');
  if (st && !still) {
    var list = JSON.parse(st.getAttribute('data-mrn')), steps = all('[data-s]', st), keys = all('[data-k]', st), q = st.querySelector('.mrn-q'), k = 0, seen = true;
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    steps.forEach(function (e) { e.classList.add('is-off'); }); q.textContent = '\u00a0';
    (async function () {
      await wait(1400);
      for (;;) {
        var x = list[k++ % list.length];
        keys.forEach(function (e) { if (e !== q) e.textContent = x[e.getAttribute('data-k')]; });
        q.classList.add('is-t'); for (var i = 1; i <= x.q.length; i++) { q.textContent = x.q.slice(0, i); await wait(28); } q.classList.remove('is-t');
        await wait(350); for (var j = 0; j < steps.length; j++) { steps[j].classList.remove('is-off'); await wait(j ? 850 : 1100); }
        await wait(4500); while (!seen || document.hidden) await wait(400);
        steps.forEach(function (e) { e.classList.add('is-off'); }); await wait(550);
      }
    })();
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(st);
  }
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
