// Maps on the client pages: chips, area and pin always say the same.
(function () {
  if (window.mangoKarte) return; window.mangoKarte = 1;
  [].forEach.call(document.querySelectorAll('[data-karte]'), function (k) {
    var m = k.querySelector('.kt-m'), svg = m.querySelector('svg'), g = m.querySelector('.kt-g'), pin = m.querySelector('.kt-p'), sh = m.querySelector('.kt-s'), H = +m.dataset.h, V = 517, area = [].slice.call(m.querySelectorAll('[data-n]')), b = [].slice.call(k.querySelectorAll('button')), lab = [].slice.call(m.querySelectorAll('.kt-l')), th = [].slice.call(m.querySelectorAll('[data-d]')), now, z = [0, 0, 1000];
    // The drawing always fills its frame; every point is worked out with the same numbers
    var at = function (x, y) { var s = m.clientWidth / z[2]; return [(x - z[0]) * s, (y - z[1]) * s]; };
    var put = function () { var a = area.filter(function (e) { return e.dataset.n === now.dataset.o; })[0], thing = th.some(function (e) { return e.dataset.d === now.dataset.t; }); V = 1000 * m.clientHeight / (m.clientWidth || 1000); svg.setAttribute('viewBox', '0 0 1000 ' + V.toFixed(1)); var c = a.dataset.v ? a.dataset.v.split(' ').map(Number) : [500, H / 2, 1000]; z = [c[0] - c[2] / 2, c[1] - c[2] * V / 2000, c[2]]; var f = 1000 / z[2]; g.style.transform = 'scale(' + f + ') translate(' + -z[0] + 'px,' + -z[1] + 'px)';
      area.forEach(function (e) { e.classList.toggle('is-on', e === a); }); b.forEach(function (e) { e.setAttribute('aria-pressed', e === now ? 'true' : 'false'); }); th.forEach(function (e) { e.classList.toggle('is-on', e.dataset.d === now.dataset.t); });
      var p = at(+a.dataset.x, +a.dataset.y); [pin, sh].forEach(function (e) { e.style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)'; }); k.classList.toggle('is-ding', thing); lab.forEach(function (e) { var q = at(+e.dataset.x, +e.dataset.y); e.style.transform = 'translate(-50%,-50%) translate(' + q[0] + 'px,' + q[1] + 'px)'; }); };
    b.forEach(function (e) { e.addEventListener('click', function () { now = e; pin.classList.remove('is-hop'); void pin.offsetWidth; pin.classList.add('is-hop'); put(); }); });
    area.forEach(function (e) { e.addEventListener('click', function () { var t = b.filter(function (x) { return x.dataset.o === e.dataset.n; })[0]; if (t) t.click(); }); });
    now = b.filter(function (e) { return e.getAttribute('aria-pressed') === 'true'; })[0] || b[0]; svg.setAttribute('preserveAspectRatio', 'xMidYMid slice'); put(); requestAnimationFrame(function () { k.classList.add('is-an'); });
    if (window.ResizeObserver) new ResizeObserver(put).observe(m); else addEventListener('resize', put);
  });
})();
