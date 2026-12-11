// The footer every page shares: the version link shows this site's version (from VERSION.md), and the copyright
// years run from the first year to this one.
(function () {
    fetch('/VERSION.md')
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (v) {
            v = v.trim();
            if (!/^\d/.test(v)) return;
            document.querySelectorAll('[data-version-link]').forEach(function (a) { a.textContent = 'v' + v; a.title = 'Version ' + v + ': changelog'; });
        })
        .catch(function () {});
})();
