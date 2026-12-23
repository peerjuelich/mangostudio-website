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
// Homepage: the stage ("Ich führe ..."), the question on the phone and the scenes that play when they come into view.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var play = function (e) { e.classList.remove('go'); void e.offsetWidth; if (!still) e.classList.add('go'); };
  var seen = function (e, on, off) { if (!window.IntersectionObserver) return on(); new IntersectionObserver(function (x) { x[x.length - 1].isIntersecting ? on() : off && off(); }, { threshold: .35 }).observe(e); };
  var aq = document.querySelector('[data-aq]');
  // The visitor's trade and company name, kept for this visit only, so every scene speaks about their own business.
  var keep = function (k, v) { try { if (v === undefined) return sessionStorage.getItem('mango-' + k) || ''; sessionStorage.setItem('mango-' + k, v); } catch (e) {} return v || ''; };
  window.mangoTrade = function () { return keep('trade'); };
  var mine = function () { var t = keep('trade'), f = keep('firm'); all('[data-firm]').forEach(function (e) { e.textContent = f || 'Ihr Unternehmen'; }); all('[data-for]').forEach(function (e) { e.textContent = t ? 'Für ' + t.replace(/^ein(en|e)?/, 'Ihr$1') + '. ' : ''; }); };
  all('[data-kx]').forEach(function (x) {
    var sel = x.querySelector('select'), name = x.querySelector('[data-tr-n]'), p = x.querySelector('.kx-p'), im = all('img[data-src], .kx-p > img', x).filter(function (i) { return i.parentNode === p; }), g = all('.kx-g', x), first = all('.kx-s', p), tpl = all('template[data-tpl]', x), k = 0, on = false, tm;
    var go = function (n) { var sc = all('.kx-s', p), bt = g[gi()]; k = n % sc.length; clearTimeout(tm); x.classList.remove('is-play');
      sc.forEach(function (e, i) { e.hidden = i !== k; e.classList.remove('go'); }); (bt ? all('button', bt) : []).forEach(function (b, i) { b.classList.toggle('is-on', i === k); });
      if (on) { play(sc[k]); if (!still) { void x.offsetWidth; x.classList.add('is-play'); tm = setTimeout(function () { go(k + 1); }, 8000); } } };
    var gi = function () { return sel ? sel.selectedIndex : 0; };
    var pick = function () { var n = sel.selectedIndex; name.textContent = sel.options[n].text; g.forEach(function (e, i) { e.hidden = i !== n; });
      im.forEach(function (e, i) { if (i === n && e.dataset.src) { e.src = e.dataset.src; e.removeAttribute('data-src'); } e.hidden = i !== n; });
      all('.kx-s', p).forEach(function (e) { e.remove(); }); (n ? all('.kx-s', tpl[n - 1].content.cloneNode(true)) : first).forEach(function (e) { p.appendChild(e); });
      if (aq) all('.aqs-q', aq).forEach(function (e, i) { e.hidden = i !== n; });
      var q = (x.dataset.q || '').split('|')[n]; if (q) all('[data-cq] .ty').forEach(function (e) { e.textContent = q; e.style.setProperty('--n', q.length); }); go(0); };
    if (sel) { var was = keep('trade'); all('option', sel).forEach(function (o, i) { if (o.text === was) sel.selectedIndex = i; }); sel.addEventListener('change', function () { pick(); keep('trade', name.textContent); mine(); }); } g.forEach(function (e) { all('button', e).forEach(function (b, i) { b.addEventListener('click', function () { on = true; go(i); }); }); });
    if (gi() > 0) pick(); seen(p, function () { if (!on) { on = true; go(k); } }, function () { on = false; clearTimeout(tm); });
  });
  if (aq) {
    var b = all('.aqx-b button', aq), inp = aq.querySelector('input'), done = false;
    var set = function (n) { b.forEach(function (e, i) { e.classList.toggle('is-on', i === n); e.setAttribute('aria-pressed', i === n); }); aq.classList.toggle('is-mango', n === 1); play(aq); };
    b.forEach(function (e, i) { e.addEventListener('click', function () { done = true; set(i); }); });
    inp.addEventListener('input', function () { var v = inp.value.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[\/?#]/)[0]; keep('firm', v); mine(); if (v && !aq.classList.contains('is-mango')) set(1); done = true; });
    var once = false; seen(aq, function () { if (once) return; once = true; play(aq); if (!still) setTimeout(function () { if (!done) set(1); }, 5200); });
  }
  all('.sw2-c, .cst').forEach(function (e) { seen(e, function () { if (!e.classList.contains('go')) play(e); }); });
  all('.sw2-i button').forEach(function (e, i) { if (i === 0) e.addEventListener('click', function () { play(document.querySelector('.sw2-c')); }); });
  mine();
  // Phones: the picture opens inside the tapped service.
  if (matchMedia('(max-width: 1023px)').matches) { var sv = document.querySelector('.sw2-s'), put = function (i) { i.appendChild(sv); }; if (sv) { all('.sw2-i').forEach(function (i) { i.querySelector('button').addEventListener('click', function () { put(i); }); }); put(document.querySelector('.sw2-i.is-on')); } }
})();
