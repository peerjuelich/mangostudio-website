// Long lists on a large screen: one row (or one screenful) at a time, with tabs under the headline. On a phone everything stays below one another.
// <ol data-rt> takes the tab names from the h3 of each item; data-rt="6" shows six items at a time with arrows; data-rt-n="a|b" gives the names.
(function () {
  if (window.mangoReiter) return; window.mangoReiter = 1;
  var big = matchMedia('(min-width: 901px)'), en = document.documentElement.lang === 'en', id = 0;
  [].forEach.call(document.querySelectorAll('ol[data-rt], ul[data-rt], div[data-rt]'), function (l) {
    var it = [].slice.call(l.children).filter(function (e) { return e.tagName !== 'SCRIPT'; }), k = +l.dataset.rt || 1, n = Math.ceil(it.length / k), at = 0; if (n < 2) return;
    var names = (l.dataset.rtN || '').split('|'), nav = document.createElement('div'), b = []; nav.className = 'rt-n' + (k > 1 && !l.dataset.rtN ? ' is-p' : ''); nav.setAttribute('role', 'tablist');
    for (var i = 0; i < n; i++) (function (i) { var e = document.createElement('button'), h = it[i].querySelector(l.dataset.rtH || 'h3, .rt-l'); e.type = 'button'; e.setAttribute('role', 'tab'); e.id = 'rt' + (++id); if (k > 1 && !l.dataset.rtN) e.setAttribute('aria-label', (en ? 'Page ' : 'Seite ') + (i + 1)); else e.textContent = names[i] || (h ? h.textContent.replace(/\s+/g, ' ').trim() : i + 1); e.addEventListener('click', function () { go(i); }); nav.appendChild(e); b.push(e); })(i);
    if (nav.classList.contains('is-p')) ['-1', '1'].forEach(function (d) { var a = document.createElement('button'); a.type = 'button'; a.className = 'rt-a'; a.setAttribute('aria-label', d < 0 ? (en ? 'Back' : 'Zurück') : (en ? 'Next' : 'Weiter')); a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>'; a.addEventListener('click', function () { go((at + +d + n) % n); }); d < 0 ? nav.insertBefore(a, nav.firstChild) : nav.appendChild(a); });
    var go = function (i) { at = i; b.forEach(function (e, j) { e.setAttribute('aria-selected', j === i ? 'true' : 'false'); e.tabIndex = j === i ? 0 : -1; }); it.forEach(function (e, j) { e.classList.toggle('is-rt', Math.floor(j / k) === i); }); dispatchEvent(new Event('scroll')); };
    nav.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); go((at + d + n) % n); b[at].focus(); } });
    var vor = l.previousElementSibling && l.previousElementSibling.matches('.hg-h') ? l.previousElementSibling : l; l.parentNode.insertBefore(nav, vor); l.classList.add('rt-on'); go(0);
    var hash = function () { var t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!t || !big.matches) return; it.forEach(function (e, j) { if (e.contains(t)) { go(Math.floor(j / k)); t.scrollIntoView(); } }); };
    addEventListener('hashchange', hash); hash();
  });
  // Drawn scenes: the layers drift a little against each other while the page scrolls
  var v = [].slice.call(document.querySelectorAll('.hg-v')); if (v.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) { var on = false, run = function () { on = false; v.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.height && r.bottom > 0 && r.top < innerHeight) e.style.setProperty('--m', ((r.top + r.height / 2) / innerHeight - .5).toFixed(3)); }); }; addEventListener('scroll', function () { if (!on) { on = true; requestAnimationFrame(run); } }, { passive: true }); run(); }
})();
// The address card: the pin drops and the ticks follow when the map comes into view
(function () { var q = document.querySelectorAll('.q-m6'); if (!q.length) return; if (!window.IntersectionObserver) return [].forEach.call(q, function (e) { e.classList.add('is-los'); }); var io = new IntersectionObserver(function (x) { x.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-los'); io.unobserve(e.target); } }); }, { threshold: .4 }); [].forEach.call(q, function (e) { io.observe(e); }); })();
