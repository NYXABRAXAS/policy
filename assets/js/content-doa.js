/* Credit / Prize Money DOA Matrix and Expense DOA Matrix — section explanations. */
window.PORTAL = window.PORTAL || { docs: [] };

PORTAL.docs.push({
  id: 'DOA', code: 'DOA', type: 'doa', group: 'Delegation of Authority',
  title: 'Credit / Prize Money Disbursement – Delegation & Deviation of Authority (DOA) Matrix',
  effective: '15/12/2026', ref: 'Operations/15/12/2026-01 · All Branches', pages: 4,
  pdf: 'docs/DOA-Credit-Prize-Money-Matrix-15-12-2026.pdf',
  status: 'PROPOSAL – not effective until formally approved',
  proposal: true,
  audience: ['Approving authorities L1–L7', 'Credit team', 'Branch / Regional / Zonal managers'],
  summary: 'Says WHO may approve a prize-money disbursement and WHO may approve a deviation from the policy. Approval powers are based on the Future Liability (FL), not on the prize money amount. The document itself states that all thresholds and powers are proposals and not effective until formally approved.',
  keyNumbers: [
    ['Approval is based on', 'Future Liability (FL), not prize money'],
    ['Levels', 'L1 Branch Manager → L7 CEO'],
    ['Branch Manager limit', '₹10 L secured · ₹5 L semi/unsecured'],
    ['Deviation items', 'Gold, LI, BG, FD, Demat, Mortgage, Personal Surety, General'],
    ['Not permitted', 'Combined Demat deviations; > 1 combined Mortgage deviation']
  ],
  sections: [
    { id: 'doa-0', num: 'Preamble', h: 'Status of this matrix', page: 2,
      says: '"All thresholds and exception powers below are proposals, not effective company policy until formally approved. Approval is based on Future Liability (FL), not the Prize Money amount."',
      means: 'For Monday: this matrix must be approved before go-live. Until then, nobody should treat these limits as final. All limits are compared with the FL of the case.',
      discuss: 'Approval of the DOA matrix itself — by whom (Board / Credit Committee) and from which date?' },
    { id: 'doa-1', num: '1', h: 'Standard Prize Money Approval Matrix', page: 2,
      says: 'Straight-through standard cases (fully compliant with FOIR, security eligibility, negative scoring, Surety Matrix and documentation) are approved as below:',
      table: { head: ['Level', 'Designation', 'FL limit – Secured', 'FL limit – Semi-secured & Unsecured'], rows: [
        ['L1', 'Branch Manager (BM)', 'Up to ₹10 lakh', 'Up to ₹5 lakh'],
        ['L2', 'Regional Manager (RM)', '> ₹10 L to ₹25 L', '> ₹5 L to ₹10 L'],
        ['L3', 'Regional Credit Manager (RCM)', '> ₹25 L to ₹50 L', '> ₹10 L to ₹20 L'],
        ['L4', 'Zonal Manager (ZM)', '> ₹50 L to ₹75 L', '> ₹20 L to ₹30 L'],
        ['L5', 'Chief Business Officer (CBO)', '> ₹75 L to ₹100 L', '> ₹30 L to ₹50 L'],
        ['L6', 'Head – Credit', 'Above ₹100 L', '> ₹50 L to ₹100 L'],
        ['L7', 'CEO', '— (blank)', 'Above ₹100 L']
      ] },
      means: 'Pick the column by security category (Secured = gold, LI, BG, FD, chit, NCD, shares; Semi-secured = mortgage; Unsecured = personal surety), then find the row covering the FL. A higher level can always approve what a lower level can.',
      example: 'FL ₹18 lakh, gold security → Secured column → L2 RM. Same FL with personal surety → Unsecured column → L3 RCM.',
      discuss: 'Mixed-security cases (e.g. gold + surety) — which column? L7 Secured cell is blank (L6 already covers > ₹100 L).' },
    { id: 'doa-2', num: '2', h: 'Deviation Approval Matrix', page: 2,
      says: 'Lists each permitted deviation, the prerequisites that must be met, and the minimum authority. "L5 & above" means L5, L6 or L7 may approve.',
      means: 'A deviation is any departure from the policy parameters. It must be approved by the listed authority BEFORE disbursement (Policy §5.3), using the Deviation Seeking Request Format (Annexure).',
      note: 'Tables below verified against the original PDF pages 2–3.',
      children: [
        { id: 'doa-2-sec', num: '2.1', h: 'Liquid securities – Gold, LI, BG, FD, Demat', page: 2,
          table: { head: ['Security', 'Deviation', 'Prerequisite', 'Authority'], rows: [
            ['Gold', 'Pledge and release of gold by a third party due to medical emergency / extremely unavoidable circumstances', 'Indemnity; mandatory personal visit by BM or above; photographic evidence', 'L5 & above'],
            ['Life Insurance', 'Acceptance of market-linked policies', '—', 'L5 & above'],
            ['Bank Guarantee', 'BG from a reputed scheduled co-operative bank', 'Advice must be communicated through SFMS', 'L5 & above'],
            ['Fixed Deposit', 'FD from a reputed scheduled co-operative bank', 'Lien marking must be digital on the FDR; manual lien not accepted', 'L5 & above'],
            ['NCD / Demat 1', 'Shares outside NIFTY 100', 'Must be in NIFTY 500; listed ≥ 5 years; ≥ 50% value from NIFTY 100', 'L5 & above'],
            ['NCD / Demat 2', 'FL above ₹2 lakh: single-scrip contribution up to 40% of FL', 'Minimum two NIFTY 100 scrips mandatory', 'L3 & above'],
            ['Demat note', 'Combined deviations under items 1 and 2', '—', 'Not permitted']
          ] } },
        { id: 'doa-2-mort', num: '2.2', h: 'Mortgage deviations', page: 2,
          table: { head: ['#', 'Deviation', 'Prerequisite', 'Authority'], rows: [
            ['1', 'Waive external property-holding guarantor', 'Property must be commercial or residential building with FSV ≥ 160%', 'L5 & above'],
            ['2', 'Rural residential property up to ₹10 lakh only', 'Personal visit by BM or above with GPS-tagged photograph', 'L3 & above'],
            ['3', 'FSV coverage down to 125%', 'Personal visit by BM or above with GPS-tagged photograph', 'L5 & above'],
            ['4', 'FSV coverage down to 110%', 'Personal visit by BM or above with GPS-tagged photograph', 'L6 & above'],
            ['5', 'Property more than 100 km from MChit branch', 'Personal visit by BM or above with GPS-tagged photograph', 'L2 & above'],
            ['6', 'Relaxation of MODT registration', 'Originals held by company; all legal formalities equivalent to registration fulfilled', 'L6 & above'],
            ['Note', 'More than one combined deviation among items 1–6', '—', 'Not permitted']
          ] },
          means: 'Normal FSV requirement is 150% of FL (Policy §5.4(7)). These deviations allow lower coverage or non-standard property, each with a site visit and geo-tagged photo.' },
        { id: 'doa-2-ps', num: '2.3', h: 'Personal Surety deviations', page: 3,
          table: { head: ['#', 'Deviation', 'Prerequisite', 'Authority'], rows: [
            ['1', 'Reduce one prescribed surety', 'Minimum two sureties; no property deviation', 'L4 & above'],
            ['2', 'Reduce two prescribed sureties', 'Minimum two sureties; no property deviation', 'L5 & above'],
            ['3', 'One fewer A/B guarantor than required', 'Minimum one A/B guarantor where prescribed; no property deviation', 'L2 & above'],
            ['4', 'Two or more fewer A/B guarantors', 'Minimum one A/B guarantor where prescribed; no property deviation', 'L3 & above'],
            ['5', 'Two or more fewer A/B guarantors', 'Minimum one A/B guarantor where prescribed', 'L5 & above'],
            ['6', 'Unencumbered-value eligibility: one exception', 'Minimum one property', 'L5 & above'],
            ['7', 'Reduce required property count by one', 'Minimum one property', 'L5 & above'],
            ['8', 'Income-proof waiver', 'Personal visit by BM or above; PMMD-06 signed by BM or above; no property-count deviation', 'L3 & above'],
            ['Note', 'Value of property', 'Standard property value = 150% of FL based on FSV', '—']
          ] },
          discuss: 'Items 4 and 5 have the same title ("Two or more fewer A/B guarantors") with different authorities (L3 vs L5) — the distinguishing condition needs clarification.' },
        { id: 'doa-2-gen', num: '2.4', h: 'General deviations (negative scoring, clean liability, change of security)', page: 3,
          table: { head: ['#', 'Deviation', 'Prerequisite', 'Authority'], rows: [
            ['1', 'CC3 or cheque-bounce surety relaxation', 'Waiver of "Cheque bounces (> 2) – one additional surety"', 'L2 & above'],
            ['2', 'PRL legal-notice relaxation', 'Waiver of "PRL legal notice – only liquid security or two additional sureties"', 'L3 & above'],
            ['3', 'Suit-filed / written-off – one case', 'Exception permitted in one guarantor only', 'L3 & above'],
            ['4', 'Suit-filed / written-off – additional exception', 'Not more than 50% of guarantors prescribed', 'L5 & above'],
            ['5', 'Clean liability – up to 10% of FL or ₹50,000, whichever lower', 'Gold security only', 'L3 & above'],
            ['6', 'Clean liability – up to 20% of FL or ₹1 lakh, whichever lower', 'Gold security only', 'L5 & above'],
            ['7', 'Clean liability – up to 20% of FL or ₹2 lakh, whichever lower', 'Gold security only', 'L6 & above'],
            ['8', 'Change of security after prize money disbursement', 'Change from liquid security to personal sureties & mortgages not accepted', 'L2 & above']
          ] },
          means: '"Clean liability" = part of the FL left uncovered by security. Only allowed in gold cases, within the % / ₹ cap.',
          example: 'Gold case, FL ₹8 lakh, gold value ₹7.4 lakh → uncovered ₹60,000. 10% of FL = ₹80,000 but cap ₹50,000 → exceeds item 5; 20% / ₹1 L → within item 6 → L5 approval.' }
      ] },
    { id: 'doa-3', num: '3', h: 'General Guidelines for Exercising Deviation Authority', page: 3,
      points: ['Exercise powers judiciously, only after assessing risks and mitigants', 'Delegation does not mean the power must be used — each deviation judged on merit', 'Approver must be fully satisfied; never approve under compulsion, pressure or merely to facilitate business', 'Approver has absolute discretion to decline even within delegated powers'],
      means: 'Having the power to approve a deviation is not an obligation to approve it.' },
    { id: 'doa-4', num: 'Annexure', h: 'Deviation Seeking Request Format', page: 4,
      says: 'Form submitted to the approving authority before disbursement.',
      table: { head: ['Part', 'What it captures'], rows: [
        ['A. Request, Customer & Chit Details', 'Request ref, date, branch/region/zone, requester, customer, chit/ticket, prize money, FL, active chits, total monthly instalment, security category & type, payment track (Good / Average / Delayed / Pending), customer profile'],
        ['B. Deviation Sought', 'Each deviation item with matrix Sl. No., prerequisites complied (Y/N) and authority required. Combined deviations not permitted must not be clubbed'],
        ['C. Justification & Risk Mitigants', 'Reason, mitigating factors, risk assessment, track record (CC3, cheque bounce, legal notice)'],
        ['D. Supporting Documents', 'Visit report with GPS-tagged photos, valuation / FSV report, indemnity, PMMD-06 if income proof waived, others'],
        ['E. Recommendation & Approval', 'Recommended by BM → RM / RCM → approved by authority per DOA; remarks, signatures, declaration']
      ] } }
  ],
  discussion: [
    'Formal approval of this DOA matrix (it is marked as a proposal).',
    'Which approval column applies when securities are mixed?',
    'Personal Surety items 4 and 5 — same wording, different authority.',
    'Policy items needing deviation but with no authority in this matrix: property outside approved categories (FSV 200%), voucher-date ≠ remittance-date exception, Group Company deposit.',
    'Policy §5.2 / DOA wording: "Secured Surety" vs "Liquid Security" for PRL legal notice.'
  ]
});

