// The story: a panel starts moving when it comes into view; the buttons change the trade without moving the page.
(function () {
  var all = function (s, e) { return [].slice.call((e || document).querySelectorAll(s)); }, r = document.querySelector('[data-wg]');
  var io = 'IntersectionObserver' in window && new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: .3 });
  all('[data-wc], [data-kiq]').forEach(function (e) { if (io) io.observe(e); else e.classList.add('is-in'); });
  // Listen to the example call: the picture beside the button follows the recording
  all('[data-hoer]').forEach(function (b) {
    var a, box = b.closest('.wg-c'), at = b.dataset.at.split(',').map(Number), n = [].slice.call(box.querySelectorAll('.tra-m')) , t = box.querySelector('.cal-t'), k = box.querySelector('.kal');
    var tb = box.querySelector('.anr-t'); n = n.slice(0, at.length); n.forEach(function (e, j) { var z = e.querySelector('time'), s = Math.floor(at[j]) || 1; if (z) z.textContent = '0:' + ('0' + s).slice(-2); }); n.push(k); at.push(+b.dataset.kal); box.classList.add('is-leer');
    var clear = function () { n.forEach(function (e) { if (e) e.classList.remove('is-da', 'is-now'); }); box.classList.remove('is-voll'); };
    if (t) t.textContent = '00:00';
    // Each sentence appears when it is spoken, the calendar entry comes last
    var show = function () { if (a.paused) return; var s = a.currentTime, last = at.length - 1, i = at.slice(0, last).filter(function (x) { return s >= x - .15; }).length - 1, was = box.querySelectorAll('.is-da').length; n.forEach(function (e, j) { if (e) { e.classList.toggle('is-da', j === last ? s >= at[last] - .15 : j <= i); e.classList.toggle('is-now', j === i || (j === last && s >= at[last] - .15)); } }); if (tb && box.querySelectorAll('.is-da').length !== was) tb.scrollTo({ top: tb.scrollHeight, behavior: 'smooth' }); if (t) t.textContent = '00:' + ('0' + Math.floor(s)).slice(-2); b.style.setProperty('--w', (a.duration ? s / a.duration * 100 : 0) + '%'); };
    var stop = function () { b.classList.remove('is-play'); box.classList.remove('is-hear'); if (a.ended) { n.forEach(function (e) { if (e) { e.classList.add('is-da'); e.classList.remove('is-now'); } }); box.classList.add('is-voll'); if (tb) tb.scrollTop = tb.scrollHeight; a.currentTime = 0; b.style.setProperty('--w', '0%'); } };
    b.addEventListener('click', function () { if (!a) { a = new Audio(b.dataset.hoer); a.addEventListener('timeupdate', show); a.addEventListener('pause', stop); a.addEventListener('ended', stop); } if (a.paused) { if (!a.currentTime) clear(); box.classList.add('is-los'); a.play(); b.classList.add('is-play'); box.classList.add('is-hear', 'is-in'); if (window.gtag) window.gtag('event', 'anruf_angehoert'); } else a.pause(); });
  });
  if (!r) return;
  // The pictures of the other trades are ready before anyone clicks on them
  var warm = function () { all('[data-wv][hidden] img', r).forEach(function (m) { m.loading = 'eager'; new Image().src = m.currentSrc || m.src; }); all('[data-wv][hidden] [style*="url("]', r).forEach(function (e) { var u = /url\(["']?([^"')]+)/.exec(e.getAttribute('style')); if (u) new Image().src = u[1]; }); };
  if ('IntersectionObserver' in window) { var wo = new IntersectionObserver(function (x) { if (x[0].isIntersecting) { wo.disconnect(); warm(); } }, { rootMargin: '1600px 0px' }); wo.observe(r); }
  var g = all('[data-wv]', r), b = all('[data-w]', r);
  b.forEach(function (e) { e.addEventListener('click', function () { b.forEach(function (x) { x.setAttribute('aria-pressed', x === e); }); g.forEach(function (x) { x.hidden = x.dataset.wv !== e.dataset.w; }); }); });
})();
