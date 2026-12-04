/*
 * skeleton.js — Loading skeleton (shimmer) TV Core Making
 * -------------------------------------------------------
 * Ringan, tanpa dependensi, dan aman dibuka via file://.
 * Warna otomatis menyesuaikan tema:
 *   - index.html / data-oee / planning / pergantian / news : html.dark
 *   - visualisasi-wip-core / mapping                     : body.dark-mode
 *
 * Pemakaian:
 *   <script src="skeleton.js"></script>
 *   <div id="daftar" data-skeleton="list" data-skeleton-rows="5"></div>
 *   <tbody data-skeleton="table" data-skeleton-rows="8"></tbody>
 *
 * Jenis: list | table | cards | chart | dashboard
 * Skeleton otomatis hilang begitu elemen diisi konten asli (MutationObserver),
 * atau setelah 15 detik sebagai pengaman.
 */
(function () {
  'use strict';
  if (window.TvcSkeleton) return;

  var CSS = [
    '.tvc-sk{--tvc-sk-base:rgba(100,116,139,.20);--tvc-sk-shine:rgba(255,255,255,.65);--tvc-sk-line:rgba(148,163,184,.28);}',
    'html.dark .tvc-sk,body.dark-mode .tvc-sk,html.dark-mode .tvc-sk,[data-theme="dark"] .tvc-sk{--tvc-sk-base:rgba(148,163,184,.16);--tvc-sk-shine:rgba(255,255,255,.07);--tvc-sk-line:rgba(148,163,184,.16);}',
    '.tvc-sk-block{position:relative;overflow:hidden;background:var(--tvc-sk-base,rgba(100,116,139,.20));border-radius:6px;}',
    '.tvc-sk-block::after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent 0%,var(--tvc-sk-shine,rgba(255,255,255,.65)) 50%,transparent 100%);animation:tvcSkShimmer 1.35s ease-in-out infinite;}',
    '@keyframes tvcSkShimmer{100%{transform:translateX(100%);}}',
    '@media (prefers-reduced-motion: reduce){.tvc-sk-block::after{animation:none;}}',
    '.tvc-sk-host{display:block;width:100%;}',
    '.tvc-sk-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;}',
    '.tvc-sk-card{border:1px solid var(--tvc-sk-line);border-radius:12px;padding:14px;}',
    '.tvc-sk-list{display:flex;flex-direction:column;gap:10px;}',
    '.tvc-sk-item{display:flex;align-items:center;gap:10px;}',
    '.tvc-sk-table{display:flex;flex-direction:column;gap:8px;}',
    '.tvc-sk-trow{display:flex;gap:10px;align-items:center;}',
    '.tvc-sk-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;}',
    '.tvc-sk-cols{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:12px;}',
    '@media (max-width:820px){.tvc-sk-cols{grid-template-columns:1fr;}}',
    '.tvc-sk-iframe{position:absolute;inset:0;z-index:2;overflow:hidden;padding:14px;background:var(--background,#f9f9f9);}',
    '.tvc-sk-fade{opacity:0;transition:opacity .35s ease;pointer-events:none;}',
    '.tvc-sk-tr{pointer-events:none;}'
  ].join('\n');

  function injectCSS() {
    if (document.getElementById('tvc-skeleton-css')) return;
    var st = document.createElement('style');
    st.id = 'tvc-skeleton-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function blk(w, h, extra) {
    return '<div class="tvc-sk-block" style="width:' + w + ';height:' + h + 'px;' + (extra || '') + '"></div>';
  }
  function pct(n) { return n + '%'; }

  function headerHTML() {
    return '<div class="tvc-sk-head">' +
      '<div style="flex:1;min-width:0">' + blk('38%', 20) + blk('24%', 10, 'margin-top:8px') + '</div>' +
      '<div style="display:flex;gap:8px">' + blk('86px', 30) + blk('86px', 30) + '</div>' +
    '</div>';
  }

  function cardsHTML(n) {
    var out = '';
    for (var i = 0; i < n; i++) {
      out += '<div class="tvc-sk-card">' + blk('42%', 10) + blk('58%', 24, 'margin-top:10px') + blk('76%', 9, 'margin-top:10px') + '</div>';
    }
    return '<div class="tvc-sk-grid">' + out + '</div>';
  }

  function listHTML(n) {
    var out = '';
    for (var i = 0; i < n; i++) {
      out += '<div class="tvc-sk-item">' +
        '<div class="tvc-sk-block" style="width:32px;height:32px;border-radius:50%;flex:0 0 32px"></div>' +
        '<div style="flex:1;min-width:0">' + blk(pct(38 + (i % 3) * 9), 11) + blk(pct(22 + (i % 4) * 7), 9, 'margin-top:6px') + '</div>' +
      '</div>';
    }
    return '<div class="tvc-sk-list">' + out + '</div>';
  }

  function tableHTML(rows, cols) {
    cols = cols || 5;
    var head = '<div class="tvc-sk-trow" style="margin-bottom:2px">';
    for (var c = 0; c < cols; c++) head += blk(c === 0 ? '22%' : pct(10 + (c % 3) * 3), 10);
    head += '</div>';
    var body = '';
    for (var r = 0; r < (rows || 6); r++) {
      body += '<div class="tvc-sk-trow">';
      for (var k = 0; k < cols; k++) body += blk(pct(16 + ((r + k) % 4) * 6), 14);
      body += '</div>';
    }
    return '<div class="tvc-sk-table">' + head + body + '</div>';
  }

  function chartHTML() {
    return '<div class="tvc-sk-card" style="padding:16px">' + blk('30%', 12) +
      '<div style="display:flex;align-items:flex-end;gap:8px;height:140px;margin-top:14px">' +
      [55, 78, 44, 90, 62, 72, 50].map(function (h) {
        return '<div class="tvc-sk-block" style="flex:1;height:' + h + '%"></div>';
      }).join('') +
      '</div></div>';
  }

  function dashboardHTML(rows) {
    return headerHTML() +
      '<div style="margin-top:4px">' + cardsHTML(4) + '</div>' +
      '<div class="tvc-sk-cols" style="margin-top:14px">' +
        '<div class="tvc-sk-card" style="padding:14px">' + blk('30%', 11) + '<div style="margin-top:12px">' + tableHTML(rows || 7, 6) + '</div></div>' +
        '<div class="tvc-sk-card" style="padding:14px">' + blk('40%', 11) + '<div style="margin-top:12px">' + listHTML(5) + '</div></div>' +
      '</div>';
  }

  function render(kind, opts) {
    opts = opts || {};
    kind = kind || 'list';
    if (kind === 'cards') return cardsHTML(opts.cards || 4);
    if (kind === 'table') return tableHTML(opts.rows || 6, opts.cols || 5);
    if (kind === 'chart') return chartHTML();
    if (kind === 'dashboard') return dashboardHTML(opts.rows || 7);
    return listHTML(opts.rows || 5);
  }

  function cleanupGeneric(el, host) {
    var loading = el.querySelector(':scope > .loading');
    if (loading) loading.style.display = '';
    if (host && host.isConnected) {
      host.classList.add('tvc-sk-fade');
      setTimeout(function () { if (host.isConnected) host.remove(); }, 360);
    }
    el.__tvcSk = null;
  }

  function attach(el, kind, opts) {
    opts = opts || {};
    if (!el || el.__tvcSk) return null;
    injectCSS();
    var isBody = el.tagName === 'TBODY';

    if (isBody) {
      if (el.children.length && !opts.force) return null;
      el.classList.add('tvc-sk');
      var table = el.closest('table');
      var cols = opts.cols || (table ? Math.max(4, table.querySelectorAll('thead tr:first-child th').length) : 5);
      var total = opts.rows || 6;
      var trs = [];
      for (var i = 0; i < total; i++) {
        var tr = document.createElement('tr');
        tr.className = 'tvc-sk-tr';
        tr.setAttribute('aria-hidden', 'true');
        var tds = '';
        for (var k = 0; k < cols; k++) {
          tds += '<td style="padding:7px 8px"><div class="tvc-sk-block" style="height:16px;width:' + (60 + ((i + k) % 3) * 15) + '%"></div></td>';
        }
        tr.innerHTML = tds;
        el.appendChild(tr);
        trs.push(tr);
      }
      el.__tvcSk = true;
      var removeRows = function () {
        trs.forEach(function (t) { if (t.isConnected) t.remove(); });
        el.classList.remove('tvc-sk');
        el.__tvcSk = null;
      };
      var moBody = new MutationObserver(function () {
        var real = Array.prototype.some.call(el.children, function (c) {
          return !c.classList.contains('tvc-sk-tr');
        });
        if (real) { moBody.disconnect(); removeRows(); }
      });
      moBody.observe(el, { childList: true });
      setTimeout(function () { if (el.__tvcSk) { moBody.disconnect(); removeRows(); } }, opts.timeout || 15000);
      return true;
    }

    var meaningful = Array.prototype.some.call(el.children, function (c) {
      return !c.classList.contains('loading') && !c.classList.contains('tvc-sk-host');
    });
    if (meaningful && !opts.force) return null;

    var host = document.createElement('div');
    host.className = 'tvc-sk tvc-sk-host';
    host.setAttribute('aria-hidden', 'true');
    host.setAttribute('data-tvc-skeleton', kind);
    host.innerHTML = render(kind, opts);

    var loading = el.querySelector(':scope > .loading');
    if (loading) loading.style.display = 'none';

    el.appendChild(host);
    el.__tvcSk = true;

    var mo = new MutationObserver(function () {
      var real = Array.prototype.some.call(el.children, function (c) {
        return !c.classList.contains('tvc-sk-host') && !c.classList.contains('loading');
      });
      if (real) { mo.disconnect(); cleanupGeneric(el, host); }
    });
    mo.observe(el, { childList: true });
    setTimeout(function () { if (el.__tvcSk) { mo.disconnect(); cleanupGeneric(el, host); } }, opts.timeout || 15000);
    return true;
  }

  function auto() {
    injectCSS();
    var els = document.querySelectorAll('[data-skeleton]');
    Array.prototype.forEach.call(els, function (el) {
      /* jeda kecil agar render sinkron (localStorage) tidak sempat berkedip */
      setTimeout(function () {
        if (!el.isConnected) return;
        attach(el, el.getAttribute('data-skeleton') || 'list', {
          rows: parseInt(el.getAttribute('data-skeleton-rows'), 10) || undefined,
          cols: parseInt(el.getAttribute('data-skeleton-cols'), 10) || undefined,
          cards: parseInt(el.getAttribute('data-skeleton-cards'), 10) || undefined,
          force: el.hasAttribute('data-skeleton-force')
        });
      }, 80);
    });
  }

  window.TvcSkeleton = {
    render: render,
    attach: attach,
    auto: auto,
    dashboardHTML: dashboardHTML,
    inject: injectCSS
  };

  injectCSS();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', auto);
  } else {
    auto();
  }
})();
