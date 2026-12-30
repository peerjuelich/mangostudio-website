// The row of reviews: moves by itself, stops under the mouse, follows the mouse or finger when dragged.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('[data-lauf]'), function (r) {
    if (r.dataset.on) return; r.dataset.on = 1; r.classList.add('is-js');
    var dir = r.dataset.dir === '-1' ? -1 : 1, v0 = r.classList.contains('is-gross') ? 54 : 26, // pixels per second
       u = r.querySelector('ul'), n = u.children.length, i, c, w = 0, x = 0, v = 0, over = false, focus = false, seen = true, drag = null, moved = 0, last = 0;
    for (i = 0; i < n * Math.max(2, Math.ceil(9 / n)); i++) { c = u.children[i % n].cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.inert = true; c.className = 'is-copy'; u.appendChild(c); }
    var size = function () { w = u.children[n].offsetLeft - u.children[0].offsetLeft; };
    var put = function () { if (w) x = ((x % w) + w) % w; u.style.transform = 'translate3d(' + -x + 'px,0,0)'; };
    size(); addEventListener('resize', size); addEventListener('load', size);
    var step = function (t) {
      var d = last ? Math.min(1500, t - last) / 1000 : 0; last = t; // the time that has passed, so the speed is the same in a slow or busy window
      if (seen && !drag) { if (Math.abs(v) > 4) { x += v * d; v *= Math.pow(.04, d); put(); } else if (!still && !over && !focus) { x += v0 * dir * d; put(); } }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(r);
    r.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') over = true; });
    r.addEventListener('pointerleave', function () { over = false; });
    r.addEventListener('focusin', function (e) { var l = e.target.closest('li'); if (!l || !e.target.matches(':focus-visible')) return; focus = true; r.scrollLeft = 0; x = l.offsetLeft - u.children[0].offsetLeft; put(); });
    r.addEventListener('focusout', function () { focus = false; });
    r.addEventListener('dragstart', function (e) { e.preventDefault(); });
    r.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { id: e.pointerId, x: e.clientX, s: x, l: e.clientX, t: e.timeStamp }; moved = 0; v = 0; });
    addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx));
      if (moved > 5) { r.classList.add('is-drag'); x = drag.s - dx; var dt = e.timeStamp - drag.t; if (dt > 0) v = .7 * v + .3 * (drag.l - e.clientX) / dt * 1000; drag.l = e.clientX; drag.t = e.timeStamp; put(); }
    });
    var end = function (e) { if (!drag || e.pointerId !== drag.id) return; if (e.timeStamp - drag.t > 90 || still) v = 0; drag = null; r.classList.remove('is-drag'); };
    addEventListener('pointerup', end); addEventListener('pointercancel', end);
    r.addEventListener('click', function (e) { if (moved > 5) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  });
})();
