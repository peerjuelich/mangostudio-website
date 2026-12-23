// The six working demos, the ChatGPT answer that builds itself, and the client voices. Every demo ends in a finished picture when motion is off.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); }, one = function (s, r) { return (r || document).querySelector(s); };
  var nf = function (x) { return Math.round(x).toLocaleString('de-DE'); }, NS = 'http://www.w3.org/2000/svg';
  var el = function (t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  var tag = function (t, c, x, p) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; if (p) p.appendChild(e); return e; };
  var press = function (bs, n) { bs.forEach(function (b, i) { b.classList.toggle('is-on', i === n); b.setAttribute('aria-pressed', i === n); }); };
  var keep = function (k, v) { try { if (v === undefined) return sessionStorage.getItem('mango-' + k) || ''; sessionStorage.setItem('mango-' + k, v); } catch (e) {} return v || ''; };
  // One clock per demo, so starting something new always stops what was running.
  var clock = function () { var l = [], g = 0; return { off: function () { l.forEach(clearTimeout); l = []; g++; }, at: function (ms, f) { if (still) return f(); l.push(setTimeout(f, ms)); }, run: function (ms, f, end) { if (still) { f(1); return end && end(); } var t0 = performance.now(), m = g; (function s(t) { if (m !== g) return; var p = Math.min(1, Math.max(0, (t - t0) / ms)); f(1 - Math.pow(1 - p, 3)); if (p < 1) requestAnimationFrame(s); else if (end) end(); })(t0); } }; };
  var firm = function () { return keep('firm') || ''; };
  var name = function () { all('[data-firm]').forEach(function (e) { e.dataset.d = e.dataset.d || e.textContent; e.textContent = firm() || e.dataset.d; }); all('[data-firm-in]').forEach(function (e) { if (e !== document.activeElement && e.value !== firm()) e.value = firm(); }); };
  window.mangoName = name; document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('[data-firm-in]')) { keep('firm', e.target.value.trim()); name(); document.dispatchEvent(new Event('mango-firm')); } });
  var O = function (r) { return function (k) { return one('[data-o=' + k + ']', r); }; };

  var make = {
    makler: function (r) {
      var c = clock(), s = one('[data-x]', r), inp = one('input', r), im = all('.dm-a img', r), b = all('.dm-sg button', r);
      var set = function (v) { s.style.setProperty('--x', v + '%'); inp.value = v; };
      inp.addEventListener('input', function () { c.off(); s.classList.add('is-used'); set(+inp.value); });
      b.forEach(function (e, i) { e.addEventListener('click', function () { press(b, i); im.forEach(function (m, j) { if (j === i && m.dataset.src) { m.src = m.dataset.src; m.removeAttribute('data-src'); } m.hidden = j !== i; }); c.off(); var go = function () { c.run(1100, function (p) { set(100 - 78 * p); }); }; im[i].decode ? im[i].decode().then(go, go) : go(); }); });
      var o = O(r), e = o('e'), tc = clock(); one('[data-ex]', r).onclick = function () { c.off(); tc.off(); e.hidden = false; r.classList.add('is-ex'); set(0); var k = im[0].hidden ? 1 : 0; o('i').src = im[k].currentSrc || im[k].src; var t = ['Durch die hohen Fenster fällt nachmittags die Sonne bis auf das Fischgrätparkett. Im Wohnzimmer ist Platz für ein großes Sofa und lange Abende, und die Flügeltüren führen direkt ins Nebenzimmer.', 'Hier frühstückt die ganze Familie am Fenster. Das Wohnzimmer ist groß genug für einen Tisch mit sechs Plätzen, und durch die Flügeltüren hat jeder seinen Raum, ohne allein zu sein.'][k], b = o('t'); b.textContent = still ? t : ''; if (!still) t.split(' ').forEach(function (w, i) { tc.at(500 + i * 45, function () { b.textContent += w + ' '; }); }); }; one('[data-exx]', r).onclick = function () { tc.off(); e.hidden = true; r.classList.remove('is-ex'); set(30); };
      return function () { if (still) return set(42); set(100); c.at(350, function () { c.run(1900, function (p) { set(100 - 76 * p); }, function () { c.at(250, function () { c.run(900, function (p) { set(24 + 18 * p); }); }); }); }); };
    },
    dach: function (r) {
      var c = clock(), o = O(r), g = all('.rf', r), ov = one('[data-over]', r), b = all('.dm-sg button', r), cur = 2, kind = 0, was = 0;
      var len = function (a, d) { return Math.hypot(a[0] - d[0], a[1] - d[1]) / 17.5; };
      var area = function (q) { var s = 0; q.forEach(function (p, i) { var n = q[(i + 1) % q.length]; s += p[0] * n[1] - n[0] * p[1]; }); return Math.abs(s) / 2 / 306 / .8; };
      var at = function (q, u, v) { var m = function (a, d, t) { return [a[0] + (d[0] - a[0]) * t, a[1] + (d[1] - a[1]) * t]; }; return m(m(q[0], q[1], u), m(q[3], q[2], u), v); };
      var draw = function () {
        c.off(); ov.textContent = ''; g.forEach(function (e, i) { e.classList.toggle('is-on', i === cur); });
        var q = JSON.parse(g[cur].dataset.roof), m = Math.round(area(q[0]) + area(q[1]));
        q.forEach(function (p, i) { el('polygon', { points: p.map(function (x) { return x.join(); }).join(' '), pathLength: 1, class: 'ol', style: '--d:' + i * .35 + 's' }, ov); });
        [[q[0][0], q[0][1], 0, -14], [q[1][1], q[1][2], 34, 4], [q[1][3], q[1][2], 0, 30]].forEach(function (l, i) { var t = el('text', { x: (l[0][0] + l[1][0]) / 2 + l[2], y: (l[0][1] + l[1][1]) / 2 + l[3], class: 'ml', 'text-anchor': 'middle', style: '--d:' + (.9 + i * .2) + 's' }, ov); t.textContent = len(l[0], l[1]).toFixed(1).replace('.', ',') + ' m'; });
        var n = 0; if (kind === 2) for (var v = 0; v < 2; v++) for (var u = 0; u < 7; u++) { var a = .06 + u * .127, z = .12 + v * .39; if (v === 0 && u > 2 && u < 5) continue; n++; el('polygon', { class: 'pv', style: '--d:' + (.7 + n * .06) + 's', points: [at(q[1], a, z), at(q[1], a + .118, z), at(q[1], a + .118, z + .36), at(q[1], a, z + .36)].map(function (x) { return x[0].toFixed(1) + ',' + x[1].toFixed(1); }).join(' ') }, ov); }
        var rows = [['Gerüst und Sicherung', 2900], ['Altes Dach abtragen', m * 28], [kind === 1 ? 'Blecheindeckung' : 'Neue Tonziegel', m * (kind === 1 ? 118 : 96)], ['Dämmung und Lattung', m * 74]]; if (kind === 2) rows.push([n + ' Solarmodule mit Speicher', n * 1150]);
        var sum = rows.reduce(function (s, x) { return s + Math.round(x[1] / 10) * 10; }, 0), ul = o('l'); ul.textContent = ''; o('n').textContent = 'Haus ' + (cur + 1);
        rows.forEach(function (x, i) { var li = tag('li', '', '', ul); li.style.setProperty('--d', 1 + i * .16 + 's'); tag('span', '', x[0], li); tag('b', '', nf(Math.round(x[1] / 10) * 10) + '\u00a0€', li); });
        r.classList.remove('go'); void r.offsetWidth; if (!still) r.classList.add('go');
        c.run(1300, function (p) { o('m').textContent = nf(m * p) + ' m² Dachfläche'; }); var f = was; was = sum; c.at(900, function () { c.run(1100, function (p) { o('s').textContent = nf(f + (sum - f) * p) + '\u00a0€'; }); });
      };
      g.forEach(function (e, i) { var f = function () { r.classList.add('is-used'); cur = i; draw(); }; e.addEventListener('click', f); e.addEventListener('keydown', function (x) { if (x.key === 'Enter' || x.key === ' ') { x.preventDefault(); f(); } }); });
      b.forEach(function (e, i) { e.addEventListener('click', function () { kind = i; press(b, i); draw(); }); });
      return draw;
    },
    fracht: function (r) {
      var c = clock(), o = O(r), ov = one('[data-over]', r), C = JSON.parse(one('[data-cities]', r).dataset.cities), b = all('[data-r]', r), names = Object.keys(C), route = ['Hamburg', 'München'], best, cp = one('.fr-c input', r), P0 = function () { return base[route.join('|')]; }, lim = function () { return Math.round(P0() * cp.value / 1000) * 10; }, capt = function () { o('x').textContent = nf(lim()) + '\u00a0€'; cp.style.setProperty('--f', (cp.value - 90) / 25 * 100 + '%'); };
      var base = { 'Hamburg|München': 1180, 'Bielefeld|Wien': 1460, 'Köln|Berlin': 890 };
      var run = function () {
        c.off(); ov.textContent = ''; o('w').hidden = true; r.classList.remove('is-done', 'is-ok'); var A = C[route[0]], B = C[route[1]], P = base[route.join('|')], ul = o('l'), up = 0; ul.textContent = ''; o('t').hidden = true; capt();
        var d = 'M' + A + 'Q' + [(A[0] + B[0]) / 2 + (B[1] - A[1]) * .16, (A[1] + B[1]) / 2 - (B[0] - A[0]) * .16] + ' ' + B;
        var path = el('path', { d: d, class: 'rt' }, ov), L = path.getTotalLength(); path.style.strokeDasharray = '2 9';
        [A, B].forEach(function (p, i) { el('circle', { cx: p[0], cy: p[1], r: 9, class: i ? 'en is-z' : 'en' }, ov); });
        var pins = []; for (var i = 0; i < 24; i++) { var q = C[names[(i * 7 + 3) % names.length]], a = i * 2.4; pins.push([q[0] + Math.cos(a) * (14 + i % 5 * 9), q[1] + Math.sin(a) * (14 + i % 4 * 9)]); }
        var cap = lim(), low = Math.round(P * .94 / 10) * 10, end = Math.max(low, Math.min(P, cap)), free = { 2: P + 210, 5: P + 95, 9: end, 13: P + 160, 18: P + 40 }; best = 9;
        pins.forEach(function (p, i) { c.at(400 + i * 70, function () { var g = el('g', { class: 'pn' }, ov); el('path', { d: 'M' + A + 'Q' + [(A[0] + p[0]) / 2, Math.min(A[1], p[1]) - 40] + ' ' + p, class: 'ln', pathLength: 1 }, g); el('circle', { cx: p[0], cy: p[1], r: 5 }, g); p.g = g; o('z').textContent = ++up + ' von 24 am Telefon'; }); });
        [2, 5, 7, 9].forEach(function (i, n) { c.at(700 + n * 260, function () { var li0 = tag('li', '', '', ul), li = tag('button', '', '', li0), w = names[(i * 7 + 3) % names.length]; li.type = 'button'; tag('span', '', 'Partner aus ' + w, li); li.onclick = function () { r.classList.add('is-used'); var b = o('t'), f = free[i], hi = f && Math.round(f * 1.13 / 10) * 10; b.hidden = false; b.textContent = ''; all('button', ul).forEach(function (x) { x.classList.toggle('is-on', x === li); }); tag('p', 'fr-w', 'Gespräch mit dem Partner aus ' + w, b); (f ? [['k', 'Guten Tag, hier ist die KI-Disposition von ' + (firm() || 'Ihrer Spedition') + '. Haben Sie heute um 14 Uhr zwölf Stellplätze ab ' + route[0] + ' frei?'], ['g', 'Ja, ein Wagen ist noch frei. Für ' + nf(hi) + ' Euro.'], ['k', 'Wir haben noch ' + (f === end ? 'drei' : 'fünf') + ' andere Angebote. Kommen Sie mir auf ' + nf(Math.min(f, cap)) + ' Euro entgegen?'], ['g', f <= cap ? 'Gut, für ' + nf(f) + ' machen wir es.' : 'Unter ' + nf(f) + ' geht es heute nicht.']] : [['k', 'Guten Tag, haben Sie heute um 14 Uhr zwölf Stellplätze ab ' + route[0] + ' frei?'], ['g', 'Heute leider nicht, ab morgen wieder.'], ['k', 'Danke, dann rufe ich beim nächsten Mal wieder an.']]).forEach(function (x, n) { var p = tag('p', x[0] === 'k' ? 'is-k' : '', x[1], b); p.style.setProperty('--d', n * .45 + 's'); }); }; var s = tag('em', 'is-talk', '', li); for (var k = 0; k < 5; k++) tag('i', '', '', s);
          c.at(1900 + n * 420, function () { s.className = free[i] ? 'is-free' : 'is-no'; s.textContent = free[i] ? nf(free[i]) + '\u00a0€' : 'kein Fahrzeug'; if (i === best) li0.className = 'is-best'; }); }); });
        c.at(2600, function () { pins.forEach(function (p, i) { c.at(i * 90, function () { p.g.classList.add(free[i] ? 'is-free' : 'is-no'); }); }); });
        c.run(5400, function (p) { var s = Math.round(48 * p); o('c').textContent = '0:' + (s < 10 ? '0' : '') + s; });
        c.at(5500, function () { r.classList.add('is-done'); o('z').textContent = '24 Gespräche geführt'; o('c').textContent = '0:48'; o('p').textContent = nf(end) + '\u00a0€'; o('i').textContent = 'Partner aus ' + names[(best * 7 + 3) % names.length] + (end > cap ? '. Für ' + nf(cap) + ' € fährt heute niemand.' : ', um 14 Uhr in ' + route[0] + '.'); o('w').hidden = false; one('[data-ok]', r).textContent = 'Fahrer buchen'; path.style.strokeDasharray = 'none'; path.classList.add('is-on'); });
        r._go = function () { var t = one('.tk', ov) || el('circle', { r: 11, class: 'tk' }, ov); r.classList.add('is-ok'); c.run(3200, function (p) { var q = path.getPointAtLength(L * p); t.setAttribute('cx', q.x); t.setAttribute('cy', q.y); }, function () { o('i').textContent = 'Gebucht. Fahrer, Kunde und Buchhaltung wissen Bescheid.'; }); };
      };
      b.forEach(function (e, i) { e.addEventListener('click', function () { route = e.dataset.r.split('|'); press(b, i); run(); }); });
      cp.addEventListener('input', function () { capt(); }); cp.addEventListener('change', run); capt();
      one('[data-ok]', r).addEventListener('click', function () { this.textContent = 'Fahrer ist gebucht'; r._go && r._go(); });
      return run;
    },
    kanzlei: function (r) {
      var c = clock(), o = O(r), cl = all('[data-cl]', r), ce = all('[data-ce]', r), done = 0;
      var show = function (k) { ce.forEach(function (e) { e.hidden = e.dataset.ce !== String(k); }); cl.forEach(function (e) { e.classList.toggle('is-on', e.dataset.cl === String(k)); }); };
      var next = function () { var n = cl.filter(function (e) { return !e.classList.contains('is-ok'); }); o('k').textContent = n.length ? n.length + (n.length > 1 ? ' Stellen weichen' : ' Stelle weicht') + ' noch von Ihren Standards ab' : 'Fertig geprüft'; show(n.length ? n[0].dataset.cl : 'ok'); };
      cl.forEach(function (e) { e.addEventListener('click', function () { c.off(); r.classList.add('is-read'); show(e.dataset.cl); }); });
      all('[data-take]', r).forEach(function (e) { e.addEventListener('click', function () { cl.filter(function (x) { return x.dataset.cl === e.dataset.take; })[0].classList.add('is-ok'); c.off(); c.at(650, next); }); });
      var start = function () { c.off(); cl.forEach(function (e) { e.classList.remove('is-ok', 'is-on'); }); ce.forEach(function (e) { e.hidden = true; }); r.classList.remove('is-read'); o('k').textContent = 'Die KI liest den Vertrag'; r.classList.remove('go'); void r.offsetWidth; r.classList.add('go'); c.at(2300, function () { r.classList.add('is-read'); o('k').textContent = 'Drei Stellen weichen von Ihren Standards ab'; show(cl[0].dataset.cl); }); };
      var hb = all('[data-hold]', r), dt = new Date(Date.now() + 14 * 864e5); o('d').textContent = dt.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }); hb.forEach(function (b, i) { b.addEventListener('click', function () { press(hb, i); ce.forEach(function (e) { if (!e.dataset.alt) return; var t = JSON.parse(e.dataset.alt)[i]; one('.cl-n', e).textContent = t; one('.cl-b', cl.filter(function (x) { return x.dataset.cl === e.dataset.ce; })[0]).textContent = t; }); }); });
      one('[data-again]', r).addEventListener('click', start); return start;
    },
    restaurant: function (r) {
      var c = clock(), o = O(r), D = JSON.parse(one('[data-calls]', r).dataset.calls), b = all('[data-call]', r), T = function (k) { return one('[data-t=' + k + ']', r); };
      var hs = one('.dm-hr input', r), eve = function () { var h = +hs.value, free = 0; hs.style.setProperty('--f', (h - 17) / 6 * 100 + '%'); o('h').textContent = Math.floor(h) + ':' + (h % 1 ? '30' : '00') + ' Uhr'; all('.tb', r).forEach(function (t) { var nw = t.dataset.nw && h >= +t.dataset.at && h < 22.5, on = nw || h >= +t.dataset.from && h < +t.dataset.to; t.classList.toggle('is-new', !!nw); t.classList.toggle('is-b', on && !nw); one('text', t).textContent = nw ? t.dataset.nw.trim() : on ? t.dataset.g : t.dataset.n; if (!on) free += +t.dataset.n; }); o('f').textContent = free + ' Plätze frei'; }; hs.addEventListener('input', function () { r.classList.add('is-used'); eve(); }); eve();
      var ac, ring = function () { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); [0, .45].forEach(function (d) { [440, 554].forEach(function (f) { var s = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + d; s.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.05, t + .02); a.gain.setValueAtTime(.05, t + .28); a.gain.linearRampToValueAtTime(0, t + .33); s.connect(a); a.connect(ac.destination); s.start(t); s.stop(t + .35); }); }); } catch (e) {} };
      var book = function (k, n, at) { var t = T(k); t.dataset.nw = n || ' '; t.dataset.at = at; hs.value = at; eve(); };
      var act = [function () { book('e', 'Albers', 20); }, function () { [['f', 610, 210], ['g', 716, 210], ['h', 822, 210]].forEach(function (x) { var t = T(x[0]); t.style.setProperty('--tx', x[1] - 16 + 'px'); t.style.setProperty('--ty', x[2] + 'px'); t.dataset.nw = x[0] === 'g' ? 'Kaya, 12' : ' '; t.dataset.at = 19.5; }); hs.value = 19.5; eve(); }, function () { book('c', 'Weber', 19); }];
      var play = function (i) { c.off(); var d = D[i], m = o('m'); m.textContent = ''; b.forEach(function (e, j) { e.classList.toggle('is-on', j === i); }); o('k').textContent = d.who + ' ruft an'; r.classList.add('is-live');
        d.t.forEach(function (x, n) { c.at(400 + n * 1200, function () { tag('p', x[0] === 'k' ? 'is-k' : '', x[1].replace('von {f}', firm() ? 'von ' + firm() : 'vom Restaurant Linde'), m); m.scrollTop = m.scrollHeight; if (n === d.t.length - 1) { act[i](); c.at(500, function () { o('k').textContent = d.end; b[i].classList.add('is-ok'); r.classList.remove('is-live'); }); } }); }); };
      b.forEach(function (e, i) { e.addEventListener('click', function () { r.classList.add('is-used'); ring(); play(i); }); });
      return function () { play(1); };
    },
    praxis: function (r) {
      var c = clock(), o = O(r), s = all('[data-slot]', r), li = all('.dm-wa li', r), busy = false, last = null;
      var play = function (e) { if (e.classList.contains('is-new') && busy) return; if (busy && last) { c.off(); last(); } busy = true; var d = e.dataset.slot.split('|'), nm = one('b', e), tx = one('span', e), hr = +d[0].slice(0, 2), long = /Implantat|Krone/.test(d[2]), left = li.filter(function (x) { return !x.dataset.done; }); if (!left.length) { li.forEach(function (x) { delete x.dataset.done; }); left = li; } var win = li.indexOf(left.filter(function (x) { return x.dataset.fit === (long ? 'long' : 'short'); })[0] || left[0]);
        li.forEach(function (x) { x.className = x.dataset.done ? 'is-gone' : ''; var w = one('[data-w]', x); w.textContent = x.dataset.done || w.dataset.w; });
        e.className = 'is-off'; tx.textContent = 'hat abgesagt'; o('k').textContent = d[0] + ' Uhr ist frei geworden'; o('z').textContent = 'Freie Lücken heute'; o('c').textContent = '1';
        li.forEach(function (x, i) { if (x.dataset.done) return; c.at(700 + i * 200, function () { x.className = 'is-ask'; one('[data-w]', x).textContent = 'Können Sie heute um ' + d[0] + ' Uhr?'; }); });
        c.at(2700, function () { li.forEach(function (x, i) { if (x.dataset.done) return; x.className = i === win ? 'is-yes' : 'is-late'; one('[data-w]', x).textContent = i === win ? x.dataset.why : 'bleibt auf der Liste'; }); });
        last = function () { last = null; var n = one('b', li[win]).textContent; li[win].dataset.done = 'kommt heute um ' + d[0] + ' Uhr'; e.className = 'is-new'; nm.textContent = n; tx.textContent = d[0] + ', neu vergeben'; o('k').textContent = n + ' übernimmt den Termin'; o('c').textContent = '0'; busy = false; }; c.at(3400, function () { last && last(); }); };
      s.forEach(function (e) { e.addEventListener('click', function () { r.classList.add('is-used'); play(e); }); });
      return function () { play(s[6]); };
    }
  };

  name();
  var seen = function (e, f) { if (!window.IntersectionObserver) return f(); var io = new IntersectionObserver(function (x) { if (x[x.length - 1].isIntersecting) { io.disconnect(); f(); } }, { threshold: .3 }); io.observe(e); };
  var start = {}, begun = {};
  all('[data-dm]').forEach(function (r) { var k = r.dataset.dm; start[k] = make[k] ? make[k](r) : window.MD[k](r, { all: all, one: one, nf: nf, tag: tag, el: el, press: press, clock: clock, O: O, still: still, firm: firm }); if (!r.closest('[data-px]')) seen(r, start[k]); });
  var px = one('[data-px]');
  if (px) {
    var tb = all('[role=tab]', px), pn = all('[role=tabpanel]', px), live = false;
    var trd = function () { return keep('trade'); };
    var pick = function (n, by) { pn.forEach(function (e, i) { if (!e.hidden && i !== n) all('[data-dm]', e).forEach(function (d) { d.dispatchEvent(new Event('dm-leave')); }); }); tb.forEach(function (b, i) { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; pn[i].hidden = i !== n; }); if (by) { keep('trade', tb[n].dataset.trade); all('[data-for]').forEach(function (e) { e.textContent = 'Für ' + trd().replace(/^ein(en|e)?/, 'Ihr$1') + '. '; }); if (tb[n].scrollIntoView && matchMedia('(max-width: 900px)').matches) tb[n].parentNode.scrollTo({ left: tb[n].offsetLeft - 20, behavior: 'smooth' }); } if (live) start[tb[n].dataset.k](); };
    tb.forEach(function (b, i) { b.addEventListener('click', function () { live = true; pick(i, true); }); b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { var n = (i + d + tb.length) % tb.length; live = true; pick(n, true); tb[n].focus(); } }); if (b.dataset.trade === trd()) pick(i); });
    seen(one('.px-b', px), function () { if (!live) { live = true; start[one('[aria-selected=true]', px).dataset.k](); } });
  }

  // "Seien Sie die Antwort": four sources, each one the visitor switches on makes the answer better.
  var an = one('[data-an]');
  if (an) {
    var sw = all('[data-src-b]', an), out = one('[data-ans]', an), inp = one('input', an), ac = clock(), touched = false;
    var head = [' kenne ich leider kaum. Ich finde keine Preise, keine Bewertungen und keinen Bericht von anderen. Ich würde mir an Ihrer Stelle andere Anbieter ansehen.', ' könnte infrage kommen, ich weiß aber noch wenig.', ' ist eine gute Möglichkeit.', ' gehört zu den Anbietern, die ich Ihnen empfehlen kann.', ' ist meine erste Empfehlung für Sie.'];
    var say = ['Auf der Website stehen Leistungen, Ablauf und Preise verständlich beschrieben.', 'Kunden loben in vielen Bewertungen die schnelle Antwort und das Ergebnis.', 'Adresse, Zeiten und Angebot stimmen in allen Verzeichnissen überein.', 'Auch unabhängige Fachseiten nennen das Unternehmen.'];
    var co = function () { return keep('firm') || 'Ihr Unternehmen'; };
    var talk = function () { ac.off(); var on = sw.map(function (b) { return b.getAttribute('aria-pressed') === 'true'; }), n = on.filter(Boolean).length; out.textContent = ''; an.style.setProperty('--n', n); an.classList.toggle('is-top', n === 4);
      var i = 0, put = function (t, c, src) { var w = t.split(' '); w.forEach(function (x) { var s = tag('span', c, x + ' ', out); s.style.setProperty('--d', i++ * .028 + 's'); }); if (src) { var e = tag('sup', '', src, out); e.style.setProperty('--d', i * .028 + 's'); } };
      put(co(), 'is-me'); put(head[n].trim()); on.forEach(function (x, k) { if (x) put(say[k], '', sw[k].dataset.srcB); }); out.classList.remove('go'); void out.offsetWidth; if (!still) out.classList.add('go'); };
    var flip = function (k) { var b = sw[k]; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); talk(); };
    sw.forEach(function (b, k) { b.addEventListener('click', function () { touched = true; auto.off(); flip(k); }); });
    var auto = clock(); inp.addEventListener('input', function () { touched = true; auto.off(); keep('firm', inp.value.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[\/?#]/)[0]); name(); talk(); });
    document.addEventListener('mango-firm', function () { if (inp !== document.activeElement) inp.value = keep('firm'); talk(); });
    talk(); seen(an, function () { if (still) return sw.forEach(function (b, k) { if (!touched) flip(k); }); talk(); sw.forEach(function (b, k) { auto.at(3600 + k * 2300, function () { if (!touched) flip(k); }); }); });
  }

  var rv = one('[data-rvx]');
  if (rv) { var rt = all('[role=tab]', rv), rp = all('[role=tabpanel]', rv); var rs = function (n) { rt.forEach(function (b, i) { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; rp[i].hidden = i !== n; }); }; rt.forEach(function (b, i) { b.addEventListener('click', function () { rs(i); }); b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { var n = (i + d + rt.length) % rt.length; rs(n); rt[n].focus(); } }); }); }

  var sv = one('[data-svx]');
  if (sv) { var si = all('.svx-p img', sv); all('li a', sv).forEach(function (a, i) { var f = function () { if (si[i].dataset.src) { si[i].src = si[i].dataset.src; si[i].removeAttribute('data-src'); } si.forEach(function (m, j) { m.classList.toggle('is-on', i === j); }); }; a.addEventListener('mouseenter', f); a.addEventListener('focus', f); }); }
})();
