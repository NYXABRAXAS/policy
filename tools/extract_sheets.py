"""Extract full structured content (headings, paragraphs, tables) from each source PDF, in page order.
Usage: python -P extract_sheets.py <portal_dir>"""
import fitz, json, re, sys, os, html
from collections import Counter

PORTAL = sys.argv[1]
DOCS = [('POL', 'docs/POL-Credit-Prize-Money-Disbursement-Policy-2027.pdf'),
        ('DOA', 'docs/DOA-Credit-Prize-Money-Matrix-15-12-2026.pdf'),
        ('EXP', 'docs/EXP-Expense-Approval-DOA-Matrix.pdf')]
for f in sorted(os.listdir(os.path.join(PORTAL, 'docs/forms'))):
    DOCS.append((f[:-4], 'docs/forms/' + f))

HEAD_RE = re.compile(r'^(\d+(\.\d+)*\.?\s+\S|\d+\.[A-Z]\s|[A-H]\d{0,2}[\.\s–-]\s*\S|SCHEDULE|PART\b|Annexure|ANNEXURE|Section\b|SECTION\b|EXECUTION|DETAILS|TERMS|DECLARATION|FOR OFFICE|GUARANTOR|SIGNATURE|ACKNOWLEDG|NO CLAIM|Note\b|General Guidelines|Index\b|Security Wise|Surety Matrix|Customer Behaviour|KYC)', re.I)
LIST_RE = re.compile(r'^(\(?([ivx]{1,5}|[a-z]|\d{1,2})[\.\)]\s|[•·▪●○➢✓-]\s)', re.I)

def esc(s): return html.escape(s, quote=False)

def is_bold(s): return bool(s['flags'] & 16) or 'Bold' in s['font'] or 'bold' in s['font']

def line_html(spans):
    out, cur_b, buf = [], None, ''
    for s in spans:
        t = s['text']
        if not t: continue
        b = is_bold(s) and t.strip() != ''
        if cur_b is None: cur_b = b
        if b != cur_b:
            out.append(('<b>%s</b>' % esc(buf)) if cur_b and buf.strip() else esc(buf)); buf = ''; cur_b = b
        buf += t
    if buf: out.append(('<b>%s</b>' % esc(buf)) if cur_b and buf.strip() else esc(buf))
    return ''.join(out)

