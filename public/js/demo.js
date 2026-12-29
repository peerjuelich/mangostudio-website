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
      var c = clock(), o = O(r), b = all('[data-r]', r), tr = all('[data-p]', r), route = ['Hamburg', 'München'], cp = one('.fr-c input', r), base = { 'Hamburg|München': 1180, 'Bielefeld|Wien': 1460, 'Köln|Berlin': 890 }, free = {}, cap, end, best = 2;
      var lim = function () { return Math.round(base[route.join('|')] * cp.value / 1000) * 10; }, capt = function () { o('x').textContent = nf(lim()) + '\u00a0€'; cp.style.setProperty('--f', (cp.value - 90) / 25 * 100 + '%'); };
      var read = function (i) { var t = o('t'), f = free[i], hi = f && Math.round(f * 1.13 / 10) * 10; tr.forEach(function (x, j) { x.classList.toggle('is-on', j === i); }); o('k').textContent = 'Gespräch mit ' + tr[i].cells[0].textContent; t.textContent = '';
        (f ? [['k', 'Guten Tag, hier ist die KI-Disposition von ' + (firm() || 'Ihrer Spedition') + '. Haben Sie heute um 14 Uhr zwölf Stellplätze ab ' + route[0] + ' frei?'], ['g', 'Ja, ein Wagen ist noch frei. Für ' + nf(hi) + ' Euro.'], ['k', 'Mir liegen weitere Angebote vor. Geht es auch für ' + nf(Math.min(f, cap)) + ' Euro?'], ['g', f <= cap ? 'Gut, für ' + nf(f) + ' Euro fahren wir.' : 'Unter ' + nf(f) + ' Euro geht es heute nicht.']] : [['k', 'Guten Tag, haben Sie heute um 14 Uhr zwölf Stellplätze ab ' + route[0] + ' frei?'], ['g', 'Heute leider nicht, ab morgen wieder.'], ['k', 'Danke, dann melde ich mich beim nächsten Mal.']]).forEach(function (x, n) { tag('p', x[0] === 'k' ? 'is-k' : '', x[1], t).style.setProperty('--d', n * .25 + 's'); }); };
      var run = function () { c.off(); capt(); cap = lim(); var P = base[route.join('|')], low = Math.round(P * .94 / 10) * 10, n = 0; end = Math.max(low, Math.min(P, cap)); free = { 0: P + 210, 2: end, 4: P + 95, 6: P + 40, 8: P + 160 }; o('w').hidden = true; o('t').textContent = ''; o('k').textContent = 'Gespräch'; o('z').textContent = '0 von 9 Partnern erreicht';
        tr.forEach(function (t, i) { var s = one('[data-s]', t), e = one('[data-e]', t); t.className = ''; s.className = ''; s.textContent = 'wartet'; e.textContent = ''; c.at(250 + i * 90, function () { s.className = 'is-talk'; s.textContent = 'spricht'; });
          c.at(1500 + (i * 5 % 9) * 330, function () { s.className = free[i] ? 'is-free' : 'is-no'; s.textContent = free[i] ? 'Angebot' : 'kein Fahrzeug'; e.textContent = free[i] ? nf(free[i]) + '\u00a0€' : ''; o('z').textContent = ++n + ' von 9 Partnern erreicht'; }); });
        c.at(4700, function () { tr[best].classList.add('is-best'); o('p').textContent = nf(end) + '\u00a0€'; o('i').textContent = tr[best].cells[0].textContent + (end > cap ? '. Für ' + nf(cap) + ' € fährt heute niemand.' : ', um 14 Uhr in ' + route[0]); one('[data-ok]', r).textContent = 'Fahrer buchen'; o('w').hidden = false; read(best); }); };
      tr.forEach(function (t, i) { var f = function () { if (!one('.is-free, .is-no', t)) return; r.classList.add('is-used'); read(i); }; t.addEventListener('click', f); t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); });
      b.forEach(function (e, i) { e.addEventListener('click', function () { r.classList.add('is-used'); route = e.dataset.r.split('|'); press(b, i); run(); }); });
      cp.addEventListener('input', capt); cp.addEventListener('change', run); capt();
      one('[data-ok]', r).addEventListener('click', function () { this.textContent = 'Fahrer ist gebucht'; o('i').textContent = 'Fahrer, Kunde und Buchhaltung haben die Bestätigung.'; });
      return run;
    },
    kanzlei: function (r) {
      var c = clock(), o = O(r), cl = all('[data-cl]', r), ce = all('[data-ce]', r), done = 0;
      var show = function (k) { ce.forEach(function (e) { e.hidden = e.dataset.ce !== String(k); }); cl.forEach(function (e) { e.classList.toggle('is-on', e.dataset.cl === String(k)); }); };
      var next = function () { var n = cl.filter(function (e) { return !e.classList.contains('is-ok'); }); o('h').textContent = n.length ? n.length + (n.length > 1 ? ' Abweichungen' : ' Abweichung') : 'Fertig geprüft'; o('k').textContent = n.length ? n.length + (n.length > 1 ? ' Stellen weichen' : ' Stelle weicht') + ' noch von Ihren Standards ab' : 'Fertig geprüft'; show(n.length ? n[0].dataset.cl : 'ok'); };
      cl.forEach(function (e) { e.addEventListener('click', function () { c.off(); r.classList.add('is-read'); show(e.dataset.cl); }); });
      all('[data-take]', r).forEach(function (e) { e.addEventListener('click', function () { cl.filter(function (x) { return x.dataset.cl === e.dataset.take; })[0].classList.add('is-ok'); c.off(); c.at(650, next); }); });
      var start = function () { c.off(); cl.forEach(function (e) { e.classList.remove('is-ok', 'is-on'); }); ce.forEach(function (e) { e.hidden = true; }); r.classList.remove('is-read'); o('k').textContent = 'Die KI liest den Vertrag'; r.classList.remove('go'); void r.offsetWidth; r.classList.add('go'); c.at(2300, function () { r.classList.add('is-read'); o('k').textContent = 'Drei Stellen weichen von Ihren Standards ab'; show(cl[0].dataset.cl); }); };
      var hb = all('[data-hold]', r), dt = new Date(Date.now() + 14 * 864e5); o('d').textContent = dt.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }); hb.forEach(function (b, i) { b.addEventListener('click', function () { press(hb, i); ce.forEach(function (e) { if (!e.dataset.alt) return; var t = JSON.parse(e.dataset.alt)[i]; one('.cl-n', e).textContent = t; one('.cl-b', cl.filter(function (x) { return x.dataset.cl === e.dataset.ce; })[0]).textContent = t; }); }); });
      one('[data-again]', r).addEventListener('click', start); return start;
    },
    restaurant: function (r) {
      var c = clock(), o = O(r), D = JSON.parse(one('[data-calls]', r).dataset.calls), b = all('[data-call]', r), n = 0, last = [], stp = o('st') ? [].slice.call(o('st').children) : [], step = function (k) { stp.forEach(function (e, i) { e.classList.toggle('is-on', i === k); e.classList.toggle('is-ok', i < k); }); };
      var book = function (k, at, len, name, note, more) { var l = one('[data-t=' + k + '] > div', r), e = tag('span', 'rs-b is-new', '', l); last = [e, one('p b', l.parentNode).textContent, at]; e.style.left = (at - 17) / 6 * 100 + '%'; e.style.width = len / 6 * 100 + '%'; tag('b', '', name, e); e.append(note); if (more) { e.classList.add('is-3'); tag('em', '', more, e); } };
      var act = [function () { book('e', 20, 2.5, 'Albers', '4 Personen'); }, function () { book('f', 19.5, 3.4, 'Kaya, 12 Personen', 'Tische 7, 8 und 9 zusammengestellt', 'Geburtstag, Torte um 21 Uhr'); }, function () { book('c', 19, 2, 'Weber', '2 Personen, glutenfrei'); }], did = {};
      // The booking leaves the chat bubble as a card and lands in its place in the plan
      var fly = function (from, to) { if (still || !to.animate || !from) return; var s = one('.dm-s', r), z = s.getBoundingClientRect(), k = z.width / s.offsetWidth || 1, a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), g = to.cloneNode(true); g.className = 'rs-b is-new rs-fly'; g.style.cssText = 'left:' + (b.left - z.left) / k + 'px;top:' + (b.top - z.top) / k + 'px;width:' + b.width / k + 'px;height:' + b.height / k + 'px'; s.appendChild(g); to.style.visibility = 'hidden';
        var sc = Math.min(.8, a.width / b.width, 66 / b.height), x = (a.left - b.left) / k, y = (a.top + a.height / 2 - b.top - b.height / 2) / k; g.animate([{ transform: 'translate(' + x + 'px,' + y + 'px) scale(' + sc + ')', opacity: 0 }, { transform: 'translate(' + x + 'px,' + (y - 10) + 'px) scale(' + sc + ')', opacity: 1, offset: .22, easing: 'cubic-bezier(.5,0,.1,1)' }, { transform: 'none', opacity: 1 }], { duration: 1300, fill: 'both' }).onfinish = function () { to.style.visibility = ''; g.remove(); }; };
      var cb = one('.dm-cb', r), box = cb.parentNode; var play = function (i) { c.off(); box.insertBefore(cb, box.firstChild); all('.rs-fly', r).forEach(function (e) { e.remove(); }); all('.rs-b.is-new', r).forEach(function (e) { e.style.visibility = ''; }); var d = D[i], m = o('m'); r.classList.add('is-los'); step(1); all('.rs-b.is-new', r).forEach(function (e) { e.classList.remove('is-pu'); }); m.textContent = ''; b.forEach(function (e, j) { e.classList.toggle('is-on', j === i); }); o('k').textContent = d.who + ', Anruf mitgeschrieben'; r.classList.add('is-live');
        d.t.forEach(function (x, q) { c.at(400 + q * 1200, function () { tag('p', x[0] === 'k' ? 'is-k' : '', x[1].replace('von {f}', firm() ? 'von ' + firm() : 'vom Restaurant Linde'), m); box.scrollTop = box.scrollHeight; if (q === d.t.length - 1) { var neu = !did[i]; if (neu) { n++; act[i](); did[i] = last; } step(2); fly(m.lastChild, did[i][0]); one('span em', b[i]).textContent = 'Eingetragen: ' + (i === 1 ? 'Tische 7, 8 und 9' : did[i][1]) + ', ' + String(did[i][2]).replace('.5', ':30').replace(/^(\d+)$/, '$1:00'); c.at(400, function () { o('k').textContent = d.end; o('f').textContent = n + (n > 1 ? ' neue Reservierungen' : ' neue Reservierung') + ' am Telefon'; b[i].classList.add('is-ok'); r.classList.remove('is-live'); }); c.at(1500, function () { box.appendChild(cb); box.scrollTo({ top: box.scrollHeight, behavior: still ? 'auto' : 'smooth' }); }); } }); }); };
      b.forEach(function (e, i) { e.addEventListener('click', function () { r.classList.add('is-used'); play(i); }); });
      return function () { c.at(6000, function () { if (!r.classList.contains('is-los')) play(1); }); };
    },
    praxis: function (r) {
      var c = clock(), o = O(r), s = all('[data-slot]', r), li = all('.dm-wa li', r), busy = false, last = null;
      var play = function (e) { if (e.classList.contains('is-new') && busy) return; if (busy && last) { c.off(); last(); } busy = true; var d = e.dataset.slot.split('|'), nm = one('b', e), tx = one('span', e), hr = +d[0].slice(0, 2), long = /Implantat|Krone/.test(d[2]), left = li.filter(function (x) { return !x.dataset.done; }); if (!left.length) { li.forEach(function (x) { delete x.dataset.done; }); left = li; } var win = li.indexOf(left.filter(function (x) { return x.dataset.fit === (long ? 'long' : 'short'); })[0] || left[0]);
        li.forEach(function (x) { x.className = x.dataset.done ? 'is-gone' : ''; var w = one('[data-w]', x); w.textContent = x.dataset.done || w.dataset.w; });
        e.className = 'is-off'; tx.textContent = 'hat abgesagt'; o('k').textContent = d[0] + ' Uhr ist frei geworden'; o('z').textContent = 'Freie Lücken heute'; o('c').textContent = '1'; if (o('wm')) o('wm').textContent = 'Heute wird um ' + d[0] + ' Uhr ein Termin frei. Passt das bei Ihnen?';
        li.forEach(function (x, i) { if (x.dataset.done) return; c.at(700 + i * 200, function () { x.className = 'is-ask'; one('[data-w]', x).textContent = 'Können Sie heute um ' + d[0] + ' Uhr?'; }); });
        c.at(2700, function () { li.forEach(function (x, i) { if (x.dataset.done) return; var w = one('[data-w]', x); x.className = i === win ? 'is-yes' : ''; w.textContent = i === win ? x.dataset.why : w.dataset.w; }); });
        last = function () { last = null; var n = one('b', li[win]).textContent; li[win].dataset.done = 'kommt heute um ' + d[0] + ' Uhr'; e.className = 'is-new'; nm.textContent = n; tx.textContent = d[0] + ', neu vergeben'; o('k').textContent = n + ' übernimmt den Termin'; o('c').textContent = '0'; busy = false; }; c.at(3400, function () { last && last(); }); };
      s.forEach(function (e) { e.addEventListener('click', function () { r.classList.add('is-used'); play(e); }); });
      return function () { play(s[6]); };
    }
  };

  name();
  var seen = function (e, f) { if (!window.IntersectionObserver) return f(); var io = new IntersectionObserver(function (x) { if (x[x.length - 1].isIntersecting) { io.disconnect(); f(); } }, { threshold: .3 }); io.observe(e); };
  // The pictures of a demo load while the visitor is still reading above it, and those behind the other tabs right after.
  var warm = function (r) { all('img', r).forEach(function (m) { var u = m.dataset.src || (m.loading === 'lazy' && m.getAttribute('src')); if (u) { new Image().src = u; if (!m.dataset.src) m.loading = 'eager'; } }); all('image', r).forEach(function (m) { new Image().src = m.getAttribute('href'); }); };
  all('[data-px], [data-dm]').forEach(function (r) { if (!window.IntersectionObserver) return warm(r); var io = new IntersectionObserver(function (x) { if (x[0].isIntersecting) { io.disconnect(); warm(r); } }, { rootMargin: '1800px 0px' }); io.observe(r); });
  var start = {}, begun = {};
  all('[data-dm]').forEach(function (r) { var k = r.dataset.dm; start[k] = make[k] ? make[k](r) : window.MD[k](r, { all: all, one: one, nf: nf, tag: tag, el: el, press: press, clock: clock, O: O, still: still, firm: firm }); if (!r.closest('[data-px]')) seen(r, start[k]); });
  var px = one('[data-px]');
  if (px) {
    var tb = all('.px-n [role=tab]', px), pn = tb.map(function (b) { return document.getElementById(b.getAttribute('aria-controls')); }), live = false;
    var trd = function () { return keep('trade'); };
    var pick = function (n, by) { pn.forEach(function (e, i) { if (!e.hidden && i !== n) all('[data-dm]', e).forEach(function (d) { d.dispatchEvent(new Event('dm-leave')); }); }); tb.forEach(function (b, i) { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; pn[i].hidden = i !== n; }); if (by) { keep('trade', tb[n].dataset.trade); all('[data-for]').forEach(function (e) { if (document.documentElement.lang !== 'en') e.textContent = 'Für ' + trd().replace(/^ein(en|e)?/, 'Ihr$1') + '. '; }); if (tb[n].scrollIntoView && matchMedia('(max-width: 900px)').matches) tb[n].parentNode.scrollTo({ left: tb[n].offsetLeft - 20, behavior: 'smooth' }); } if (live) (start[tb[n].dataset.k] || Boolean)(); };
    tb.forEach(function (b, i) { b.addEventListener('click', function () { live = true; pick(i, true); }); b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { var n = (i + d + tb.length) % tb.length; live = true; pick(n, true); tb[n].focus(); } }); if (b.dataset.trade === trd()) pick(i); });
    seen(one('.px-b', px), function () { if (!live) { live = true; (start[one('[aria-selected=true]', px).dataset.k] || Boolean)(); } });
  }

  // Asking for one of the examples keeps the trade for the booking window
  all('[data-book][data-trade]').forEach(function (a) { a.addEventListener('click', function () { keep('trade', a.dataset.trade); all('[data-for]').forEach(function (e) { if (document.documentElement.lang !== 'en') e.textContent = 'Für ' + a.dataset.trade.replace(/^ein(en|e)?/, 'Ihr$1') + '. '; }); }, true); });
  // The pictures behind the other tabs, and the town, as soon as the visitor points at the row of tabs
  if (px) { var tl = one('.px-n', px), early = function () { warm(px); document.dispatchEvent(new Event('mango-town')); }; tl.addEventListener('pointerenter', early, { once: true }); tl.addEventListener('focusin', early, { once: true }); }

  // "Your idea": a chat with Peer that opens WhatsApp in a new tab with the text filled in
  all('[data-idee]').forEach(function (r) { var t = one('textarea', r), l = all('.idx-i button', r), en = document.documentElement.lang === 'en', go = one('form button', r);
    var say = function (x) { t.value = x; go.classList.toggle('is-on', !!x.trim()); };
    l.forEach(function (b) { b.addEventListener('click', function () { l.forEach(function (x) { x.classList.toggle('is-on', x === b); }); say((en ? 'Hello Peer, I would like to hand this over: ' : 'Hallo Peer, das würde ich gern abgeben: ') + b.textContent + '. '); t.focus(); t.setSelectionRange(t.value.length, t.value.length); }); });
    t.addEventListener('input', function () { go.classList.toggle('is-on', !!t.value.trim()); });
    one('form', r).addEventListener('submit', function (e) { e.preventDefault(); if (!t.value.trim()) return t.focus(); window.open('https://wa.me/4915783923929?text=' + encodeURIComponent(t.value.trim()), '_blank', 'noopener'); if (window.gtag) window.gtag('event', 'idee_whatsapp'); }); });

  // "Seien Sie die Antwort": four sources, each one the visitor switches on makes the answer better.
  var an = one('[data-an]');
  if (an) {
    var sw = all('[data-src-b]', an), out = one('[data-ans]', an), inp = one('input', an), ac = clock(), touched = false;
    var head = [' kenne ich leider kaum. Ich finde keine Preise, keine Bewertungen und keinen Bericht von anderen. Ich würde mir an Ihrer Stelle andere Anbieter ansehen.', ' könnte infrage kommen, ich weiß aber noch wenig.', ' ist eine gute Möglichkeit.', ' gehört zu den Anbietern, die ich Ihnen empfehlen kann.', ' ist meine erste Empfehlung für Sie.'];
    var say = ['Auf der Website stehen Leistungen, Ablauf und Preise verständlich beschrieben.', 'Kunden loben in vielen Bewertungen die schnelle Antwort und das Ergebnis.', 'Adresse, Zeiten und Angebot stimmen in allen Verzeichnissen überein.', 'Auch unabhängige Fachseiten nennen das Unternehmen.'];
    var co = function () { return keep('firm') || 'Ihr Unternehmen'; };
    var talk = function () { ac.off(); var on = sw.map(function (b) { return b.getAttribute('aria-pressed') === 'true'; }), n = on.filter(Boolean).length; out.textContent = ''; an.style.setProperty('--n', n); an.classList.toggle('is-top', n === 4);
      var i = 0, put = function (t, c, src) { var w = t.split(' '); w.forEach(function (x) { var s = tag('span', c, x + ' ', out); s.style.setProperty('--d', i++ * .028 + 's'); }); if (src) { var e = tag('sup', '', src, out); e.style.setProperty('--d', i * .028 + 's'); } };
      var me = tag('mark', 'is-me', co(), out); me.style.setProperty('--d', '0s'); i = 3; out.append(' '); put(head[n].trim()); on.forEach(function (x, k) { if (x) put(say[k], '', sw[k].dataset.srcB); }); out.classList.remove('go'); void out.offsetWidth; if (!still) out.classList.add('go'); };
    var flip = function (k) { var b = sw[k]; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); talk(); };
    sw.forEach(function (b, k) { b.addEventListener('click', function () { touched = true; auto.off(); flip(k); }); });
    var auto = clock(); inp.addEventListener('input', function () { touched = true; auto.off(); keep('firm', inp.value.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[\/?#]/)[0]); name(); talk(); });
    document.addEventListener('mango-firm', function () { if (inp !== document.activeElement) inp.value = keep('firm'); talk(); });
    talk(); seen(an, function () { if (still) return sw.forEach(function (b, k) { if (!touched) flip(k); }); talk(); sw.forEach(function (b, k) { auto.at(2200 + k * 1700, function () { if (!touched) flip(k); }); }); });
  }

  var rv = one('[data-rvx]');
  if (rv) { var rt = all('[role=tab]', rv), rp = all('[role=tabpanel]', rv); var rs = function (n) { rt.forEach(function (b, i) { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; rp[i].hidden = i !== n; }); }; rt.forEach(function (b, i) { b.addEventListener('click', function () { rs(i); }); b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { var n = (i + d + rt.length) % rt.length; rs(n); rt[n].focus(); } }); }); }

  var sv = one('[data-svx]');
  if (sv) { var si = all('.svx-p img', sv); all('li a', sv).forEach(function (a, i) { var f = function () { if (si[i].dataset.src) { si[i].src = si[i].dataset.src; si[i].removeAttribute('data-src'); } si.forEach(function (m, j) { m.classList.toggle('is-on', i === j); }); }; a.addEventListener('mouseenter', f); a.addEventListener('focus', f); }); }
})();
