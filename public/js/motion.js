// Movement for the whole site. Everything is readable without it, and it stops when the visitor asks for less motion.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  all('[data-calc]').forEach(function (c) {
    var k = c.getAttribute('data-calc'), r = all('input[type=range]', c), out = c.querySelector('[data-out]'), en = document.documentElement.lang === 'en', nf = function (x) { return Math.round(x).toLocaleString(en ? 'en-GB' : 'de-DE'); };
    var run = function () { var a = +r[0].value, b = +r[1].value; r.forEach(function (e) { var o = e.parentNode.querySelector('output'), u = o.getAttribute('data-u'); o.textContent = en && u === '€' ? '€' + nf(+e.value) : nf(+e.value) + (u ? ' ' + (en && u === 'Std.' ? 'hrs' : u) : ''); e.style.setProperty('--f', (e.value - e.min) / (e.max - e.min) * 100 + '%'); }); out.textContent = (en ? '€' : '') + nf(k === 'hours' ? a * b * 46 : k === 'market' ? a * 12 * b * .15 : k === 'noshow' ? a * 46 * b : k === 'cancel' ? a * 12 * b * 12 : k === 'missed' ? a * 48 * b / 5 : a / 100 * 12 * b / 5); };
    r.forEach(function (e) { e.addEventListener('input', run); });
  });
  // Every timeline: one line runs from step to step, and a step only lights up when the line has reached it. Backwards the same way.
  var tl = all('.bld.is-flow > ul, .bux .buf > ol, .tl-kt, .dpg-s, ol.sw, .fest ol, .sv-f, .ub-v.has-f ul').filter(function (e) { return e.children.length > 1; }).map(function (e) { e.classList.add('tls', 'is-go'); return { li: [].slice.call(e.children), p: -1, to: -1 }; });
  if (tl.length) {
    var draw = function (t) { t.li.forEach(function (e, i) { e.classList.toggle('is-da', t.p >= i - .001); e.style.setProperty('--s', Math.max(0, Math.min(1, t.p - i)).toFixed(3)); }); }, last = 0, on = false;
    var tick = function (now) { var d = Math.min(.05, (now - last) / 1000), busy = false; last = now; tl.forEach(function (t) { if (t.p === t.to) return; var gap = t.to - t.p, v = d * Math.max(2.6, Math.abs(gap) * 4); t.p = still || Math.abs(gap) <= v ? t.to : t.p + (gap > 0 ? v : -v); if (t.p !== t.to) busy = true; draw(t); }); on = busy; if (busy) requestAnimationFrame(tick); };
    var walk = function () { var h = innerHeight, end = scrollY + h > document.documentElement.scrollHeight - 4; tl.forEach(function (t) { var r = t.li.map(function (e) { return e.getBoundingClientRect(); }), row = Math.abs(r[0].top - r[1].top) < 8, n = -1; r.forEach(function (x, i) { if (end || x.top + 30 < h * (row ? .8 - .3 * i / (r.length - 1) : .6)) n = i; }); if (n >= 0 && t.p < 0) t.p = 0; t.to = n; }); if (!on) { on = true; last = performance.now(); requestAnimationFrame(tick); } tl.forEach(draw); };
    addEventListener('scroll', walk, { passive: true }); addEventListener('resize', walk); walk();
  }
  if (!still && window.IntersectionObserver) {
    var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } }); }, { threshold: .2 });
    all('.bto .mi').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('mi-go'); io.observe(e); } });
    all('.tr-v, .stl-v, .bnd').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) { e.style.setProperty('--opr', getComputedStyle(e).borderRadius); e.classList.add('op'); io.observe(e); } });
  }
})();
// Homepage: the stage ("Ich führe ..."), the question on the phone and the scenes that play when they come into view.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var play = function (e) { e.classList.remove('go'); void e.offsetWidth; if (!still) e.classList.add('go'); };
  var seen = function (e, on, off) { if (!window.IntersectionObserver) return on(); new IntersectionObserver(function (x) { x[x.length - 1].isIntersecting ? on() : off && off(); }, { threshold: .35 }).observe(e); };
  // The visitor's trade and company name, kept for this visit only, so every scene speaks about their own business.
  var keep = function (k, v) { try { if (v === undefined) return sessionStorage.getItem('mango-' + k) || ''; sessionStorage.setItem('mango-' + k, v); } catch (e) {} return v || ''; };
  window.mangoTrade = function () { return keep('trade'); };
  var mine = function () { var t = keep('trade'), f = keep('firm'); if (f) all('[data-firm]').forEach(function (e) { e.textContent = f; }); all('[data-for]').forEach(function (e) { e.textContent = t && document.documentElement.lang !== 'en' ? 'Für ' + t.replace(/^ein(en|e)?/, 'Ihr$1') + '. ' : ''; }); };
  all('[data-kx]').forEach(function (x) {
    var sel = x.querySelector('select'), name = x.querySelector('[data-tr-n]'), p = x.querySelector('.kx-p'), im = all('img[data-src], .kx-p > img', x).filter(function (i) { return i.parentNode === p; }), g = all('.kx-g', x), first = all('.kx-s', p), tpl = all('template[data-tpl]', x), k = 0, on = false, tm;
    var go = function (n) { var sc = all('.kx-s', p), bt = g[gi()]; k = n % sc.length; clearTimeout(tm); x.classList.remove('is-play');
      sc.forEach(function (e, i) { e.hidden = i !== k; e.classList.remove('go'); }); (bt ? all('button', bt) : []).forEach(function (b, i) { b.classList.toggle('is-on', i === k); });
      if (on) { play(sc[k]); if (!still) { void x.offsetWidth; x.classList.add('is-play'); tm = setTimeout(function () { go(k + 1); }, 8000); } } };
    var gi = function () { return sel ? sel.selectedIndex : 0; };
    var pick = function () { var n = sel.selectedIndex; name.textContent = sel.options[n].text; g.forEach(function (e, i) { e.hidden = i !== n; });
      im.forEach(function (e, i) { if (i === n && e.dataset.src) { e.src = e.dataset.src; e.removeAttribute('data-src'); } e.hidden = i !== n; });
      all('.kx-s', p).forEach(function (e) { e.remove(); }); (n ? all('.kx-s', tpl[n - 1].content.cloneNode(true)) : first).forEach(function (e) { p.appendChild(e); });
      var q = (x.dataset.q || '').split('|')[n]; if (q) all('[data-cq] .ty').forEach(function (e) { e.textContent = q; e.style.setProperty('--n', q.length); }); go(0); };
    if (sel) { var was = keep('trade'); all('option', sel).forEach(function (o, i) { if (o.text === was) sel.selectedIndex = i; }); sel.addEventListener('change', function () { pick(); keep('trade', name.textContent); mine(); }); } g.forEach(function (e) { all('button', e).forEach(function (b, i) { b.addEventListener('click', function () { on = true; go(i); }); }); });
    if (gi() > 0) pick(); seen(p, function () { if (!on) { on = true; go(k); } }, function () { on = false; clearTimeout(tm); });
  });
  all('.cst').forEach(function (e) { seen(e, function () { if (!e.classList.contains('go')) play(e); }); });
  mine();
})();

// Pictures further down load long before the visitor gets there, so none appears late.
(function () {
  if (!window.IntersectionObserver || (navigator.connection && navigator.connection.saveData)) return;
  var go = function () {
    var io = new IntersectionObserver(function (x) { x.forEach(function (e) { if (e.isIntersecting) { e.target.loading = 'eager'; io.unobserve(e.target); } }); }, { rootMargin: (innerWidth < 800 ? 1600 : 3200) + 'px 0px' });
    document.querySelectorAll('img[loading=lazy]').forEach(function (i) { io.observe(i); });
  };
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
})();
// Short clips play without sound while they are on screen
(function () {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData)) return;
  var io = new IntersectionObserver(function (x) { x.forEach(function (e) { var v = e.target; if (e.isIntersecting) { v.muted = true; var p = v.play(); p && p.catch(function () {}); } else v.pause(); }); }, { threshold: .25 });
  document.querySelectorAll('video[data-clip]').forEach(function (v) { io.observe(v); });
})();
