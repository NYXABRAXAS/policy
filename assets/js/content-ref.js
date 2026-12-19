/* Cross-document reference data: glossary, security-wise forms (Policy p.5–6), process flow. */
window.PORTAL = window.PORTAL || { docs: [] };

PORTAL.glossary = [
  ['ATO', 'Annual Turnover of a branch at the beginning of the financial year; decides branch category A–E for expense limits.'],
  ['BG', 'Bank Guarantee. Accepted at 100% of face value from scheduled non-co-operative banks; valid ≥ 3 months beyond chit termination.'],
  ['BM / RM / RCM / ZM', 'Branch Manager (L1), Regional Manager (L2), Regional Credit Manager (L3), Zonal Manager (L4).'],
  ['CBO', 'Chief Business Officer (L5).'],
  ['CC3', 'A credit-bureau / customer-behaviour flag that requires one additional surety under negative scoring.'],
  ['CERSAI', 'Central Registry of Securitisation Asset Reconstruction and Security Interest of India — searched for existing charges on property.'],
  ['Clean liability', 'Part of the Future Liability not covered by any security. Allowed only for gold cases within DOA General items 5–7.'],
  ['Deviation', 'Any departure from a policy parameter. Needs approval at the DOA-listed level before disbursement.'],
  ['DOA', 'Delegation of Authority — who may approve what, and up to which limit.'],
  ['DP', 'Depository Participant. Its Pledge Confirmation Letter is required before disbursement against demat securities.'],
  ['DPN', 'Demand Promissory Note (PMMD-05).'],
  ['FC', 'Foreman\'s Commission — the company\'s commission on the chit (with GST, 5.9% of chit value is used in the chit-pledge formula).'],
  ['FL', 'Future Liability — instalments the prized subscriber still has to pay for the remaining chit tenure. All security coverage and DOA limits are measured against FL.'],
  ['FOIR', 'Fixed Obligation-to-Income Ratio = (existing EMI & chit obligations + proposed chit instalment) ÷ verified monthly income × 100. Bands: A ≤ 60%, B > 60–90%, C > 90%.'],
  ['FSV', 'Forced Sale Value — the value a property would fetch in a quick / distressed sale. Mortgage needs FSV ≥ 150% of FL.'],
  ['GN-2', 'KYC & Income Documentation checklist.'],
  ['MCSL / MFL', 'Muthoot Pappachan Group companies whose deposits / FDs are referred to in the policy.'],
  ['MODT', 'Mortgage by Deposit of Title Deeds (PMMP-01 / PMMP-02).'],
  ['MPCIPL / MPG', 'Muthoot Pappachan Chits (India) Pvt. Ltd. / Muthoot Pappachan Group.'],
  ['MRCL', 'A chit status mentioned in Policy §5.4(5); a chit under "MRCL-issued status" cannot be pledged.'],
  ['NCD', 'Non-Convertible Debenture — accepted only if issued by MPG group companies, at 100% face value.'],
  ['NM', 'Not Mandatory (in the Surety Matrix) — but collect wherever feasible.'],
  ['NIFTY 100', 'Index whose constituents are the only shares accepted as security (50% of 6-month average price).'],
  ['Prized-Unpaid / Prized-Paid', 'Subscriber who has won the auction but not yet been paid / has been paid.'],
  ['PRL', 'A legal-notice flag under negative scoring: only secured surety or two additional sureties.'],
  ['SB', 'Subscriber (the prized chit holder) in the Surety Matrix.'],
  ['SFMS', 'Structured Financial Messaging System — inter-bank channel used to verify bank guarantees.'],
  ['Straight-through case', 'A case meeting every policy parameter with no deviation; approved directly per DOA §1.'],
  ['Surety Ready Reckoner', 'Another name for the Surety Matrix (Policy §8.1).'],
  ['USN', 'Field in PMMD-01 security table (USN no. / USN value) for existing securities.']
];

/* Policy pages 5–6 — verified against the rendered pages */
PORTAL.generalForms7 = ['PMMD-01', 'PMMD-02', 'PMMD-03', 'PMMD-04', 'PMMD-05', 'PMMD-08', 'PMMD-09'];
PORTAL.generalForms9 = ['PMMD-01', 'PMMD-02', 'PMMD-03', 'PMMD-04', 'PMMD-05', 'PMMD-06*', 'PMMD-07', 'PMMD-08', 'PMMD-09'];
PORTAL.securityForms = [
  { sl: '1', sec: 'Gold', cat: 'Secured', kyc: 'GN-2', income: 'NA', general: 7, specific: ['PMGP-01 Gold Security Application (Pledge Card)'] },
  { sl: '2', sec: 'Life Insurance Policy', cat: 'Secured', kyc: 'GN-2', income: 'NA', general: 7, specific: ['PMLI-01'] },
  { sl: '3', sec: 'Bank Guarantee', cat: 'Secured', kyc: 'GN-2', income: 'NA', general: 7, specific: [] },
  { sl: '4', sec: 'Fixed Deposit', cat: 'Secured', kyc: 'GN-2', income: 'NA', general: 7, specific: ['PMFD-01', 'PMFD-02', 'PMFD-03'] },
  { sl: '5', sec: 'Chit Passbook Pledge', cat: 'Secured', kyc: 'GN-2', income: 'NA', general: 7, specific: [] },
  { sl: '6A', sec: 'Demat Pledge – NCD', cat: 'Secured', kyc: 'GN-2', income: 'NA', general: 7, specific: [] },
  { sl: '6B', sec: 'Demat Pledge – Shares', cat: 'Secured', kyc: 'GN-2', income: 'NA', general: 7, specific: ['PMSP-01 (notarised)'] },
  { sl: '7', sec: 'Mortgage', cat: 'Semi-Secured', kyc: 'GN-2', income: 'GN-2', general: 9, specific: ['PMMP-01', 'PMMP-02 (wherever applicable)', 'PMMP-03'] },
  { sl: '8', sec: 'Personal Surety', cat: 'Unsecured', kyc: 'GN-2', income: 'GN-2', general: 9, specific: ['PMPG-01 (only if no other security; else PMMD-03)', 'PMPG-02'] }
];

PORTAL.process = [
  { h: 'Auction won', d: 'Subscriber becomes Prized-Unpaid. FL is known.', ref: 'POL §1' },
  { h: 'Request & security offer', d: 'PMMD-01 with securities / guarantors; PMPG-02 for sureties.', ref: 'PMMD-01' },
  { h: 'Fresh KYC & income', d: 'GN-2 for every party; bureau checks.', ref: 'POL §3.1, GN-2' },
  { h: 'Repayment capacity', d: 'FOIR band; negative scoring.', ref: 'POL §4.1, §5.2' },
  { h: 'Security valuation & checks', d: 'Value each security; Surety Matrix; field & legal reports.', ref: 'POL §5.1, §5.4' },
  { h: 'Documentation', d: 'General + security-specific forms executed, stamped, notarised.', ref: 'POL §4.3' },
  { h: 'Scrutiny note', d: 'PMMD-02 completed and certified.', ref: 'PMMD-02' },
  { h: 'Deviation approval (if any)', d: 'At DOA §2 level, using the Deviation Request Format.', ref: 'DOA §2' },
  { h: 'Disbursement approval', d: 'At DOA §1 level based on FL & category.', ref: 'DOA §1' },
  { h: 'Payment', d: 'PMMD-08; voucher date = remittance date.', ref: 'POL §4.4' },
  { h: 'Closure & custody', d: 'PMMD-09 NOC; originals in dual custody.', ref: 'POL §6, PMMD-09' }
];
