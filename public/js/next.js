// "More demos" and "More clients": shows the next three that were not opened yet in this visit. Forgotten when the tab is closed.
(function () {
  document.querySelectorAll('[data-next]').forEach(function (u) {
    var k = 'ms-' + u.dataset.next, seen = [];
    try { seen = JSON.parse(sessionStorage.getItem(k) || '[]'); } catch (e) {}
    if (seen.indexOf(u.dataset.k) < 0) seen.push(u.dataset.k);
    try { sessionStorage.setItem(k, JSON.stringify(seen)); } catch (e) {}
    var all = [].slice.call(u.children), fresh = all.filter(function (l) { return seen.indexOf(l.dataset.k) < 0; });
    // after the last one it starts again with the ones seen longest ago
    if (fresh.length < 3) fresh = fresh.concat(all.filter(function (l) { return fresh.indexOf(l) < 0; }).sort(function (a, b) { return seen.indexOf(a.dataset.k) - seen.indexOf(b.dataset.k); }));
    fresh.slice(0, 3).forEach(function (l) { u.insertBefore(l, null); });
    all.forEach(function (l) { l.hidden = fresh.slice(0, 3).indexOf(l) < 0; });
  });
})();
