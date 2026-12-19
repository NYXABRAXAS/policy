# Prize Money Policy Portal (static)

Read-only HTML portal explaining the Muthoot Pappachan Chits revised Prize Money policy pack (w.e.f. 01 Jan 2027):

- Credit & Prize Money Disbursement Policy (circular)
- Credit / Prize Money Delegation & Deviation of Authority (DOA) Matrix (proposal)
- Expense Approval & DOA Matrix (proposal)
- 20 forms from `PDF- PrizeMoney Revamped w.e.f 01 Jan 2027.zip`

The home page is a **Sheet Index**: every document is a numbered sheet in source-folder order (1 Policy, 2 Credit DOA, 3.01–3.20 forms from the ZIP, 4 Expense DOA). Each sheet has three views: **Complete contents** (every heading, clause and table reproduced page by page in the original sequence, with an "About this sheet" card — what it is, why, where and when it is used, who uses it — and a clickable heading index), **Explanation & key rules** and **Original PDF**. Extra pages: end-to-end process, Surety Matrix look-up, forms-by-security grid, discussion points, glossary, full-text search.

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
- `assets/js/sheets.js` – full structured content extracted from the PDFs (headings, paragraphs, tables)
- `assets/js/content-sheets.js` – sheet register and "About this sheet" (purpose / where / when / who)
- `docs/` – original PDFs

The source PDFs are marked "strictly for internal circulation". Explanations are summaries; the PDFs prevail.
