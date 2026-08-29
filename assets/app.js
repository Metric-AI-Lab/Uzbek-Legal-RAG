/* Uzbek Legal RAG — project page.
   Plain script (no modules) so the page also works opened straight from disk. */
(function () {
  'use strict';

  var fmt = function (v) { return v.toFixed(3); };
  var root = document.documentElement;

  /* ---------------- theme ---------------- */

  try {
    var saved = localStorage.getItem('ulr-theme');
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) { /* storage unavailable — the OS setting stands */ }

  var toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') === 'dark' ||
        (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var next = dark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('ulr-theme', next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------------- helpers ---------------- */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function pill(cls, label) { return el('span', 'pill pill--' + cls, label); }

  function barCell(value, max, color) {
    var td = el('td', 'col-bar');
    var wrap = el('div', 'bar');
    var track = el('div', 'bar__track');
    var fill = el('div', 'bar__fill');
    fill.style.background = color;
    fill.style.width = (value / max * 100).toFixed(1) + '%';
    track.appendChild(fill);
    wrap.appendChild(track);
    wrap.appendChild(el('span', 'bar__val', fmt(value)));
    td.appendChild(wrap);
    return td;
  }

  function wireToggles(attr, onPick) {
    var btns = document.querySelectorAll('[' + attr + ']');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        onPick(btn.getAttribute(attr));
      });
    });
  }

  /* ---------------- embedders ---------------- */

  var embFilter = 'all';

  function renderEmbedders() {
    var tbody = document.querySelector('#embTable tbody');
    tbody.innerHTML = '';

    var rows = EMBEDDERS
      .filter(function (r) { return embFilter === 'all' || r.open; })
      .slice()
      .sort(function (a, b) { return b.inDomain - a.inDomain; });

    var max = Math.max.apply(null, rows.map(function (r) { return r.inDomain; }));

    rows.forEach(function (r, i) {
      var tr = el('tr');
      if (r.ours) tr.className = 'row-ours';
      tr.appendChild(el('td', 'col-rank', String(i + 1)));

      var name = el('td', 'col-name');
      name.appendChild(el('span', 'mname', r.name));
      if (r.ours) name.appendChild(pill('ours', 'ours'));
      tr.appendChild(name);

      tr.appendChild(barCell(r.inDomain, max, r.open ? 'var(--s-open)' : 'var(--s-api)'));
      tr.appendChild(el('td', 'dim', fmt(r.mteb)));
      tbody.appendChild(tr);
    });
  }

  wireToggles('data-filter', function (v) { embFilter = v; renderEmbedders(); });

  /* ---------------- generators ---------------- */

  var genFilter = 'all';

  function renderGenerators() {
    var tbody = document.querySelector('#genTable tbody');
    tbody.innerHTML = '';

    var rows = GENERATORS.filter(function (r) { return genFilter === 'all' || r.open; });
    var max = Math.max.apply(null, rows.map(function (r) { return r.overall; }));

    rows.forEach(function (r, i) {
      var tr = el('tr');
      tr.appendChild(el('td', 'col-rank', String(i + 1)));

      var name = el('td', 'col-name');
      name.appendChild(el('span', 'mname', r.name));
      tr.appendChild(name);

      tr.appendChild(el('td', 'dim', r.retriever));
      tr.appendChild(barCell(r.overall, max, r.open ? 'var(--s-open)' : 'var(--s-api)'));
      ['compl', 'ctx', 'halluc', 'legal'].forEach(function (k) {
        tr.appendChild(el('td', 'dim', fmt(r[k])));
      });
      tbody.appendChild(tr);
    });
  }

  wireToggles('data-gfilter', function (v) { genFilter = v; renderGenerators(); });

  /* ---------------- bibtex ---------------- */

  var copyBtn = document.getElementById('copyBib');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = document.getElementById('bibtex').textContent;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = 'Copied';
          setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1600);
        }, function () { copyBtn.textContent = 'Press ⌘C'; });
      } else {
        copyBtn.textContent = 'Press ⌘C';
      }
    });
  }

  renderEmbedders();
  renderGenerators();
})();
