# Prize Money Policy Portal (static)

Read-only HTML portal explaining the Muthoot Pappachan Chits revised Prize Money policy pack (w.e.f. 01 Jan 2027):

- Credit & Prize Money Disbursement Policy (circular)
- Credit / Prize Money Delegation & Deviation of Authority (DOA) Matrix (proposal)
- Expense Approval & DOA Matrix (proposal)
- 20 forms from `PDF- PrizeMoney Revamped w.e.f 01 Jan 2027.zip`

Each document has three views: **Explained** (section-wise plain-language explanation, rules, worked examples, discussion points), **Original text** (extracted text, searchable) and **Original PDF**. Extra pages: end-to-end process, Surety Matrix look-up, forms-by-security grid, discussion points, glossary, full-text search.

No build step, no login, no external libraries.

## Run locally
```
python -m http.server 8098
```
Open http://localhost:8098

## Deploy on Render
New → Static Site → this repo; Build command: *(empty)*; Publish directory: `.` (or use `render.yaml` as a Blueprint).

## Structure
- `index.html` – single page, hash routing
- `assets/js/content-*.js` – explanations (edit here to change wording)
- `assets/js/texts.js` – text extracted from the PDFs
- `docs/` – original PDFs

The source PDFs are marked "strictly for internal circulation". Explanations are summaries; the PDFs prevail.
