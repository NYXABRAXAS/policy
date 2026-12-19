/* Policy portal — hash-routed static single page app. No external dependencies. */
(function () {
  'use strict';
  var P = window.PORTAL;
  var main = document.getElementById('main'), side = document.getElementById('side');
  var byId = {}; P.docs.forEach(function (d) { byId[d.id] = d; });
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var strip = function (s) { return String(s || '').replace(/<[^>]+>/g, ''); };
  var unesc = function (s) { var t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
  var unwrap = function (t) { return String(t).replace(/([a-z,;(\/–-])\n(?=[a-z(])/g, '$1 '); };
  var policyDocs = function () { return P.docs.filter(function (d) { return d.type !== 'form'; }); };
  var forms = function () { return P.docs.filter(function (d) { return d.type === 'form'; }); };
  var formLink = function (code) {
    var c = code.split(' ')[0].replace('*', '');
    return byId[c] ? '<a href="#/sheet/' + c + '">' + esc(code) + '</a>' : esc(code);
  };
  var linkCodes = function (html) { // turn plain form codes into links, leaving tags and existing links untouched
    return String(html).split(/(<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>)/).map(function (part) {
      if (part.charAt(0) === '<') return part;
      return part.replace(/(^|[^\w-])((?:PMMD|PMFD|PMLI|PMMP|PMPG|PMSP)-0\d|GN-2)(?![\w-])/g, function (m, pre, code) {
        return byId[code] ? pre + '<a href="#/sheet/' + code + '">' + code + '</a>' : m;
      });
    }).join('');
  };

  /* ---------- sheet helpers ---------- */
  var SC = window.SHEET_CONTENT || {}, SHEETS = [];
  P.sources.forEach(function (src) {
    src.ids.forEach(function (id, i) {
      if (!byId[id]) return;
      SHEETS.push({ id: id, src: src, no: src.ids.length > 1 ? src.n + '.' + (i + 1 < 10 ? '0' : '') + (i + 1) : String(src.n) });
    });
  });
  var sheetOf = {}; SHEETS.forEach(function (s, i) { s.idx = i; sheetOf[s.id] = s; });
  function contentHeads(id) { // headings of the original document, in order
    var out = [], k = 0, c = SC[id]; if (!c) return out;
    c.pages.forEach(function (pg) { pg.b.forEach(function (b) { if (b.k === 'h') { var t = unesc(strip(b.h)); if (!/^[☐□]/.test(t)) out.push({ key: 'c' + k, l: b.l, t: t, pg: pg.n }); k++; } }); });
    return out;
  }

  /* ---------- sidebar ---------- */
  function renderSide(route) {
    var cur = route.doc || route.page || 'home';
    var a = function (href, label, on, code, cls) { return '<a href="' + href + '" class="' + (on ? 'on ' : '') + (cls || '') + '">' + (code ? '<span class="code">' + esc(code) + '</span>' : '') + '<span>' + esc(label) + '</span></a>'; };
    var h = a('#/', 'Sheet index (all documents)', cur === 'home');
    P.sources.forEach(function (src) {
      h += '<h4 title="' + esc(src.file) + '">' + src.n + ' · ' + esc(src.label) + '</h4>';
      SHEETS.filter(function (s) { return s.src === src; }).forEach(function (s) {
        var d = byId[s.id];
        h += a('#/sheet/' + s.id, (d.type === 'form' ? d.code + ' – ' : '') + shortTitle(d), cur === s.id, s.no);
        if (cur === s.id) h += sideIndex(s.id, route.tab);
      });
    });
    h += '<h4>Quick reference</h4>' + a('#/process', 'End-to-end process', cur === 'process') + a('#/surety', 'Surety Matrix & FOIR reckoner', cur === 'surety') + a('#/matrix', 'Forms required by security', cur === 'matrix') +
      a('#/discussion', 'Discussion points for Monday', cur === 'discussion') + a('#/glossary', 'Glossary', cur === 'glossary');
    side.innerHTML = h;
  }
  function sideIndex(id, tab) {
    if (tab === 'explained') return toc(byId[id]);
    if (tab !== 'contents') return '';
    var hs = contentHeads(id), h = '<div class="toc">';
    hs.forEach(function (x) { h += '<a class="l' + Math.min(x.l, 3) + '" href="#/sheet/' + id + '@' + x.key + '">' + esc(x.t.length > 70 ? x.t.slice(0, 68) + '…' : x.t) + '</a>'; });
    return h + '</div>';
  }
  function shortTitle(d) { return { POL: 'Credit & Prize Money Disbursement Policy', DOA: 'Credit / Prize Money DOA Matrix', EXP: 'Expense Approval DOA Matrix' }[d.id] || d.title; }
  function toc(d) {
    var h = '<div class="toc">';
    (function walk(list, lvl) { (list || []).forEach(function (s) { h += '<a class="l' + lvl + '" href="#/sheet/' + d.id + '/explained@' + s.id + '">' + (s.num ? esc(s.num) + ' ' : '') + esc(s.h) + '</a>'; if (lvl < 3) walk(s.children, lvl + 1); }); })(d.sections, 1);
    return h + '</div>';
  }

  /* ---------- pages ---------- */
  function home() {
    var nPages = 0; SHEETS.forEach(function (s) { nPages += (SC[s.id] ? SC[s.id].pages.length : 0); });
    var h = '<section class="hero"><h1>Prize Money Policy Pack – Sheet Index</h1>' +
      '<p>Every document in the policy pack is listed below as a numbered <b>sheet</b>, in the same order as the source folder. Open a sheet to see its <b>complete contents</b> exactly in the original sequence — headings, sub-headings, clauses and tables — together with what the sheet is used for, where and when it is used, and who uses it.</p>' +
      '<div class="stats"><div><b>4</b><span>Source files</span></div><div><b>' + SHEETS.length + '</b><span>Sheets</span></div><div><b>' + nPages + '</b><span>Pages reproduced</span></div><div><b>01 Jan 2027</b><span>Policy effective date</span></div></div></section>';
    h += '<div class="warnbox"><b>Status:</b> The Policy is a circular effective 01/01/2027. Both DOA matrices describe themselves as <b>proposals not effective until formally approved</b>. Plain-language explanations are aids for discussion — the original document prevails.</div>';
    P.sources.forEach(function (src) {
      var list = SHEETS.filter(function (s) { return s.src === src; });
      h += '<div class="srcbox"><div class="srchead"><span class="srcno">' + src.n + '</span><div><b>' + esc(src.label) + '</b><small>' + esc(src.kind) + ' · ' + esc(src.file) + ' · ' + list.length + ' sheet' + (list.length > 1 ? 's' : '') + '</small></div></div>' +
        '<div class="tbl" style="margin:0"><table class="idx"><thead><tr><th style="width:58px">Sheet</th><th style="width:88px">Code</th><th style="width:26%">Sheet name</th><th style="width:54px">Pages</th><th>Purpose – what it is used for</th><th style="width:24%">Where / when used</th></tr></thead><tbody>';
      list.forEach(function (s) {
        var d = byId[s.id], u = P.sheetUse[s.id] || {}, pg = SC[s.id] ? SC[s.id].pages.length : d.pages;
        h += '<tr onclick="location.hash=\'#/sheet/' + s.id + '\'"><td><b>' + s.no + '</b></td><td><span class="chip">' + esc(d.code) + '</span></td><td><a href="#/sheet/' + s.id + '"><b>' + esc(d.title) + '</b></a>' +
          (d.proposal ? ' <span class="badge prop">Proposal</span>' : '') + (u.defect ? ' <span class="badge miss">Source defect</span>' : '') + '</td><td>' + pg + '</td><td>' + esc(u.why || u.what || '') + '</td><td>' + esc(u.where || '') + (u.when ? '<br><small class="muted">' + esc(u.when) + '</small>' : '') + '</td></tr>';
      });
      h += '</tbody></table></div></div>';
    });
    h += '<h2 style="margin-top:24px">Quick reference</h2><div class="grid g4">' +
      tile('#/process', 'Flow', 'End-to-end process', 'From auction to disbursement, with the sheet used at each step.') +
      tile('#/surety', 'Matrix', 'Surety Matrix & FOIR', 'Look up guarantors and properties needed by category, FOIR band and FL.') +
      tile('#/matrix', 'Forms', 'Forms by security', 'Which sheets are required for gold, FD, LI, mortgage, surety…') +
      tile('#/discussion', 'Monday', 'Discussion points', 'Gaps, inconsistencies and open questions found while reading the pack.') + '</div>';
    return h;
  }
  function tile(href, code, t, p) { return '<a class="tile" href="' + href + '"><span class="code">' + code + '</span><h3>' + t + '</h3><p>' + p + '</p></a>'; }

  function process() {
    var h = '<div class="crumb"><a href="#/">Home</a> › Process</div><h1>Prize Money Disbursement – end-to-end process</h1><p>How the documents fit together for one case. Click a reference to read the rule.</p><div class="steps">';
    P.process.forEach(function (s) { h += '<div class="step"><b>' + esc(s.h) + '</b><p>' + linkCodes(esc(s.d)) + '</p><small>' + linkCodes(esc(s.ref)) + '</small></div>'; });
    h += '</div><div class="card" style="margin-top:18px"><h3>The three approval gates (Policy §4.4)</h3><div class="flow"><span>1 · Repayment capacity assessed</span><i>+</i><span>2 · Adequate security coverage verified</span><i>+</i><span>3 · Legally enforceable documentation</span><i>→</i><span><b>Approve per DOA</b></span></div>' +
      '<p class="note">Straight-through cases go directly to the DOA §1 approver. Cases with a deviation first need deviation approval at the DOA §2 level (Policy §5.3).</p></div>';
    return h;
  }

  function secHTML(d, s, lvl) {
    var H = lvl === 1 ? 'h2' : 'h3', h = '<div class="sec" id="s-' + s.id + '"><' + H + '>' + (s.num ? '<span class="num">' + esc(s.num) + '</span>' : '') + '<span>' + esc(s.h) + '</span>' + (s.page ? '<span class="pg">PDF p.' + s.page + '</span>' : '') + '</' + H + '>';
    if (s.says) h += '<div class="says">' + (s.means || s.points ? '<div class="lbl">What the document says</div>' : '') + linkCodes(s.says) + '</div>';
    if (s.points) h += (s.says ? '' : '<div class="lbl" style="color:var(--muted)">What the document requires</div>') + '<ul class="pts">' + s.points.map(function (p) { return '<li>' + linkCodes(p) + '</li>'; }).join('') + '</ul>';
    if (s.groups) h += '<div class="groups">' + s.groups.map(function (g) { return '<div><h4>' + esc(g[0]) + '</h4><ul class="pts">' + g[1].map(function (p) { return '<li>' + linkCodes(p) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>';
    if (s.table) h += tableHTML(s.table);
    if (s.flow) h += '<div class="flow">' + s.flow.map(function (f) { return '<span>' + esc(f) + '</span>'; }).join('<i>→</i>') + '</div>';
    if (s.roles) h += tableHTML({ head: ['Who', 'Responsibility'], rows: s.roles });
    if (s.matrix) h += '<div class="note" style="background:#fff;border:1px solid var(--line)">Full matrix and an interactive look-up: <a href="#/surety">Surety Matrix & FOIR reckoner →</a></div>' + suretyTables(true);
    if (s.notes) h += '<div class="lbl" style="color:var(--muted)">Surety Matrix notes</div>' + tableHTML({ head: ['Note', 'Rule'], rows: s.notes });
    if (s.means) h += '<div class="means"><div class="lbl">In plain language</div>' + linkCodes(s.means) + '</div>';
    if (s.example) h += '<div class="ex"><div class="lbl">Worked example (illustrative figures)</div>' + s.example + '</div>';
    if (s.form) h += '<div class="note">Forms used: ' + s.form.split(', ').map(formLink).join(', ') + '</div>';
    if (s.link) h += '<div class="note"><a href="#/sheet/' + s.link + '">Open the ' + s.link + ' explanation →</a></div>';
    if (s.note) h += '<div class="note">' + linkCodes(esc(s.note)) + '</div>';
    if (s.discuss) h += '<div class="disc"><b>For discussion:</b> ' + esc(s.discuss) + '</div>';
    (s.children || []).forEach(function (c) { h += secHTML(d, c, lvl + 1); });
    return h + '</div>';
  }
  function tableHTML(t) {
    return '<div class="tbl"><table><thead><tr>' + t.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      t.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + linkCodes(String(c)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }

  function cellHTML(c, tag) {
    return '<' + tag + (c.cs ? ' colspan="' + c.cs + '"' : '') + (c.rs ? ' rowspan="' + c.rs + '"' : '') + '>' + linkCodes(esc(unwrap(c.t)).replace(/\n/g, '<br>')) + '</' + tag + '>';
  }
  function contentsHTML(id) {
    var c = SC[id]; if (!c) return '<p class="note">Contents not available.</p>';
    var h = '<div class="doc">', k = 0;
    c.pages.forEach(function (pg) {
      h += '<div class="pgmark" id="pg-' + pg.n + '"><span>Page ' + pg.n + ' of ' + c.pages.length + '</span></div>';
      pg.b.forEach(function (b) {
        if (b.k === 'h') { var L = Math.min(b.l, 3) + 1; h += '<h' + L + ' class="ch ch' + L + '" id="s-c' + k + '">' + b.h + '</h' + L + '>'; k++; }
        else if (b.k === 'p') h += '<p class="cp' + (b.li ? ' li' : '') + '" style="margin-left:' + Math.min(b.i, 6) * 18 + 'px">' + linkCodes(b.h) + '</p>';
        else if (b.k === 't') {
          h += '<div class="tbl"><table class="ct">' + b.rows.map(function (r, ri) {
            var head = ri === 0 && r.every(function (x) { return x.h || !x.t; });
            return '<tr>' + r.map(function (x) { return cellHTML(x, head || x.h ? 'th' : 'td'); }).join('') + '</tr>';
          }).join('') + '</table></div>';
        }
      });
    });
    return h + '</div>';
  }
  function aboutHTML(id) {
    var u = P.sheetUse[id] || {}, d = byId[id];
    var row = function (k, v) { return v ? '<div><small>' + k + '</small><div>' + linkCodes(esc(v)) + '</div></div>' : ''; };
    var h = '<div class="card about"><div class="lbl" style="margin-top:0;color:var(--brand)">About this sheet – what it is, why, where and when it is used</div><div class="use">' +
      row('What it is', u.what) + row('Why it is used (purpose)', u.why) + row('Where in the process', u.where) + row('When it is used', u.when) + row('Who prepares / signs / approves', u.who) + row('What it produces', u.output) + '</div>';
    if (u.related && u.related.length) h += '<div class="note">Related sheets: ' + u.related.map(function (r) { var s = sheetOf[r]; return s ? '<a href="#/sheet/' + r + '">' + s.no + ' ' + r + '</a>' : r; }).join(' · ') + '</div>';
    if (u.defect) h += '<div class="disc"><b>Source defect:</b> ' + esc(u.defect) + '</div>';
    return h + '</div>';
  }
  function indexHTML(id) {
    var hs = contentHeads(id); if (!hs.length) return '';
    var h = '<div class="card"><div class="lbl" style="margin-top:0;color:var(--brand)">Sheet index – headings in original order (' + hs.length + ')</div><ol class="hidx">';
    hs.forEach(function (x) { h += '<li class="l' + Math.min(x.l, 3) + '"><a href="#/sheet/' + id + '@' + x.key + '">' + esc(x.t) + '</a> <span class="pg">p.' + x.pg + '</span></li>'; });
    return h + '</ol></div>';
  }
  function docPage(d, tab, q) {
    var s = sheetOf[d.id], prev = SHEETS[s.idx - 1], next = SHEETS[s.idx + 1];
    var h = '<div class="crumb"><a href="#/">Sheet index</a> › ' + s.src.n + ' · ' + esc(s.src.label) + ' › Sheet ' + s.no + '</div>';
    h += '<div class="sheethead"><span class="sheetno">Sheet ' + s.no + '</span><h1>' + (d.type === 'form' ? '<span class="num" style="font-size:.95rem;vertical-align:middle">' + d.code + '</span> ' : '') + esc(d.title) + '</h1></div><div class="meta">';
    if (d.status) h += '<span class="badge ' + (d.proposal ? 'prop' : 'eff') + '">' + esc(d.status) + '</span>';
    if (d.missing) h += '<span class="badge miss">Source defect</span>';
    h += '<span><b>Source file:</b> ' + esc(s.src.file) + '</span>';
    if (d.ref) h += '<span><b>Ref:</b> ' + esc(d.ref) + '</span>';
    h += '<span><b>Pages:</b> ' + (SC[d.id] ? SC[d.id].pages.length : d.pages) + '</span></div>';
    h += '<div class="pn">' + (prev ? '<a href="#/sheet/' + prev.id + '">‹ ' + prev.no + ' ' + esc(byId[prev.id].code) + '</a>' : '<span></span>') + (next ? '<a href="#/sheet/' + next.id + '">' + next.no + ' ' + esc(byId[next.id].code) + ' ›</a>' : '') + '</div>';
    h += '<div class="tabs">' + ['contents', 'explained', 'pdf'].map(function (t) {
      return '<a class="' + (tab === t ? 'on' : '') + '" href="#/sheet/' + d.id + (t === 'contents' ? '' : '/' + t) + '">' + { contents: 'Complete contents (original sequence)', explained: 'Explanation & key rules', pdf: 'Original PDF' }[t] + '</a>';
    }).join('') + '</div>';
    if (tab === 'pdf') return h + '<div class="row" style="margin-bottom:10px"><a class="btn" href="' + d.pdf + '" target="_blank" rel="noopener">Open PDF in new tab</a><a class="btn ghost" href="' + d.pdf + '" download>Download</a></div><iframe class="pdf" src="' + d.pdf + '" title="' + esc(d.title) + '"></iframe>';
    if (tab === 'contents') {
      h += aboutHTML(d.id) + indexHTML(d.id);
      h += '<div class="card"><div class="row" style="justify-content:space-between"><div class="lbl" style="margin:0;color:var(--brand)">Complete contents – reproduced from the original, page by page</div><a class="btn ghost" href="#/sheet/' + d.id + '/explained">Plain-language explanation →</a></div>' +
        '<p class="note">Text and tables are taken directly from the PDF in the same order. Blank form fields and signature lines appear as dotted / underscored text. If anything looks different, check the Original PDF tab.</p>' + contentsHTML(d.id) + '</div>';
      h += '<div class="pn" style="margin-top:14px">' + (prev ? '<a href="#/sheet/' + prev.id + '">‹ Previous: ' + prev.no + ' ' + esc(byId[prev.id].title) + '</a>' : '<span></span>') + (next ? '<a href="#/sheet/' + next.id + '">Next: ' + next.no + ' ' + esc(byId[next.id].title) + ' ›</a>' : '') + '</div>';
      return h;
    }
    if (d.proposal) h += '<div class="warnbox">This document states that its limits and powers are <b>proposals and not effective until formally approved</b>.</div>';
    h += aboutHTML(d.id);
    h += '<div class="card summary"><div class="lbl" style="margin-top:0;color:var(--brand)">Summary</div>' + linkCodes(d.summary) + '</div>';
    if (d.keyNumbers) h += '<div class="card"><div class="lbl" style="margin-top:0;color:var(--brand)">Key rules at a glance</div><div class="kv">' + d.keyNumbers.map(function (k) { return '<div><small>' + esc(k[0]) + '</small><b>' + esc(k[1]) + '</b></div>'; }).join('') + '</div></div>';
    if (d.securities) h += '<div class="note" style="margin:-6px 0 14px">Applies to security: ' + d.securities.map(function (x) { return '<span class="badge">' + esc(x) + '</span>'; }).join('') + '</div>';
    d.sections.forEach(function (x) { h += secHTML(d, x, 1); });
    if (d.discuss) h += '<div class="disc"><b>For discussion:</b> ' + esc(d.discuss) + '</div>';
    if (d.discussion) h += '<div class="card" style="margin-top:16px"><h3>Discussion points from this document</h3><ul class="pts">' + d.discussion.map(function (x) { return '<li>' + linkCodes(esc(x)) + '</li>'; }).join('') + '</ul></div>';
    return h;
  }
  function matrixPage() {
    var h = '<div class="crumb"><a href="#/">Home</a> › Forms by security</div><h1>Security-wise list of forms</h1><p>From Policy §4.3 (pages 5–6). Every case needs GN-2 KYC. Income documents apply only to Mortgage and Personal Surety.</p>';
    h += '<div class="card"><b>7 general forms (secured securities):</b> ' + P.generalForms7.map(formLink).join(' · ') + '<br><b>9 general forms (Mortgage, Personal Surety):</b> ' + P.generalForms9.map(formLink).join(' · ') + '<div class="note">*PMMD-06 only in case any additional income is to be disclosed.</div></div>';
    h += tableHTML({ head: ['Sl.', 'Security', 'Category', 'KYC', 'Income docs', 'General forms', 'Security-specific forms'], rows: P.securityForms.map(function (r) {
      return [r.sl, r.sec, r.cat, r.kyc, r.income, r.general + ' forms', r.specific.length ? r.specific.join('<br>') : '—'];
    }) });
    h += '<div class="card" style="margin-top:16px"><h3>Forms referenced but not usable from the ZIP</h3><ul class="pts">' + P.missingForms.map(function (m) { return '<li><b>' + m.code + '</b> ' + esc(m.title) + ' — ' + esc(m.note) + '</li>'; }).join('') + '</ul></div>';
    h += '<h2 style="margin-top:22px">Form × security grid</h2>';
    var secs = P.securityForms.map(function (r) { return r.sec; });
    var rows = forms().map(function (f) {
      return ['<a href="#/sheet/' + f.id + '">' + f.code + '</a> ' + esc(f.title)].concat(P.securityForms.map(function (r) {
        var gen = (r.general === 7 ? P.generalForms7 : P.generalForms9).map(function (x) { return x.replace('*', ''); });
        var spec = r.specific.join(' ');
        if (f.code === 'GN-2') return '●';
        if (spec.indexOf(f.code) >= 0) return '<b style="color:var(--brand)">●</b>';
        if (gen.indexOf(f.code) >= 0) return (f.code === 'PMMD-06' ? '○' : '●');
        return '';
      }));
    });
    h += '<div class="tbl"><table class="sm"><thead><tr><th>Form</th>' + secs.map(function (s) { return '<th class="c">' + esc(s) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i ? ' class="c"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="note">● required · <b style="color:var(--brand)">●</b> security-specific · ○ if applicable. Where securities are mixed, PMMD-03 replaces PMPG-01.</p>';
    return h;
  }

  function cellTxt(v) { return v == null ? '<span>NM</span>' : String(v); }
  function suretyTables(compact) {
    var M = P.suretyMatrix, h = '';
    M.cats.forEach(function (c) {
      h += '<div class="tbl"><table class="sm"><thead><tr><th colspan="13" style="background:#fbecec">' + esc(c.label) + '</th></tr><tr><th>FOIR band →</th>' +
        M.bands.map(function (b) { return '<th class="c" colspan="4">' + b[0] + ': ' + b[1].replace('FOIR ', '') + '</th>'; }).join('') + '</tr><tr><th>FL slab →</th>' +
        M.bands.map(function () { return M.slabs.map(function (s) { return '<th class="c">' + s + '</th>'; }).join(''); }).join('') + '</tr></thead><tbody>';
      var rowsDef = [['Min. guarantors', 0], ['Min. properties (incl. SB)', 1], ['Min. guarantors in FOIR band A/B', 2]];
      if (c.n === 3) rowsDef.splice(2, 0, ['Property relaxation per Govt. surety', 3]);
      rowsDef.forEach(function (rd) {
        h += '<tr><td>' + rd[0] + '</td>' + M.bands.map(function (b) { return c[b[0]].map(function (cell) { var v = cell[rd[1]]; return '<td class="c' + (v == null ? ' nm' : '') + '">' + (v == null ? 'NM' : esc(v)) + '</td>'; }).join(''); }).join('') + '</tr>';
      });
      h += '</tbody></table></div>';
    });
    return h;
  }
  function suretyPage() {
    var h = '<div class="crumb"><a href="#/">Home</a> › Surety Matrix</div><h1>Surety Matrix (Surety Ready Reckoner) & FOIR</h1><p>Source: Policy §8.1, page 13 (verified against the PDF). NM = Not Mandatory.</p>';
    h += '<div class="card"><h3>Look-up</h3><p class="note" style="margin-top:0">Reads the matrix only — it does not approve a case. Additional sureties from negative scoring are over and above this. If subscriber FOIR &gt; 250%, Personal Surety is not allowed.</p>' +
      '<div class="calc"><div><label>Monthly verified income (₹)</label><input id="inc" type="number" min="0" placeholder="50000"></div><div><label>Existing EMI + chit obligations (₹/month)</label><input id="obl" type="number" min="0" placeholder="10000"></div>' +
      '<div><label>Proposed chit instalment (₹/month)</label><input id="ins" type="number" min="0" placeholder="20000"></div><div><label>Future Liability (₹)</label><input id="fl" type="number" min="0" placeholder="700000"></div>' +
      '<div style="grid-column:span 2"><label>Surety category</label><select id="cat">' + P.suretyMatrix.cats.map(function (c) { return '<option value="' + c.n + '">' + esc(c.label) + '</option>'; }).join('') + '</select></div></div><div class="result" id="res">Enter the figures to see the requirement.</div></div>';
    h += '<h2>Full matrix</h2>' + suretyTables();
    h += '<div class="card" style="margin-top:14px"><a href="#/sheet/POL/explained@pol-5-4-8">Read all 14 Surety Matrix notes in the Policy explanation →</a></div>';
    return h;
  }
  function bindSurety() {
    var ids = ['inc', 'obl', 'ins', 'fl', 'cat'], el = {}; ids.forEach(function (i) { el[i] = document.getElementById(i); });
    function run() {
      var inc = +el.inc.value, obl = +el.obl.value || 0, ins = +el.ins.value || 0, fl = +el.fl.value, out = document.getElementById('res');
      if (!inc || !fl) { out.innerHTML = 'Enter monthly income and Future Liability.'; return; }
      var foir = (obl + ins) / inc * 100, band = foir <= 60 ? 'A' : foir <= 90 ? 'B' : 'C';
      var slab = fl <= 500000 ? 0 : fl <= 1000000 ? 1 : fl <= 2500000 ? 2 : 3;
      var c = P.suretyMatrix.cats.filter(function (x) { return x.n === +el.cat.value; })[0], cell = c[band][slab];
      var h = 'FOIR = (' + obl.toLocaleString('en-IN') + ' + ' + ins.toLocaleString('en-IN') + ') ÷ ' + inc.toLocaleString('en-IN') + ' × 100 = <b>' + foir.toFixed(1) + '% → Band ' + band + '</b> · FL slab <b>' + P.suretyMatrix.slabs[slab] + '</b><br>';
      if (foir > 250) h += '<b style="color:#a11">FOIR above 250% — Personal Surety option not permitted (Note i).</b>';
      else h += 'Minimum guarantors: <b>' + cell[0] + '</b> · Minimum properties: <b>' + (cell[1] == null ? 'NM' : cell[1]) + '</b> · Min. guarantors in band A/B: <b>' + (cell[2] == null ? 'NM' : cell[2]) + '</b>' + (cell[3] ? ' · Property relaxation per Govt. surety: <b>' + esc(cell[3]) + '</b>' : '') +
        '<br><small>Each counted property must be worth ≥ 150% of FL (₹' + Math.round(fl * 1.5).toLocaleString('en-IN') + '), unencumbered. Each surety\'s total guaranteed FL ≤ 3 × verified annual income.</small>';
      out.innerHTML = h;
    }
    ids.forEach(function (i) { el[i].addEventListener('input', run); });
  }

  function discussionPage() {
    var h = '<div class="crumb"><a href="#/">Home</a> › Discussion points</div><h1>Discussion points for the stakeholder meeting</h1><p>Inconsistencies, gaps and open questions noticed while reading the pack. These are observations to resolve, not decisions.</p>';
    h += '<div class="card"><h3>Pack-level observations</h3><ul class="pts"><li>Both DOA matrices are marked as proposals — approval route and effective date to be confirmed.</li>' +
      P.missingForms.map(function (m) { return '<li>' + m.code + ' ' + esc(m.title) + ': ' + esc(m.note) + '</li>'; }).join('') +
      '<li>Policy forms table calls PMMD-02 "Surety Note"; the form itself is titled "Scrutiny Note".</li></ul></div>';
    P.docs.forEach(function (d) {
      var items = [];
      (function w(l) { (l || []).forEach(function (s) { if (s.discuss) items.push('<a href="#/sheet/' + d.id + '/explained@' + s.id + '">' + esc((s.num ? s.num + ' ' : '') + s.h) + '</a> — ' + esc(s.discuss)); w(s.children); }); })(d.sections);
      if (d.discuss) items.push(esc(d.discuss));
      (d.discussion || []).forEach(function (x) { items.push(esc(x)); });
      if (items.length) h += '<div class="card"><h3><span class="chip">' + d.code + '</span>' + esc(d.type === 'form' ? d.title : shortTitle(d)) + '</h3><ul class="pts">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>';
    });
    return h;
  }

  function glossaryPage() {
    return '<div class="crumb"><a href="#/">Home</a> › Glossary</div><h1>Glossary</h1>' + tableHTML({ head: ['Term', 'Meaning (as used in this pack)'], rows: P.glossary.map(function (g) { return [esc(g[0]), esc(g[1])]; }) });
  }

  /* ---------- search ---------- */
  function searchPage(q) {
    var h = '<div class="crumb"><a href="#/">Sheet index</a> › Search</div><h1>Search: “' + esc(q) + '”</h1>';
    if (q.length < 2) return h + '<p>Type at least 2 characters.</p>';
    var ql = q.toLowerCase(), hits = [], textHits = [];
    var mk = function (s) { return esc(s).replace(new RegExp('(' + esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); };
    SHEETS.forEach(function (sh) {
      var c = SC[sh.id], d = byId[sh.id]; if (!c) return;
      var n = 0, first = null, lastHead = null, k = 0;
      c.pages.forEach(function (pg) { pg.b.forEach(function (b) {
        var t = (b.k === 't' ? b.rows.map(function (r) { return r.map(function (x) { return x.t; }).join(' '); }).join(' ') : unesc(strip(b.h))).replace(/\s+/g, ' ');
        if (b.k === 'h') { lastHead = { key: 'c' + k, t: t }; k++; }
        var i = t.toLowerCase().indexOf(ql);
        if (i >= 0) { n += t.toLowerCase().split(ql).length - 1; if (!first) first = { pg: pg.n, head: lastHead, snip: t.slice(Math.max(0, i - 80), i + 120).replace(/\s+/g, ' ') }; }
      }); });
      if (n) textHits.push({ s: sh, d: d, n: n, f: first });
    });
    P.docs.forEach(function (d) {
      (function w(l) { (l || []).forEach(function (s) {
        var blob = strip([s.num, s.h, s.says, s.means, s.example, s.note, s.discuss].concat(s.points || []).concat((s.groups || []).map(function (g) { return g[1].join(' '); })).concat(s.table ? s.table.rows.map(function (r) { return r.join(' '); }) : []).concat((s.notes || []).map(function (n) { return n[1]; })).join(' '));
        var i = blob.toLowerCase().indexOf(ql);
        if (i >= 0) hits.push({ d: d, s: s, snip: blob.slice(Math.max(0, i - 80), i + 140) });
        w(s.children);
      }); })(d.sections);
    });
    h += '<h2>In the sheets – original contents (' + textHits.length + ' sheets)</h2>' + (textHits.length ? textHits.map(function (x) {
      return '<div class="hit"><span class="chip">Sheet ' + x.s.no + '</span><a href="#/sheet/' + x.d.id + '?q=' + encodeURIComponent(q) + '">' + esc(x.d.code + ' – ' + x.d.title) + '</a> <span class="badge">' + x.n + ' match' + (x.n > 1 ? 'es' : '') + '</span>' +
        '<p>' + (x.f.head ? 'Under “' + esc(x.f.head.t) + '”, ' : '') + 'page ' + x.f.pg + ': …' + mk(x.f.snip) + '…</p></div>';
    }).join('') : '<p class="note">No matches.</p>');
    h += '<h2 style="margin-top:20px">In the explanations (' + hits.length + ')</h2>' + (hits.length ? hits.map(function (x) { return '<div class="hit"><span class="chip">' + x.d.code + '</span><a href="#/sheet/' + x.d.id + '/explained@' + x.s.id + '">' + esc((x.s.num ? x.s.num + ' ' : '') + x.s.h) + '</a><p>…' + mk(x.snip) + '…</p></div>'; }).join('') : '<p class="note">No matches.</p>');
    return h;
  }
  function highlight(q) {
    if (!q) return null;
    var re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), first = null, root = main.querySelector('.doc');
    if (!root) return null;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) if (re.test(walker.currentNode.nodeValue)) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var span = document.createElement('span');
      span.innerHTML = esc(n.nodeValue).replace(new RegExp('(' + esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>');
      n.parentNode.replaceChild(span, n); if (!first) first = span.querySelector('mark');
    });
    return first;
  }
  /* ---------- router ---------- */
  function parse() {
    var raw = decodeURIComponent(location.hash.replace(/^#\/?/, '')), q = '';
    var qi = raw.indexOf('?q='); if (qi >= 0) { q = raw.slice(qi + 3); raw = raw.slice(0, qi); }
    var at = raw.split('@'), parts = at[0].split('/').filter(Boolean);
    var r = { page: parts[0] || 'home', anchor: at[1], q: q };
    if (r.page === 'doc' || r.page === 'sheet') { r.doc = parts[1]; r.tab = parts[2] === 'text' ? 'contents' : (parts[2] || 'contents'); r.page = null; }
    if (r.page === 'search') r.q = parts.slice(1).join('/');
    return r;
  }
  function render() {
    var r = parse(), html;
    if (r.doc) { var d = byId[r.doc]; html = d ? docPage(d, r.tab, r.q) : '<h1>Sheet not found</h1>'; document.title = (d ? 'Sheet ' + sheetOf[d.id].no + ' · ' + d.code + ' · ' : '') + 'Policy Portal'; }
    else {
      html = ({ home: home, process: process, matrix: matrixPage, surety: suretyPage, discussion: discussionPage, glossary: glossaryPage, search: function () { return searchPage(r.q || ''); } }[r.page] || home)();
      document.title = 'MPCIPL Prize Money Policy Portal – Sheet Index';
    }
    main.innerHTML = html; renderSide(r); side.classList.remove('open');
    if (r.page === 'surety') bindSurety();
    var m = r.doc && r.tab === 'contents' ? highlight(r.q) : null;
    if (r.anchor) { var el = document.getElementById('s-' + r.anchor); if (el) { window.scrollTo(0, el.getBoundingClientRect().top + window.pageYOffset - 70); return; } }
    if (m) { m.scrollIntoView({ block: 'center' }); return; }
    window.scrollTo(0, 0);
    var a = side.querySelector('a.on'); if (a && a.scrollIntoView) a.scrollIntoView({ block: 'nearest' });
  }
  var qbox = document.getElementById('q'), timer;
  qbox.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { var v = qbox.value.trim(); if (v.length >= 2) location.hash = '#/search/' + encodeURIComponent(v); }, 350); });
  qbox.addEventListener('keydown', function (e) { if (e.key === 'Enter' && qbox.value.trim()) location.hash = '#/search/' + encodeURIComponent(qbox.value.trim()); });
  document.getElementById('menuBtn').addEventListener('click', function () { side.classList.toggle('open'); });
  window.addEventListener('hashchange', render);
  render();
})();