def table_block(page, tb):
    rows = tb.rows
    EXT = tb.extract()
    ncol = max(len(r.cells) for r in rows)
    def txt(ri, j):
        return (EXT[ri][j] or '').strip() if ri < len(EXT) and j < len(EXT[ri]) else ''
    empty = set(j for j in range(ncol) if all(j >= len(r.cells) or r.cells[j] is None or not txt(ri, j) for ri, r in enumerate(rows)))
    # column boundaries = cell start positions shared by most rows
    from collections import Counter as C
    st = C()
    for r in rows:
        st.update(set(round(r.cells[j][0]) for j in range(len(r.cells)) if r.cells[j] and j not in empty))
    need = max(1, min(2, len(rows)), int(len(rows) * 0.5))
    bounds = sorted(x for x, n in st.items() if n >= need)
    allx = [round(r.cells[j][0]) for r in rows for j in range(len(r.cells)) if r.cells[j]]
    if allx and (not bounds or min(allx) < bounds[0] - 1.5): bounds = [min(allx)] + bounds
    near = lambda x: any(abs(x - b) <= 1.5 for b in bounds)
    ys = [r.bbox[1] for r in rows]
    out = []
    OCC = {}
    for ri, r in enumerate(rows):
        cells = []
        for ci, c in enumerate(r.cells):
            if c is None or ci in empty: continue
            x0, y0, x1, y1 = c
            t = re.sub(r'[ \t]*\n[ \t]*', '\n', txt(ri, ci))
            sp = [x for x in PAGE_SPANS if fitz.Rect(c).contains(fitz.Point((x['bbox'][0] + x['bbox'][2]) / 2, (x['bbox'][1] + x['bbox'][3]) / 2)) and x['text'].strip()]
            bold = bool(sp) and all(is_bold(x) for x in sp)
            if cells and not near(x0) and (x1 - x0 < 20 or not t):  # sliver: merge into previous cell of this row
                pv = cells[-1]
                if t: pv['t'] = (pv['t'] + ('' if pv['_w'] < 14 else ' ') + t).strip()
                pv['_x1'] = max(pv['_x1'], x1); pv['_w'] = pv['_x1'] - pv['_x0']
                pv['_b'] = pv['_b'] and (bold or not t); continue
            cells.append({'t': t, '_x0': x0, '_x1': x1, '_w': x1 - x0, '_y0': y0, '_y1': y1, '_b': bold if t else True})
        res = []
        for c in cells:
            si = max([k for k, b in enumerate(bounds) if b <= c['_x0'] + 1.5] or [0])
            ei = max(si + 1, sum(1 for b in bounds if b < c['_x1'] - 1.5))
            rs = max(1, sum(1 for y in ys if c['_y0'] - 1 <= y < c['_y1'] - 1))
            cell = {'t': c['t'], '_s': si, '_e': ei}
            if ei - si > 1: cell['cs'] = ei - si
            if rs > 1: cell['rs'] = rs
            if c['_b'] and c['t']: cell['h'] = 1
            res.append(cell)
        # fill gaps not covered by row-spans from rows above
        filled, col = [], 0
        busy = OCC.get(ri, {})
        for c in res:
            if c['_s'] in busy and c['_e'] - c['_s'] == 1 and c.get('rs', 1) == 1:
                own = busy[c['_s']]
                if c['t']: own['t'] = (own['t'] + '\n' + c['t']).strip()
                col = max(col, c['_e']); continue
            if filled and c['_s'] < col and 'h' not in ('',):
                pv = filled[-1]
                if '_s' in pv:
                    pv['t'] = (pv['t'] + ' ' + c['t']).strip()
                    if c.get('h') and not pv['t'].replace(c['t'], '').strip(): pv['h'] = 1
                    if c['_e'] > pv['_e']:
                        for k in range(pv['_e'], c['_e']):
                            for rr in range(ri + 1, ri + pv.get('rs', 1)): OCC.setdefault(rr, {})[k] = pv
                        pv['_e'] = c['_e']; col = max(col, c['_e'])
                        if pv['_e'] - pv['_s'] > 1: pv['cs'] = pv['_e'] - pv['_s']
                    continue
            while col < c['_s']:
                if col not in busy: filled.append({'t': ''})
                col += 1
            for k in range(c['_s'], c['_e']):
                for rr in range(ri + 1, ri + c.get('rs', 1)): OCC.setdefault(rr, {})[k] = c
            col = max(col, c['_e']); filled.append(c)
        while col < len(bounds):
            if col not in busy: filled.append({'t': ''})
            col += 1
        for c in filled: c.pop('_s', None); c.pop('_e', None)
        res = filled
        if not res and busy:  # row fully absorbed into row-spanning cells above
            for own in {id(o): o for o in busy.values()}.values():
                own['rs'] = own.get('rs', 1) - 1
                if own['rs'] <= 1: own.pop('rs', None)
        if res: out.append(res)
    return {'k': 't', 'rows': out, 'y': tb.bbox[1]}

