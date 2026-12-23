// Movement for the whole site. Everything is readable without it, and it stops when the visitor asks for less motion.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var st = document.querySelector('[data-dsk]');
  if (st && !still) {
    var q = st.querySelector('.dsk-q'), a = st.querySelector('.dsk-a'), n = st.querySelector('.dsk-n'), list = JSON.parse(st.getAttribute('data-dsk')), k = 0, seen = true;
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    var idle = async function () { while (!seen || document.hidden) await wait(400); };
    a.classList.add('is-off'); n.classList.add('is-off'); q.textContent = '\u00a0';
    (async function () {
      await wait(1500);
      for (;;) {
        var x = list[k++ % list.length]; q.classList.add('is-t');
        for (var i = 1; i <= x[0].length; i++) { q.textContent = x[0].slice(0, i); await wait(26); }
        q.classList.remove('is-t'); await wait(450); a.classList.remove('is-off'); await wait(1300);
        n.querySelector('span').textContent = x[1]; n.classList.remove('is-off'); await wait(5200); await idle();
        n.classList.add('is-off'); a.classList.add('is-off'); await wait(600);
      }
    })();
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(st);
    // Depth: while scrolling, the window sinks back behind the rooftops and the town moves a little slower than the page.
    var w = st.querySelector('.dsk-c'), f = st.querySelector('.dsk-f'), tick = false;
    addEventListener('scroll', function () { if (tick || !seen) return; tick = true; requestAnimationFrame(function () { tick = false; var y = Math.min(scrollY, 1200); w.style.transform = 'translateY(' + y * .16 + 'px)'; f.style.transform = 'translateY(' + y * .04 + 'px)'; }); }, { passive: true });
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
