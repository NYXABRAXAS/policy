/* Section-by-section explanations for the Credit & Prize Money Disbursement Policy (POL).
   "says" = what the document states (summarised / quoted); "means" = plain-language explanation for stakeholders. */
window.PORTAL = window.PORTAL || { docs: [] };
PORTAL.docs.push({
  id: 'POL', code: 'POL', type: 'policy', group: 'Policy',
  title: 'Credit & Prize Money Disbursement Policy',
  effective: '01/01/2027', ref: 'Operations/01/01/2027 · All Branches', pages: 18,
  pdf: 'docs/POL-Credit-Prize-Money-Disbursement-Policy-2027.pdf',
  status: 'Circular – w.e.f. 01/01/2027',
  audience: ['Branch / Business team', 'Credit team', 'Legal', 'Operations & Disbursement', 'Audit'],
  summary: 'The master rulebook for converting a Prized-Unpaid subscriber into a Prized-Paid subscriber. It states that prize money is released only after three things are done: (1) repayment capacity is assessed, (2) security covering the Future Liability (FL) is obtained and verified, and (3) legally enforceable documentation is executed. It then sets out how each security is valued and checked, the Surety Matrix, negative scoring, safe custody and the KYC & income documents (GN-2).',
  keyNumbers: [
    ['FOIR Band A / B / C', '≤ 60% · > 60% to 90% · > 90%'],
    ['Personal Surety not allowed when', 'Subscriber FOIR > 250%'],
    ['Gold', '22 carat & above, 100% of assessed value'],
    ['Chit passbook', 'Paid amount (excl. dividend) − 5.9% of chit value'],
    ['Shares', 'Qty × 6-month avg price × 50% (NIFTY 100)'],
    ['Mortgage', 'FSV ≥ 150% of FL (200% if outside approved categories)'],
    ['Surety property', 'Each counted property ≥ 150% of FL, unencumbered'],
    ['Surety income limit', 'Total guaranteed FL ≤ 3 × verified annual income'],
    ['Govt surety retirement', '≥ 4 years after chit termination'],
    ['Record retention', '8 years from chit termination (Sec. 45, Chit Funds Act)']
  ],
  sections: [
    {
      id: 'pol-1', num: '1', h: 'Background', page: 3,
      children: [
        { id: 'pol-1-1', num: '1.1', h: 'Customer Journey', page: 3,
          says: 'A chit customer passes through three stages: <b>Non-Prized Subscriber</b> (has not yet won the auction), <b>Prized-Unpaid Subscriber</b> (has won / become entitled, but prize money not yet paid) and <b>Prized-Paid Subscriber</b> (prize money paid after verification, security, documentation and approval).',
          means: 'Everything in this policy happens in the middle stage. Once a subscriber wins the auction they are "Prized-Unpaid"; the whole disbursement process exists to move them safely to "Prized-Paid".',
          flow: ['Non-Prized Subscriber', 'Prized-Unpaid Subscriber', 'Prized-Paid Subscriber'] },
        { id: 'pol-1-2', num: '1.2', h: 'Prize Money Disbursement Process', page: 3,
          says: 'Converting a Prized-Unpaid subscriber into a Prized-Paid subscriber is the Prize Money Disbursement Process. Prize money is disbursed <b>only after the subscriber provides acceptable security sufficient to cover the Future Liability (FL)</b>, subject to the chit agreement, law and this policy.',
          means: 'Future Liability = the instalments the subscriber still has to pay for the rest of the chit. Because the subscriber receives the money now but pays later, the company must hold security for that future amount before paying out.',
          example: 'Chit value ₹10 lakh, 40 months, instalment ₹25,000. Prize won in month 12 → 28 instalments remain → FL ≈ 28 × ₹25,000 = ₹7,00,000. Security worth at least ₹7 lakh (as valued under §5) is needed.' }
      ]
    },
    {
      id: 'pol-2', num: '2', h: 'Importance of the Disbursement Process', page: 3,
      says: 'Disbursement is the company\'s final and most critical opportunity to identify, assess, mitigate and cover all risks. Every proposal must be assessed for: a) compliance risk, b) KYC & identity risk, c) credit & repayment risk, d) security & recovery risk, e) documentation & enforceability risk.',
      means: 'After the money is released the company has little leverage, so every check must be completed before payment. The five risks map to the later sections: KYC (§3.1), repayment (§4.1 / FOIR), security (§4.2 / §5), documents (§4.3) and compliance (§3.2).',
      points: ['Compliance risk → §3.2', 'KYC & identity risk → §3.1, GN-2', 'Credit & repayment risk → §4.1, FOIR, negative scoring', 'Security & recovery risk → §4.2, §5.1, §5.4', 'Documentation & enforceability risk → §4.3, forms']
    },
    {
      id: 'pol-3', num: '3', h: 'Mandatory Pre-Disbursement Assessments', page: 3,
      children: [
        { id: 'pol-3-1', num: '3.1', h: 'Revalidation of KYC', page: 3,
          says: 'KYC of the subscriber, all guarantors, sureties, property owners and other relevant parties must be reviewed and revalidated per GN-2. Documents are collected and validated <b>afresh</b>, irrespective of any earlier KYC. Identity, address, occupation, income, contact details and document authenticity must be verified.',
          means: 'Old KYC from enrolment is not enough. At prize stage, fresh KYC is needed for every person connected to the case — not only the subscriber.',
          points: ['Applies to subscriber, guarantors, sureties, property owners, third-party security holders', 'Use the GN-2 checklist (see GN-2 page)', 'All documents self-attested'] },
        { id: 'pol-3-2', num: '3.2', h: 'Revalidation of the Pre-Disbursement Process', page: 3,
          says: 'All statutory, regulatory, contractual, chit-agreement and internal requirements are rechecked. <b>No prize money is disbursed if any material non-compliance, discrepancy, deficiency or pending requirement remains</b>, unless permitted under the approved deviation framework. The <b>Business team</b> fulfils these requirements and the <b>Credit team</b> verifies compliance before processing.',
          means: 'Clear division of roles: Branch/Business collects and completes; Credit independently verifies. Anything pending = no disbursement, unless a deviation is formally approved.',
          roles: [['Business / Branch team', 'Fulfil KYC and pre-disbursement requirements'], ['Credit team', 'Verify and ensure compliance before processing']] }
      ]
    },
    {
      id: 'pol-4', num: '4', h: 'Prize Money Disbursement Process', page: 4,
      says: 'Prize money is processed only after a comprehensive credit appraisal and confirmation that FL is adequately covered.',
      children: [
        { id: 'pol-4-1', num: '4.1', h: 'Assessment of Repayment Capacity', page: 4,
          says: 'Evaluate income, existing obligations, proposed chit instalment, repayment behaviour, credit history, employment / business stability and overall financial position.',
          means: 'Measured mainly through FOIR (see §8.1) plus credit-bureau findings (negative scoring, §5.2).' },
        { id: 'pol-4-2', num: '4.2', h: 'Evaluation of the Fallback Mechanism – Security Coverage', page: 4,
          says: 'Adequate, valid and enforceable security must be obtained. Its nature, value, ownership, enforceability, liquidity and adequacy are assessed against FL.',
          means: 'Security is the fallback if the subscriber stops paying. It must not only be worth enough, it must be legally enforceable and realisable.' },
        { id: 'pol-4-3', num: '4.3', h: 'Complete and Legally Enforceable Documentation', page: 4,
          says: 'All agreements, security documents, declarations, guarantees, undertakings and authorisations must be properly executed and verified before disbursement, so the company can establish its claim before any court, tribunal or arbitral forum. Pages 5–6 give the <b>Security-wise List of Forms</b>.',
          means: 'Every case uses a common set of general forms plus forms specific to the security offered. See the "Forms by security" page for the full matrix.',
          table: { head: ['Security', 'Category', 'General forms', 'Security-specific forms'], rows: [
            ['Gold', 'Secured', '7 general forms*', 'PMGP-01 Gold Security Application (Pledge Card)'],
            ['Life Insurance Policy', 'Secured', '7 general forms*', 'PMLI-01 LI Assignment Form & Notice of Assignment'],
            ['Bank Guarantee', 'Secured', '7 general forms*', '—'],
            ['Fixed Deposit', 'Secured', '7 general forms*', 'PMFD-01, PMFD-02, PMFD-03'],
            ['Chit Passbook Pledge', 'Secured', '7 general forms*', '—'],
            ['Demat – NCD (6A)', 'Secured', '7 general forms*', '—'],
            ['Demat – Shares (6B)', 'Secured', '7 general forms*', 'PMSP-01 Continuing Irrevocable Power of Attorney (notarised)'],
            ['Mortgage', 'Semi-Secured', '9 forms (adds PMMD-06 if applicable, PMMD-07)', 'PMMP-01; PMMP-02 (extension, where applicable); PMMP-03'],
            ['Personal Surety', 'Unsecured', '9 forms (adds PMMD-06 if applicable, PMMD-07)', 'PMPG-01 (only if no other security — otherwise replaced by PMMD-03); PMPG-02']
          ] },
          note: '*7 general forms: PMMD-01, PMMD-02, PMMD-03, PMMD-04, PMMD-05, PMMD-08, PMMD-09. KYC = GN-2 for all; income documents "NA" for liquid securities and "Refer GN-2" for Mortgage and Personal Surety. Verified against the original pages 5–6.' },
        { id: 'pol-4-4', num: '4.4', h: 'Approval and Disbursement of Prize Money', page: 7,
          says: 'Approval only after all three are satisfied: 1) repayment capacity assessed, 2) adequate security coverage verified, 3) legally enforceable documentation completed. Approval strictly per the Delegation of Authority (DOA) and Deviation Matrix. <b>The voucher date and the actual remittance date must be the same</b> and accurately recorded; any difference is an exception needing justification and approval from the designated authority.',
          means: 'The voucher (PMMD-08) is legal evidence of payment in audit and recovery. If the voucher says one date and money actually left on another, it weakens the company\'s case — hence the same-date rule.',
          points: ['Three-gate approval: Capacity ✔ + Security ✔ + Documents ✔', 'Who approves → DOA Matrix (separate document)', 'Voucher date = remittance date'],
          discuss: 'The "designated authority" for a voucher-date exception is not named in the DOA Matrix.' }
      ]
    },
    {
      id: 'pol-5', num: '5', h: 'Assessment of Repayment Capacity & Security Coverage', page: 7,
      children: [
        { id: 'pol-5-1', num: '5.1', h: 'Security – Income Consolidated Approach', page: 7,
          says: 'Each case is appraised on the security coverage against FL. Accepted securities and the value allowed against FL:',
          table: { head: ['#', 'Security', 'Category', 'Accepted value against FL', 'Eligibility conditions'], rows: [
            ['1', 'Gold', 'Secured', '100% of assessed valuation', '22 carat and above only. Assessed value = grams × system-defined gold rate per gram'],
            ['2', 'Life Insurance Policy', 'Secured', '100% of surrender value', 'Endowment / traditional; market-linked subject to approval. Surrender value confirmed by insurer'],
            ['3', 'Bank Guarantee', 'Secured', '100% of face value', 'Scheduled banks other than co-operative banks'],
            ['4', 'Fixed Deposit', 'Secured', '100% of principal', 'Scheduled banks other than co-operative banks'],
            ['5', 'Deposit with Group Co. (MCSL / MFL)', 'Secured', '100% of principal', 'Only MPG group companies. Policy itself says "verify before policy adoption"'],
            ['6', 'Chit Passbook Pledge', 'Secured', '100% of eligible value', 'Eligible value = amount paid (excluding dividend) − 5.9% of chit value (FC + GST)'],
            ['7A', 'Demat Pledge – NCD', 'Secured', '100% of face value', 'Face value of NCD'],
            ['7B', 'Demat Pledge – Shares', 'Secured', '50% of six-month average value', 'NIFTY 100 only. For FL > ₹2 lakh, single scrip ≤ 40% of FL; at least 3 scrips for full coverage'],
            ['8', 'Mortgage', 'Semi-Secured', '150% Forced Sale Value (FSV)', 'Commercial plot/building, residential building, urban approved residential plot, highway-facing plot. Subscriber in FOIR band A or B with one external property-holding guarantor; band C needs two. Balance FL may be covered by Personal Surety'],
            ['9', 'Personal Surety', 'Unsecured', 'As per Surety Ready Reckoner', 'Spouse / blood relative not a separate surety unless independently earning']
          ] },
          means: 'Securities are grouped as Secured (liquid / easily realisable), Semi-Secured (property) and Unsecured (personal guarantees). This category also decides which DOA column applies. Several securities can be combined to cover the FL.',
          discuss: 'Row 5 (Group Company deposit) carries an internal note "verify before policy adoption", and the PMMD-02 checklist describes this option as abandoned. Row 8 says "wording of coverage criterion to be confirmed".' },
        { id: 'pol-5-2', num: '5.2', h: 'Negative Scoring', page: 8,
          says: 'Customer behaviour (loyalty check on mobile number, PAN and Aadhaar) is assessed and the following decisions apply:',
          table: { head: ['Customer behaviour / parameter', 'Decision / precaution'], rows: [
            ['Suit-filed case / loan written-off', 'Rejection'],
            ['PRL legal notice', 'Only secured surety or two additional sureties'],
            ['CC3', 'One additional surety'],
            ['Cheque bounces (more than 2 instances)', 'One additional surety']
          ] },
          points: ['Additional sureties are <b>over and above</b> the Surety Matrix requirement', 'Rejection applies where the applicant is the <b>subscriber or borrower</b> in a suit-filed chit/loan — not when only a guarantor', 'Write-offs arising solely from credit-card annual fees may be ignored'],
          means: 'Negative scoring does not reduce a score — it triggers a decision: reject, or ask for more sureties. These can be relaxed only through the DOA "General" deviations (GEN-1 to GEN-4).',
          discuss: 'DOA wording says "Only Liquid Security" for PRL whereas the policy says "Only Secured Surety". Also confirm whether additional sureties for PRL + CC3 + cheque bounce are cumulative.' },
        { id: 'pol-5-3', num: '5.3', h: 'Final Approval & Deviation Protocol', page: 8,
          says: '<b>Straight-through cases</b> (all parameters met) go directly for approval per the Delegation Matrix and then disbursement. Cases with <b>deviations</b> are recommended for deviation approval by the competent authority; prize money is disbursed only after the deviation approval is obtained.',
          means: 'Two paths: Straight-through → approve as per DOA §1. Deviation case → first approve the deviation at the level in DOA §2, then the case.',
          flow: ['Appraisal complete', 'Straight-through? → DOA §1 approval', 'Deviation? → DOA §2 deviation approval first', 'Disbursement'] },
        { id: 'pol-5-4', num: '5.4', h: 'Detailed Security-wise Validation & Control', page: 8,
          says: 'Detailed checks for each type of security.',
          children: [
            { id: 'pol-5-4-1', num: '5.4(1)', h: 'Gold', page: 8,
              points: ['22 carat purity or above only', 'Bulk quantity / large ornaments: two independent valuations — one by a certified valuer (preferably Muthoot Exim Gold Points); discrepancies resolved first', 'Signature on the Gold Pledge Card tallied with company records', 'Gross weight, net weight, purity and eligible value on the Pledge Card cross-checked', 'Stones, attachments and non-gold parts excluded', 'Valued at the prevailing company-approved per-gram pledge rate'],
              example: '50 g gross, 2 g stones → 48 g net × approved rate ₹X/g = eligible value. Gold below 22 carat is not accepted.' },
            { id: 'pol-5-4-2', num: '5.4(2)', h: 'Life Insurance Policy', page: 8,
              points: ['Assignment submitted to insurer and registration in favour of the company confirmed before disbursement', 'Assignment independently verified with insurer (visit or phone using a number sourced from the insurer\'s official website — never from the customer); date, time, mode, number, employee ID, name and signature recorded', 'Latest <b>surrender value</b> independently verified — eligibility on surrender value, not sum assured or maturity value', 'Policyholder identity / ownership verified, signatures tallied', 'Original policy (or authenticated e-policy) obtained', 'Premium status and future premium obligations verified', 'If the policy matures before the liability is discharged, arrange retention / adjustment of maturity proceeds'],
              form: 'PMLI-01' },
            { id: 'pol-5-4-3', num: '5.4(3)', h: 'Bank Guarantee', page: 9,
              points: ['Only from banks in the company\'s approved category (scheduled, non-co-operative)', 'Authenticity verified with issuing bank via SFMS / e-BG platform; if manual, a personal visit to the bank branch is mandatory; verification details recorded', 'Beneficiary exactly "Muthoot Pappachan Chits (India) Pvt. Ltd."; number, branch, amount, dates, validity and claim period cross-checked', 'Preferably unconditional, irrevocable and payable on demand', 'Invocation terms, restrictive clauses and consent requirements examined; legal clearance where needed', 'Amount covers allocated liability; validity & claim period cover the remaining tenure', '<b>Valid at least 3 months beyond the scheduled chit termination date</b>', 'Original / authenticated e-BG kept in safe custody', 'Expiry, renewal and claim deadlines recorded in the system'] },
            { id: 'pol-5-4-4', num: '5.4(4)', h: 'Fixed Deposit – Banks / MCSL / MFL SD', page: 9,
              points: ['Only FDs of scheduled banks other than co-operative banks; MCSL FD also accepted', 'FD authenticity and lien-marking status independently verified with the issuing bank / NBFC branch (visit or call via officially sourced number); details recorded', 'Depositor identity, ownership, FD number, principal, maturity value, tenure and maturity date verified', 'Signatures on lien / authorisation documents tallied', 'Joint holding: consent and execution by all joint holders'],
              form: 'PMFD-01, PMFD-02, PMFD-03',
              discuss: 'The verification clause refers to the "insurer\'s official website" — appears copied from the LI clause; should read bank / NBFC.' },
            { id: 'pol-5-4-5', num: '5.4(5)', h: 'Non-Prized Chit Passbook Pledge', page: 9,
              points: ['Chit must be active, non-prized and not under MRCL-issued status', '<b>Eligible value = amount paid by the subscriber (excluding dividend) − 5.9% of chit value</b> (foreman\'s commission + GST)', 'Ownership and subscriber identity verified against system; signatures tallied', 'Chit number, value, instalment, paid-up balance, overdue and status cross-checked', 'Chit must be free from any existing pledge / lien', 'Pledge marked in the system linking the pledged chit to the prized chit', 'Passbook and pledge documents kept in safe custody — mere possession of the passbook is not proof of pledge'],
              example: 'Pledged chit value ₹5,00,000; subscriber paid ₹2,00,000 of which ₹20,000 was dividend → (2,00,000 − 20,000) − 5.9% × 5,00,000 = 1,80,000 − 29,500 = <b>₹1,50,500</b> eligible.' },
            { id: 'pol-5-4-6a', num: '5.4(6A)', h: 'Demat Pledge – NCDs', page: 10,
              points: ['Only NCDs issued by MPG group companies', 'Issuer, ISIN, quantity, face value, market value and maturity date cross-verified', 'Pledge created through the depository; <b>processed only after the DP\'s Pledge Confirmation letter</b>', 'Demat account, beneficial ownership and identity verified via depository / DP records', 'Maturity proceeds may go directly to the owner — so if liability is outstanding, invoke the pledge and transfer NCDs to the company\'s demat account <b>at least 3 months before maturity</b>', 'System marking and advance alerts for all pledged NCDs', 'A holding statement or pledge-initiation acknowledgement is not proof of pledge'] },
            { id: 'pol-5-4-6b', num: '5.4(6B)', h: 'Demat Pledge – NIFTY 100 Equity Shares', page: 10,
              points: ['Only current NIFTY 100 constituents', 'If liability > ₹2 lakh, any single scrip may contribute at most <b>40% of the liability</b>', 'Eligible value per share = <b>50% of the six-month average market price</b>', 'Issuer, ISIN, quantity, face value, market value and 6-month average cross-verified', 'Processed only after the DP\'s Pledge Confirmation Letter', 'Demat account and beneficial ownership verified', 'Free from pledge, lien, lock-in, freeze or other encumbrance', 'Market value monitored; shortfall met by additional security or reducing liability', 'Holding statement alone is not proof of pledge'],
              example: '200 shares × 6-month average ₹1,500 × 50% = <b>₹1,50,000</b> eligible.', form: 'PMSP-01' },
            { id: 'pol-5-4-7', num: '5.4(7)', h: 'Property Mortgage – MODT', page: 11,
              says: 'Mortgage by deposit of title deeds (MODT). 28 control points (i)–(xxviii).',
              groups: [
                ['Eligibility (i–iii)', ['Approved categories: commercial plots/buildings; residential buildings; approved urban residential plots; plots with direct NH / SH frontage', 'Subscriber ordinarily in FOIR band A or B with at least <b>one external guarantor holding property</b>; band C needs <b>two</b>', '<b>FSV ≥ 150% of FL</b>; property outside approved categories (under deviation) needs FSV ≥ 200%']],
                ['Owners & inspection (iv–vi)', ['Ownership, identity, legal capacity and authority of all owners established', 'Physical inspection by Branch Manager or above with PMMD-07 Field Investigation Report and photographs', 'PMMP-03 Internal Property Legal Verification & Clearance Report by the company\'s Legal Officer']],
                ['Title & legal (vii–xii)', ['Original title deeds and link documents verified per legal checklist', 'External legal opinion from a company-approved advocate: clear, marketable, mortgageable title', 'All legal-report conditions complied with before disbursement', 'Encumbrance Certificate for the prescribed period, updated to latest date', 'CERSAI and statutory searches for existing charges', 'Survey no., sub-division, extent, boundaries reconciled across deeds, revenue records, valuation and inspection']],
                ['Valuation & property checks (xiii–xviii)', ['Valuation by approved valuer stating Market Value and FSV', 'Legal, adequate access; distance to nearest NH / SH and access-road details recorded', 'Existing mortgage, litigation, attachment, acquisition, tenancy, disputes, family claims, easements examined', 'Land classification, assigned / agricultural status, conversion and transfer restrictions verified', 'Buildings: permits, approved plans, occupancy certificate, tax records, unauthorised construction', 'Title via inheritance / partition / settlement / gift / PoA examined for validity']],
                ['Mortgage creation (xix–xxiii)', ['Consent and execution by all co-owners', '<b>PMMP-01</b> for a fresh mortgage; <b>PMMP-02</b> only for an eligible extension', 'If the original MODT is unregistered, execute a fresh PMMP-01 covering existing + additional liabilities', 'State-specific legal requirements, stamp duty, registration and filings complied with', 'Original deeds inventoried and kept in safe custody']],
                ['Exposure & final confirmation (xxiv–xxviii)', ['If already mortgaged to the company: verify existing liabilities, charge priority and residual value', 'Same security value never counted twice; aggregate exposure assessed', 'Enforceability, marketability and realisability assessed', 'All mortgage particulars recorded in the system', 'Before disbursement, independently confirm coverage and that all legal, valuation, documentation and creation steps are complete']]
              ],
              example: 'FL ₹10 lakh → property FSV must be at least ₹15 lakh (approved category). If FSV is only ₹13 lakh (130%), a DOA deviation (MORT-3, FSV down to 125%) is required.',
              discuss: 'PMMP-03 is referenced here, but the PMMP-03 file in the ZIP contains the PMMP-02 template — the real PMMP-03 template is missing.' },
            { id: 'pol-5-4-8', num: '5.4(8) / 8.1', h: 'Personal Surety & Surety Matrix', page: 12,
              says: '<b>Subscriber FOIR = (Existing EMI & chit obligations + proposed chit instalment) ÷ verified total monthly income × 100</b>. General condition: private employees and business sureties should normally own property; relaxation depends on FOIR and category.',
              means: 'The Surety Matrix (Surety Ready Reckoner) tells you how many guarantors and how many property-owning persons are needed, based on three things: the surety <b>category</b> (how many are Government employees), the subscriber\'s <b>FOIR band</b>, and the <b>FL slab</b>.',
              example: 'Income ₹50,000; existing EMI ₹6,000; other chit instalments ₹4,000; proposed instalment ₹20,000 → (6,000 + 4,000 + 20,000) ÷ 50,000 × 100 = <b>60% → Band A</b>.',
              matrix: true,
              notes: [
                ['i', 'Subscriber FOIR above 250% → Personal Surety option not allowed; only other securities'],
                ['ii', 'NM = Not Mandatory, but collect wherever feasible'],
                ['iii', 'Exclude extraordinary / variable income (incentives, bonus, overtime)'],
                ['iv', 'Subscriber or guarantor with a written-off account or suit-filed loan is not eligible'],
                ['v', 'Property count = persons owning eligible property worth ≥ 150% of FL, unencumbered; for existing sureties deduct FL already secured; 150% per person even when several offer property'],
                ['vi', 'FOIR = Fixed Obligation-to-Income Ratio'],
                ['vii', 'Guarantor FOIR is calculated the same way as the subscriber\'s'],
                ['viii', 'One property may be reduced for each eligible Government employee surety (up to the matrix maximum) — reduces property count only, not guarantors or FOIR rules'],
                ['ix', 'Defence personnel as subscriber or guarantor must own property in their name'],
                ['x', 'Government employee retirement date at least 4 years beyond chit termination'],
                ['xi', 'A surety may not guarantee total FL above 3 × verified annual income (including existing guarantees)'],
                ['xii', 'Minimum vintage: private employees 3 years continuous service; business owners 5 years'],
                ['xiii', 'A guarantor added only for property is not counted towards minimum guarantors'],
                ['xiv', 'Spouse income may be included in FOIR (with spouse\'s commitments), but the spouse is not counted as a guarantor']
              ],
              discuss: 'Is a Public Sector (PSU) employee treated as "Government"? How is the 3 × income limit applied per guarantor? PMMD-02 asks 10 years business vintage vs 5 years here.' }
          ]
        }
      ]
    },
    {
      id: 'pol-6', num: '6', h: 'Safe Custody of Documents', page: 14,
      says: 'Even a perfect appraisal can fail in recovery if original documents cannot be produced. Therefore:',
      points: ['Originals indexed, verified, acknowledged and stored under <b>dual custody</b>', 'Access restricted to authorised officials', 'Inward, outward, movement and retrieval registers maintained', 'Removal / release only with authorisation and acknowledgement', 'Protected against loss, damage, tampering, theft, fire, moisture', 'Digital copies in the approved document-management system', 'Periodic physical verification and reconciliation', 'No original released until the entire liability is discharged and release is approved', 'Chit records preserved for <b>8 years from chit termination</b> (Section 45, Chit Funds Act)'],
      means: 'Custody is part of credit risk control, not just record keeping. Two people must be involved in every movement of an original document.'
    },
    {
      id: 'pol-gn2', num: 'Annex', h: 'KYC & Income Documentation (GN-2)', page: 15,
      says: 'Annexure A lists KYC documents (A1–A4) and Annexure B lists income documents (B1–B7). All documents must be self-attested. Full explanation on the GN-2 page.',
      link: 'GN-2'
    }
  ],
  discussion: [
    'Group Company deposit (MCSL/MFL): accepted in §5.1 but described as "abandoned" in PMMD-02 — keep or drop?',
    'PRL legal notice: "Only Secured Surety" (policy) vs "Only Liquid Security" (DOA) — which wording applies?',
    'Voucher-date exception (§4.4): who is the "designated authority"?',
    'Property outside approved categories (FSV 200%): which DOA level approves?',
    'Mixed securities (e.g. Gold + Personal Surety): which DOA column — Secured or Semi/Unsecured?',
    'Are additional sureties under negative scoring cumulative?',
    'Is a PSU employee a "Government employee" for the Surety Matrix?',
    'Business vintage 5 years (policy) vs 10 years (PMMD-02)?',
    'Real PMMP-03 Legal Verification template to be supplied.'
  ]
});