def extract(code, path):
    d = fitz.open(os.path.join(PORTAL, path))
    sizes = Counter()
    for p in d:
        for b in p.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                for s in l['spans']:
                    if s['text'].strip(): sizes[round(s['size'])] += len(s['text'])
    body = sizes.most_common(1)[0][0]
    pages = []
    for pn, p in enumerate(d):
        H = p.rect.height
        PA = p.rect.width * p.rect.height
        try: tabs = [t for t in p.find_tables().tables if len(t.rows) >= 1 and fitz.Rect(t.bbox).width * fitz.Rect(t.bbox).height < 0.6 * PA]
        except Exception: tabs = []
        tboxes = [fitz.Rect(t.bbox) for t in tabs]
        global PAGE_SPANS
        PAGE_SPANS = [sp for b in p.get_text('dict')['blocks'] for l in b.get('lines', []) for sp in l['spans']]
        lines = []
        for b in p.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                spans = [s for s in l['spans'] if s['text']]
                txt = ''.join(s['text'] for s in spans).strip()
                if not txt: continue
                r = fitz.Rect(l['bbox'])
                mid = fitz.Point((r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2)
                if any(tb.contains(mid) for tb in tboxes): continue
                size = max(s['size'] for s in spans if s['text'].strip())
                # running header / footer / small form code
                if r.y0 < 46 and re.match(r'^Muthoot Pappachan Chits \(India\) Pvt Ltd$', txt): continue
                if r.y0 > H - 60 and re.match(r'^Page \d+$', txt): continue
                if size < 8 and re.match(r'^[A-Z]{2,4}-?[A-Z]{0,2}-?\d', txt) and r.y0 < 60: continue
                lines.append({'x': r.x0, 'y': r.y0, 'y1': r.y1, 'size': size, 'txt': txt, 'spans': spans,
                              'bold': all(is_bold(s) for s in spans if s['text'].strip())})
        # merge lines on the same row
        lines.sort(key=lambda l: (round(l['y'] / 3), l['x']))
        rows = []
        for l in lines:
            if rows and abs(rows[-1]['y'] - l['y']) < 3.5:
                pr = rows[-1]
                gap = l['x'] - pr['x1']
                sep = ' ' if gap < 25 else '&emsp;&emsp;'
                pr['html'] += sep + line_html(l['spans']); pr['txt'] += ' ' + l['txt']
                pr['x1'] = l['x'] + 1000 if False else max(pr['x1'], l['x'] + len(l['txt']) * l['size'] * 0.45)
                pr['bold'] = pr['bold'] and l['bold']; pr['size'] = max(pr['size'], l['size'])
                pr['y1'] = max(pr['y1'], l['y1'])
            else:
                rows.append({'x': l['x'], 'x1': l['x'] + len(l['txt']) * l['size'] * 0.45, 'y': l['y'], 'y1': l['y1'],
                             'size': l['size'], 'txt': l['txt'], 'html': line_html(l['spans']), 'bold': l['bold']})
        rows.sort(key=lambda r: r['y'])
        # build blocks
        items = [dict(r, k='line') for r in rows] + [table_block(p, t) for t in tabs]
        items.sort(key=lambda b: b['y'])
        blocks, para = [], None
        def flush():
            nonlocal para
            if para: blocks.append({'k': 'p', 'h': para['html'], 'i': para['ind'], 'li': para.get('li', 0)})
            para = None
        base_x = min([r['x'] for r in rows] or [40])
        for it in items:
            if it['k'] == 't':
                flush(); blocks.append({'k': 't', 'rows': it['rows']}); continue
            t, sz = it['txt'], it['size']
            lvl = 0
            if sz >= body + 5: lvl = 1
            elif sz >= body + 2: lvl = 2
            elif sz >= body + 0.9 and it['bold']: lvl = 3
            elif it['bold'] and len(t) < 120 and (HEAD_RE.match(t) or (t.upper() == t and len(t) > 6 and re.search('[A-Z]{3}', t))): lvl = 3
            if lvl:
                flush()
                lb = blocks[-1] if blocks else None
                if lb and lb['k'] == 'h' and lb['l'] == lvl and it['y'] - lb['y1'] < sz * 0.9 and not re.match(r'^(\d+(\.\d+)*\.?|[A-H]\d*\.)\s', t):
                    lb['h'] += ' ' + esc(t); lb['y1'] = it['y1']; continue
                blocks.append({'k': 'h', 'l': lvl, 'h': esc(t), 'pg': pn + 1, 'y1': it['y1']}); continue
            ind = round(max(0, it['x'] - base_x) / 18)
            starts_list = bool(LIST_RE.match(t))
            if para:
                gap = it['y'] - para['y1']
                cont = gap < sz * 0.75 and not starts_list and it['x'] >= para['x'] - 2 and '&emsp;' not in it['html'] and '&emsp;' not in para['html']
                if cont:
                    para['html'] += ' ' + it['html']; para['y1'] = it['y1']; continue
                flush()
            para = {'html': it['html'], 'y1': it['y1'], 'x': it['x'], 'ind': ind, 'li': 1 if starts_list else 0}
        flush()
        pages.append({'n': pn + 1, 'b': blocks})
    return {'pages': pages, 'body': body}

out = {}
for code, path in DOCS:
    out[code] = extract(code, path)
    nb = sum(len(p['b']) for p in out[code]['pages'])
    nh = sum(1 for p in out[code]['pages'] for b in p['b'] if b['k'] == 'h')
    nt = sum(1 for p in out[code]['pages'] for b in p['b'] if b['k'] == 't')
    print(code, 'pages', len(out[code]['pages']), 'blocks', nb, 'headings', nh, 'tables', nt)
for v in out.values():
    for pg in v['pages']:
        for bl in pg['b']: bl.pop('y1', None)
js = '/* Full structured content of each source PDF, page by page, in original order (auto-extracted). */\nwindow.SHEET_CONTENT = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(os.path.join(PORTAL, 'assets/js/sheets.js'), 'w', encoding='utf-8', newline='\n').write(js)
print('bytes', len(js.encode('utf-8')))