PORTAL.docs.push({
  id: 'EXP', code: 'EXP', type: 'doa', group: 'Delegation of Authority',
  title: 'Expense Approval & Delegation of Authority (DOA) Matrix',
  effective: '15/12/2026', ref: 'Operations/15/12/2026 · All Branches', pages: 4,
  pdf: 'docs/EXP-Expense-Approval-DOA-Matrix.pdf',
  status: 'PROPOSAL – subject to formal approval',
  proposal: true,
  audience: ['Branch Managers', 'Regional / Zonal Managers', 'Collections', 'Finance & Accounts', 'Infrastructure'],
  summary: 'Approval powers for interest waivers (substitution, non-prized and prized-paid chits), operational / administrative expenses, branch monthly expense limits, branch classification and deceased-claim settlement. The document says all provisions are subject to formal approval. Any expense not listed needs CBO or higher approval regardless of amount.',
  keyNumbers: [
    ['Unlisted expense', 'CBO or above, any amount'],
    ['Non-prized waiver', 'RM ₹10k (1×) · ZM ₹20k (2×) · CBO ₹50k (3×)'],
    ['Prized-paid waiver', 'Lower of % of interest or ₹ cap; once per chit'],
    ['Repairs', 'Up to ₹2,000 RM; above → prior sanction (Infra Head)'],
    ['Abnormal electricity', 'Bill > 120% of last-3-month average']
  ],
  sections: [
    { id: 'exp-0', num: 'Preamble', h: 'Scope & status', page: 2,
      says: 'Consolidates proposed approval powers, monetary limits, conditions and controls for interest waivers and branch / operational expenditure. All provisions subject to formal approval. Any expenditure not covered requires special approval from the CBO or higher, irrespective of amount.' },
    { id: 'exp-1', num: '1', h: 'Interest Waiver – Substitution Cases', page: 2,
      table: { head: ['#', 'When', 'Limit', 'Authority'], rows: [
        ['1', 'At the time of substitution enrolment', 'Up to interest due as on substitution date', 'Branch Manager'],
        ['2', 'Additional waiver within 30 days of enrolment', 'Up to instalment due at enrolment', 'Regional Manager'],
        ['3', 'Additional waiver within 45 days of enrolment', 'Up to instalment due at enrolment', 'Zonal Manager'],
        ['4', 'Additional waiver within 90 days of enrolment', 'Up to instalment due at enrolment', 'CBO']
      ] },
      means: 'When a new subscriber substitutes a defaulted / removed one, accrued interest can be waived to make the ticket attractive. Later waivers need higher authority.',
      discuss: 'Document notes "cumulative waiver treatment should be clarified before implementation".' },
    { id: 'exp-2', num: '2', h: 'Interest Waiver – Non-Prized Chits', page: 2,
      table: { head: ['Authority', 'Max per instance', 'Frequency per chit'], rows: [
        ['Regional Manager', '₹10,000', 'Once during tenure'], ['Zonal Manager', '₹20,000', 'Twice during tenure'], ['CBO', '₹50,000', 'Maximum thrice during tenure']
      ] },
      points: ['<b>Exclusion:</b> if payment was credited after working hours on the due date, the BM may reverse charges without further approval — only if the bank statement shows credit on or before the due date', 'Documented justification; monthly review'] },
    { id: 'exp-3', num: '3', h: 'Interest Waiver – Prized-Paid Chits', page: 2,
      table: { head: ['Authority', 'Max % of total interest', 'Ceiling for entire chit period'], rows: [
        ['Regional Manager', '10%', '₹10,000'], ['Zonal Manager', '20%', '₹20,000'], ['Head – Collections', '30%', '₹30,000'], ['CBO', '40%', '₹50,000']
      ] },
      points: ['Lower of the % amount and the ₹ ceiling applies', 'Customer must clear all outstanding overdues', 'Only <b>one</b> waiver instance per chit in its entire tenure', 'Same after-hours credit exclusion as non-prized'],
      example: 'Total interest ₹80,000. RM: 10% = ₹8,000 vs ₹10,000 → ₹8,000. ZM: 20% = ₹16,000. Head-Collections: ₹24,000. CBO: 40% = ₹32,000 vs ₹50,000 → ₹32,000.' },
    { id: 'exp-4', num: '4', h: 'Operational & Administrative Expense Approval Matrix', page: 3,
      table: { head: ['#', 'Expense head', 'Limit / eligibility', 'Authority'], rows: [
        ['1', 'Local travel / conveyance', 'Within Expense Manual limits', 'L1 Manager'],
        ['2', 'Local travel – deviation', 'Once a FY; lowest applicable slab', 'Zonal Manager'],
        ['3', 'Local travel – other deviations', 'Any other deviation / amount', 'CBO'],
        ['4', 'Premises rent', 'As per approved rental agreement', 'Branch Manager'],
        ['5', 'Rent escalation / landlord charges', 'As per contract or separately approved', 'Infrastructure Head'],
        ['6', 'Agent commission', 'Lower of agent agreement rate or MChit system amount; consult Accounts', 'Branch Manager'],
        ['7', 'Registration & filing – SRO', 'Government schedule', 'Branch Manager'],
        ['8', 'Registration & filing – misc.', 'Location rates; one-time CBO approval on RM & Zonal Head recommendation', 'Branch Manager'],
        ['9', 'Other Registrar-related misc.', 'Any other spend at any office', 'National Operation Head / CBO'],
        ['10', 'Postage & telegram', 'Actuals; BM records, monthly reconciliation, RM review', 'Branch Manager'],
        ['11', 'Electricity – normal', 'Actual billed amount', 'Branch Manager / Unit Head'],
        ['12', 'Electricity – abnormal', 'Bill > 120% of previous 3-month average', 'Zonal Manager'],
        ['13', 'Retainer fees', 'As per engagement letter', 'Zonal Manager'],
        ['14', 'Petty cash approval', 'RM reviews item-wise before approving', 'Regional Manager'],
        ['15', 'Infra-related expense', 'Any asset purchase > ₹1,000', 'Infrastructure Head'],
        ['16', 'Repairs & maintenance', 'Up to ₹2,000', 'Regional Manager'],
        ['17', 'Repairs & maintenance > ₹2,000', 'Prior sanction before procurement', 'Infrastructure Head']
      ] },
      note: 'Verified against the original PDF page 3.' },
    { id: 'exp-5', num: '5', h: 'Branch Category-wise Monthly Expense Limits', page: 3,
      says: 'Approval authority: Branch Manager. Amounts in ₹.',
      table: { head: ['Expense head', 'A', 'B', 'C', 'D', 'E'], rows: [
        ['Printing & stationery', '25,000', '20,000', '15,000', '10,000', '8,000'],
        ['Newspapers & periodicals', '500', '500', '0', '0', '0'],
        ['Other (tea/coffee, customer entertainment)', '3,000', '2,000', '1,500', '1,000', '500'],
        ['Total monthly ceiling', '28,500', '22,500', '16,500', '11,000', '8,500'],
        ['Petty cash replenishment limit', '25,000', '20,000', '15,000', '10,000', '5,000']
      ] },
      points: ['Limits are head-specific; cannot be transferred between heads without approval'],
      note: 'Verified against the original PDF page 3. Note: Petty cash limit in category E (₹5,000) is lower than its monthly ceiling (₹8,500).' },
    { id: 'exp-6', num: '6', h: 'Branch Classification – ATO at Start of FY', page: 3,
      table: { head: ['Category', 'Annual turnover (ATO)'], rows: [['A', 'Above ₹10 crore'], ['B', '₹5 crore to ₹10 crore'], ['C', 'Above ₹3 crore and below ₹5 crore'], ['D', '₹2 crore to ₹3 crore'], ['E', 'Below ₹2 crore']] },
      discuss: 'Document asks to clarify the boundary at exactly ₹3 crore (C says "above 3", D says "2 to 3"); also ₹5 crore and ₹10 crore boundaries.' },
    { id: 'exp-7', num: '7', h: 'Deceased Claim Settlement', page: 4,
      table: { head: ['Non-prized / Prized-unpaid (aggregate gross paid value)', 'Prized-paid (value of security released after clearing liability)', 'Authority'], rows: [
        ['Up to ₹2 lakh', 'Up to ₹20 lakh', 'Regional Credit Manager'],
        ['> ₹2 L to ₹10 L', '> ₹20 L to ₹100 L', 'National Credit Head'],
        ['Above ₹10 lakh', 'Above ₹100 lakh', 'Refer to HO – National Operation Head']
      ] },
      points: ['All levels: verification of required documents and compliance with the deceased-claim procedure', 'Physical enquiry and confirmation by Branch Manager or above is mandatory (stated for the higher slabs)'] },
    { id: 'exp-8', num: '8', h: 'General Delegation & Expense Control Guidelines', page: 4,
      points: ['Approve within limits; escalate beyond', '<b>No splitting</b> of bills to avoid limits', 'Delegation does not override budgets', 'Deviations need recorded justification and prior approval', 'Finance reports waivers, breaches, abnormal expenses and deviations monthly', 'No one approves their own expense', 'Configure ceilings and routing in systems where feasible', 'Matters beyond CBO / functional heads go to the CEO'],
      says: 'Recommendation: maintain separate Interest Waiver and Expense Approval schedules under a common Delegation & Deviation Control Framework.' }
  ],
  discussion: [
    'Formal approval of this matrix (marked as proposal).',
    'Cumulative treatment of substitution waivers.',
    'ATO boundaries at ₹3 Cr / ₹5 Cr / ₹10 Cr.',
    'Category E petty-cash limit (₹5,000) is below its monthly expense ceiling (₹8,500) — intended?',
    'Is Head – Collections (prized-paid waiver) also an authority for non-prized waivers?'
  ]
});