/* Surety Matrix (Policy §8.1, page 13) — verified against the rendered page.
   Each cell: [min guarantors, min properties (null = NM), min guarantors in FOIR band A or B (null = NM), property relaxation per Govt surety (Cat 3 only)] */
PORTAL.suretyMatrix = {
  bands: [['A', 'FOIR ≤ 60%'], ['B', 'FOIR > 60% to ≤ 90%'], ['C', 'FOIR > 90%']],
  slabs: ['≤ ₹5 L', '> ₹5–10 L', '> ₹10–25 L', '> ₹25 L'],
  cats: [
    { n: 1, label: 'Category 1 – Subscriber & all guarantors are Government employees (Net Pay ≥ ₹25,000)',
      A: [[2, null, null], [3, null, null], [3, 2, null], [4, 2, null]],
      B: [[2, null, null], [3, 1, null], [3, 2, 2], [4, 3, 2]],
      C: [[3, null, null], [3, 1, 1], [4, 2, 2], [4, 3, 2]] },
    { n: 2, label: 'Category 2 – More than 50% of subscriber + guarantors are Government employees (Net Pay ≥ ₹25,000)',
      A: [[2, null, null], [3, 1, null], [3, 2, null], [4, 3, 2]],
      B: [[2, null, null], [3, 2, null], [4, 2, 2], [4, 3, 2]],
      C: [[3, null, null], [3, 2, 1], [4, 2, 2], [4, 3, 2]] },
    { n: 3, label: 'Category 3 – Other guarantors: Private employees (Net Pay ≥ ₹25,000) or business persons (verified income ≥ ₹30,000)',
      A: [[2, 2, null, '1'], [3, 2, null, '1'], [4, 3, 1, '1'], [4, 3, 2, '1']],
      B: [[2, 2, null, '1'], [3, 3, 1, '1'], [4, 3, 2, '1'], [4, 4, 3, '1 per Govt. emp., max 2']],
      C: [[3, 2, 1, '1'], [3, 3, 2, '1'], [4, 3, 2, '1'], [5, 4, 3, '1 per Govt. emp., max 2']] }
  ]
};
