/* Forms from "PDF- PrizeMoney Revamped w.e.f 01 Jan 2027.zip" — section-by-section explanations. */
window.PORTAL = window.PORTAL || { docs: [] };

PORTAL.formSeries = [
  { key: 'GN', title: 'KYC & Income checklist', desc: 'Applies to every party in every case.' },
  { key: 'PMMD', title: 'General / mandatory documents (PMMD)', desc: 'Used in every prize-money disbursement, whatever the security.' },
  { key: 'PMFD', title: 'Fixed Deposit security (PMFD)', desc: 'Used when an FD is created from prize money or an existing FD is pledged.' },
  { key: 'PMLI', title: 'Life Insurance security (PMLI)', desc: 'Used when an LI policy is assigned to the company.' },
  { key: 'PMMP', title: 'Property mortgage security (PMMP)', desc: 'Used for mortgage by deposit of title deeds (MODT).' },
  { key: 'PMPG', title: 'Personal Surety / Guarantee (PMPG)', desc: 'Used when personal guarantors cover the Future Liability.' },
  { key: 'PMSP', title: 'Securities – Demat shares (PMSP)', desc: 'Power of attorney over pledged securities.' }
];

function F(o) { o.type = 'form'; o.group = 'Forms'; o.pdf = 'docs/forms/' + o.code + '.pdf'; PORTAL.docs.push(o); }

F({ id: 'GN-2', code: 'GN-2', series: 'GN', title: 'KYC & Income Documentation (GN-2)', pages: 4,
  use: 'All cases', who: 'Branch collects; Credit verifies', securities: ['All'],
  summary: 'The master checklist of KYC and income documents. Same content as the Annexure in the Policy (pages 15–18). It is applied afresh to the subscriber and every guarantor, surety, property owner and third-party security holder. All documents must be self-attested.',
  sections: [
    { id: 'gn-a', h: 'Annexure A – KYC Documentation', means: 'Pick the customer type (Individual, Proprietorship, Partnership, LLP, Company, Trust, Society, Others) — this decides which KYC blocks apply.' },
    { id: 'gn-a1', h: 'A1 – Individual: Identity / Age Proof', points: ['Any one valid identity proof is mandatory', 'Aadhaar / proof of possession of Aadhaar, Passport, Voter ID, Driving Licence, NREGA job card, NPR letter, Birth / SSLC certificate', 'PAN card / Form 60 as applicable', 'Additional age proof if required'] },
    { id: 'gn-a2', h: 'A2 – Individual: Present Address Proof', points: ['Any one acceptable present-address proof is mandatory', 'Aadhaar, Passport, Voter ID, DL, NREGA card, NPR letter', 'Utility bill (electricity / water / gas / telephone / postpaid) not older than 2 months', 'Property / municipal tax receipt, pension order, employer accommodation letter, registered rent agreement'] },
    { id: 'gn-a3', h: 'A3 – Non-Individual: Identity / Constitution Proof', points: ['Entity / proprietor PAN — mandatory', 'GST, Udyam, Shops & Establishments / Trade licence', 'Certificate of incorporation, MoA & AoA, partnership deed, LLP agreement, trust deed / society bye-laws', 'Professional registration; board resolution / authorisation / PoA', 'KYC of proprietor / partners / signatories / beneficial owners / trustees — mandatory'] },
    { id: 'gn-a4', h: 'A4 – Non-Individual: Business Address Proof', points: ['At least one acceptable address proof', 'GST / Udyam / S&E certificate with address, MCA records, utility bill of premises, registered lease, property document / tax receipt, business bank statement, government licence'] },
    { id: 'gn-b', h: 'Annexure B – Income Documentation', means: 'Pick the income category (Government, Public Sector, Private Sector, Self-employed Professional, Business, Agricultural, Rental, Other, Non-Individual Entity). Income documents feed the FOIR calculation.' },
    { id: 'gn-b1', h: 'B1 – Salaried Employees', points: ['Mandatory: latest 3 months salary slips + 3 months salary-account bank statement', 'Salary certificate as alternative to slips (subject to verification)', 'Form 16, ITR, employment / service certificate, ID card, appointment letter, EPF statement as applicable'] },
    { id: 'gn-b2', h: 'B2 – Self-employed / Business / Professionals', points: ['Mandatory: ITR with computation (3 years), Balance Sheet & P&L (3 years), 6 months business bank statement', 'GST returns 12 months (if registered), GST / Udyam / S&E certificates, professional registration, partnership deed', 'CA income certificate, invoices, historical registrations as supporting proof'] },
    { id: 'gn-b3', h: 'B3 – Rental Income', points: ['Mandatory: valid rent / lease agreement, 6 months bank statement showing rent credits, property ownership document', 'ITR, rent receipts, property tax receipt as supporting'] },
    { id: 'gn-b4', h: 'B4 – Agricultural Income', points: ['Mandatory: land ownership / lease document, 12 months bank statement', 'Land tax receipt, agricultural income certificate, sale receipts, ITR, crop certificate as applicable'] },
    { id: 'gn-b5', h: 'B5 – Other Sources of Income', points: ['FD interest, dividend / investment statements, commission, consultancy fees, government income certificate, bank statement and ITR showing the income — subject to consistency and verification'] },
    { id: 'gn-b6', h: 'B6 – Non-Individual: Financial Documents', points: ['Mandatory: ITR, audited balance sheet and P&L (3 years each), 6 months bank statement, existing chit commitments', 'Loan schedule (if borrowings), cash-flow statement, GST returns, provisional financials, receivables / payables as applicable'] },
    { id: 'gn-b7', h: 'B7 – Existing Financial Commitments', points: ['<b>Credit bureau report — in all Personal Surety and MODT cases</b>', 'Existing chit instalment commitments — mandatory', 'Details of other financial commitments — mandatory declaration', 'Loan statements, credit-card statements, closure / NOC certificates', 'Spouse income & commitment documents — mandatory when spouse income is used in FOIR'] }
  ]
});

F({ id: 'PMMD-01', code: 'PMMD-01', series: 'PMMD', title: 'Prize Money Release Request & Security Offer Letter', pages: 2,
  use: 'All securities — first document of the case', who: 'Prized subscriber, addressed to the Branch Manager', securities: ['All'],
  summary: 'The subscriber\'s formal request to release the prize money, listing which securities and guarantors they offer to cover the Future Liability. It is the starting point of every case and also carries the credit-bureau consent.',
  sections: [
    { id: 'a', h: 'A. Chit, Auction & Liability Particulars', means: 'Chit no., chit value, auction date, bid / discount, prize money and Future Liability (FL). FL is the figure every later check is compared with.' },
    { id: 'b', h: 'B. Prize Money Deduction / Adjustment Instructions', means: 'The subscriber may ask the company to retain part of the prize money towards future instalments of this chit, or adjust amounts to other chits (listed with chit no., holder and amount). Balance paid by cheque or NEFT.' },
    { id: 'c', h: 'C. Liquid Securities Offered / Extended', means: 'One row per security: type, self or third-party, New or Existing (extension), issuer, reference no., security value, eligible value, USN value, free value and value to use now. For an existing security only the confirmed free value is used.' },
    { id: 'd', h: 'D. Personal Guarantors for the Uncovered Gap', means: 'If securities do not cover the full FL, up to 5 guarantors are proposed with PAN, profession, income, property and existing guarantee liability. Surety forms (PMPG-02) must be attached.' },
    { id: 'e', h: 'E. Final Security Coverage Summary', means: 'FL vs. fresh security + extended security = total security; the remaining gap and how much of it guarantors will cover.' },
    { id: 'e2', h: 'E. Request, Authorisation & Declaration', means: 'Subscriber requests release after documentation, appraisal and approval; confirms details are true; authorises the company to verify securities and obtain credit reports.' }
  ],
  discuss: 'Two sections are both labelled "E" in the form — renumber the second as "F".' });

F({ id: 'PMMD-02', code: 'PMMD-02', series: 'PMMD', title: 'Scrutiny Note & Final Check List', pages: 8,
  use: 'All securities — prepared before approval', who: 'Processing Officer → Branch Manager → Credit → Approving authority', securities: ['All'],
  summary: 'The internal control checklist that the case file must pass before disbursement. It records the prize particulars, applies the Security Calculator and Surety Matrix, and ticks every general, KYC, income and security-specific checkpoint, ending in a final certification and approval decision. The Policy lists it as "Surety Note"; the form itself is titled "Scrutiny Note".',
  sections: [
    { id: 'a', h: 'A. Prize Money and Subscriber Details', means: 'Basic chit, auction and subscriber information.' },
    { id: 'b', h: 'B. Security Finalisation and Coverage', means: 'Eligible value of each security (gold, LI, FD, BG, demat, chit pledge, mortgage, FL deduction) → total secured liability → surplus / shortfall / unsecured exposure.' },
    { id: 'c', h: 'C. General Documentation – Mandatory Checklist', points: ['PMMD-01 obtained and instructions verified; bureau consent obtained', 'PMMD-02 prepared and approved', 'PMMD-03 executed (or PMPG-01 for exclusively personal sureties)', 'PMMD-04, PMMD-05 (stamped), PMMD-06 where income proof unavailable, PMMD-08, PMMD-09', 'KYC, bank details, bureau checks; all signatures, stamping, witnessing and notarisation done'] },
    { id: 'd', h: 'D. KYC & Income Proof Verification (D1–D7)', means: 'Mirrors GN-2: identity, address, constitution and business-address proofs; salaried and business income documents; and what to do in absence of documentary income proof (PMMD-06).',
      discuss: 'PMMD-02 asks for 6 months salary bank statement, Form 16 for 3 years and 10 years business existence, whereas GN-2 / Policy say 3 months statement and 5 years business vintage.' },
    { id: 'e', h: 'E1–E8. Security-specific Checklists', points: ['E1 Personal Surety — Surety Calculator, PMPG-02, bureau consent per guarantor, FOIR, PMMD-07, PMPG-01 vs PMMD-03', 'E2 Life Insurance assignment', 'E3 Mortgage – MODT', 'E4 Bank Guarantee', 'E5 Gold', 'E6 Fixed Deposits — PMFD-01, PMFD-02 (two signed copies, one to bank), lien confirmation, PMFD-03 in advance', 'E7 Non-prized chit passbook pledge', 'E8 Demat securities / NCDs'] },
    { id: 'e9', h: 'E9. Future Liability Deduction', means: 'Checks that any amount retained from prize money towards future instalments is correctly reflected in PMMD-08. Notes that "Deposits with Group Companies" are excluded because "this security option is abandoned in the supplied matrix".' },
    { id: 'e10', h: 'E10. Disbursement Amount Validation', points: ['18 checks: chit amount, foreman\'s commission, auction discount, prize due (no double FC), GST on FC, stamp duty, verification / documentation / misc. / encumbrance charges', 'Instalments adjusted to other chits authorised', 'FD earmark, total deductions reconciled', 'Net prize money tallies with PMMD-08 and system; beneficiary name, account and IFSC verified'] },
    { id: 'f', h: 'F. Final Compliance and Disbursement Clearance', points: ['Eligibility and prize particulars verified', 'All documents obtained; security created and perfected', 'Entire secured liability covered', 'Legal, credit, FI and valuation reports satisfactory', 'Policy, FOIR and Surety Matrix complied; deviations approved', 'Net prize money independently checked; no unresolved critical deficiency', 'Table of pending documents / approved deviations with approval reference'] },
    { id: 'g', h: 'G. Final Certification and Approval', means: 'Outcome: Recommended for Disbursement / Hold – Pending Compliance / Rejected or Referred for Higher Approval / Waiting for condition fulfilment. Signed by Processing Officer, Branch Manager, Credit / Security Verification and Approving Authority. "No prize money shall be released solely on the basis of document collection."' }
  ],
  discuss: 'The form carries a draft note asking to confirm codes and reconcile checkpoints with the final forms and policy before implementation. Group Company deposit is called "abandoned" here but is still listed in Policy §5.1.' });

F({ id: 'PMMD-03', code: 'PMMD-03', series: 'PMMD', title: 'Agreement cum Guarantee – Combined', pages: 4,
  use: 'All secured / mixed-security cases (replaces PMPG-01 when securities are mixed)', who: 'Subscriber, every guarantor and every third-party security holder', securities: ['Gold', 'LI', 'BG', 'FD', 'Chit', 'Demat', 'Mortgage', 'Personal Surety (mixed)'],
  summary: 'The main legal contract. One document combines the loan / prize-money agreement, the security terms and the personal guarantee. Any third-party owner of a security must also sign as guarantor and is jointly and severally liable.',
  sections: [
    { id: 's1', h: '1. Parties and definitions', means: 'Defines Company, Subscriber (principal debtor), Guarantor, Security Holder, Securities (shares, FDs, BGs, gold, LI policies, other chits, property, etc.), Facility and Secured Obligations (future subscriptions, interest, charges, costs).' },
    { id: 's2', h: '2. Purpose, security and continuity', means: 'Can be signed before the auction and continues after prize money is paid without a fresh guarantee. Security continues until all dues are cleared and the company releases it in writing.' },
    { id: 's3', h: '3. Valuation and margin', means: 'The company decides eligibility, valuation and margin, may revalue, and may ask for additional security or payment of any shortfall.' },
    { id: 's4', h: '4. Repayment, default and enforcement', means: 'Default includes non-payment, margin shortfall, misrepresentation. If 3 instalments are overdue or any instalment is unpaid > 3 months, the company may, after notice (ordinarily 7 days; 1 day in a market-volatility emergency, subject to law incl. Sec. 176 Contract Act), realise securities and recover the whole outstanding including future subscriptions (subject to Sec. 32–33 Chit Funds Act).' },
    { id: 's5', h: '5. Continuing guarantee and indemnity', means: 'Guarantors are jointly and severally liable; the guarantee is continuing.' },
    { id: 's6', h: '6. Lien, set-off and appropriation', means: 'Company may set off and apply amounts held against dues.' },
    { id: 's7', h: '7. Security Holder undertakings', means: 'Owners keep securities free of other charges and complete pledge / assignment formalities.' },
    { id: 's8', h: '8. Policies and debt instruments', means: 'Specific terms for insurance policies, NCDs and similar instruments.' },
    { id: 's9', h: '9. Declarations and consent', means: 'Truth of information, credit-bureau consent and similar.' },
    { id: 's10', h: '10. Miscellaneous, notices and disputes', means: 'Notices, governing law and dispute resolution.' },
    { id: 'sch', h: 'Schedule A (Parties & Facility) · Schedule B (Securities) · Execution', means: 'Lists who signs and which securities are covered; execution and acknowledgement block.' }
  ] });

F({ id: 'PMMD-04', code: 'PMMD-04', series: 'PMMD', title: 'Subscriber Request, Chit Acknowledgement, Declaration & Undertaking', pages: 2,
  use: 'All securities', who: 'Prized subscriber', securities: ['All'],
  summary: 'A single set of subscriber declarations collected in every case.',
  sections: [
    { id: 'd1', h: '1. Chit Agreement Acknowledgement', means: 'Subscriber confirms receipt and understanding of the chit agreement.' },
    { id: 'd2', h: '2. Variation in Name, Signature & Personal Details', means: 'Any spelling, signature or address differences across documents relate to the same person; subscriber indemnifies the company against false declaration.' },
    { id: 'd3', h: '3. Delay in Prize Money Processing', means: 'Delay caused by the subscriber not providing documents, security or sureties is the subscriber\'s responsibility; no claim against the company.' },
    { id: 'd4', h: '4. Cheque Covering Letter', means: 'Security cheques of subscriber / guarantors listed. All cheques must be drawn in favour of "Muthoot Pappachan Chits (India) Pvt. Ltd."' },
    { id: 'd5', h: '5. Request for Deduction from Prize Money', means: 'Voluntary instruction to deduct amounts from the prize money and credit other chit accounts.' }
  ] });

F({ id: 'PMMD-05', code: 'PMMD-05', series: 'PMMD', title: 'Demand Promissory Note (DPN)', pages: 1,
  use: 'All securities', who: 'Subscriber and guarantors (executants), on revenue stamp', securities: ['All'],
  summary: 'An unconditional promise, jointly and severally, to pay the company on demand the stated sum with interest. Refers to the chit no., ticket no., chit amount and Future Liability. Must be stamped as applicable.',
  sections: [
    { id: 'p', h: 'Promise to pay', means: 'Executants promise to pay on demand the amount (normally the FL) with interest at the stated % p.a. from execution until payment.' },
    { id: 's', h: 'Details and signatures of executants', means: 'Name, address and signature (with stamp) of each executant, place and date.' }
  ],
  discuss: 'The interest rate field is blank in the template — who decides the rate?' });

F({ id: 'PMMD-06', code: 'PMMD-06', series: 'PMMD', title: 'Income Assessment Declaration Statement', pages: 1,
  use: 'Mortgage / Personal Surety, where income proof is unavailable or additional income is disclosed', who: 'Assessing official (Branch Manager or above) with applicant acknowledgement', securities: ['Mortgage', 'Personal Surety'],
  summary: 'Records an income estimate made by the Branch Manager (or above) through field verification, when documentary income proof is not available. Required for the DOA "Income-proof waiver" deviation (PS-8, L3 & above).',
  sections: [
    { id: 'i1', h: '1. Income Details', means: 'Tick salaried / business / professional / other and record estimated net monthly income for each.' },
    { id: 'i2', h: '2. Consolidated Income', means: 'Total assessed monthly net income (A+B+C+D) and annual (×12).' },
    { id: 'i3', h: '3. Source of Information & Field Verification', means: 'Who was met, where, when, mode (physical visit), references and observations.' },
    { id: 'i4', h: '4. Declaration & Signatures', means: 'Official certifies the estimate was made independently and in good faith; it is "an estimate, not documentary proof or automatic credit / surety approval".' }
  ] });

F({ id: 'PMMD-07', code: 'PMMD-07', series: 'PMMD', title: 'Prize Money Field Investigation Report', pages: 2,
  use: 'Mortgage and Personal Surety (also the property inspection report for MODT)', who: 'Field / verification officer; property inspection by BM or above', securities: ['Mortgage', 'Personal Surety'],
  summary: 'A manual field-visit report on the subscriber / guarantor covering residence, property, income and reputation, with GPS location and photographs.',
  sections: [
    { id: 'a', h: 'A. Basic Information', means: 'Relationship with subscriber and how long known.' },
    { id: 'b', h: 'B. Residential Verification', means: 'Own / rented / family, years at residence, type of locality, verified address.' },
    { id: 'c', h: 'C. Property & Asset Verification', means: 'Property type, ownership, estimated value, whether evidence verified.' },
    { id: 'd', h: 'D. Income, Occupation & Family', means: 'Occupation, business details, marital / spouse details, monthly income, other income, existing EMI, whether income evidence verified.' },
    { id: 'e', h: 'E. Field Officer Assessment', means: 'Identity physically verified, details match, local feedback, stability, financial capability, overall recommendation (Satisfactory / Unsatisfactory / Revisit), adverse findings.' },
    { id: 'f', h: 'F. Field Evidence & Authentication', means: 'GPS coordinates, visit date / time, residence and door-number photographs, officer declaration and signature.' }
  ] });

F({ id: 'PMMD-08', code: 'PMMD-08', series: 'PMMD', title: 'Payment Voucher', pages: 1,
  use: 'All securities — at disbursement', who: 'Subscriber signs (revenue stamp, 2 witnesses); office checks and passes for payment', securities: ['All'],
  summary: 'Calculates the net prize money and records the payment. Policy §4.4 requires the voucher date and the actual remittance date to be the same.',
  sections: [
    { id: 'a', h: 'A. Chit & Auction Particulars', means: 'Chit / group no., auction date, subscriber.' },
    { id: 'b', h: 'B. Prize Money Calculation & Deductions', means: 'Chit amount − foreman\'s commission − auction discount = Prize Money Due; less GST on FC, stamp duty, verification, documentation, misc., encumbrance charges, instalment on this chit and up to 5 other chits, out-of-pocket expenses, total GST = Net Prize Money Payable; less FD / investment as per mandate = Final Amount to be Transferred.',
      example: 'Illustrative only: Chit ₹10,00,000 − FC ₹50,000 − discount ₹2,00,000 = ₹7,50,000 prize due; less charges, GST and instalments → net payable.' },
    { id: 'c', h: 'C. Bank Account for Disbursement', means: 'Account holder, number, bank / branch, IFSC; cancelled cheque or passbook enclosed.' },
    { id: 'd', h: 'D. Subscriber Authorisation & Acknowledgement', means: 'Authorises payment after deductions; acknowledges receipt in full and final satisfaction on realisation.' },
    { id: 'o', h: 'For Office Use', means: 'Amount remitted, date of remittance, cheque / UTR no., checked by, passed for payment by.' }
  ] });

F({ id: 'PMMD-09', code: 'PMMD-09', series: 'PMMD', title: 'NOC / No Claim Certificate from Prized Paid Subscriber', pages: 2,
  use: 'All securities — after disbursement', who: 'Prized-paid subscriber, addressed to the Deputy Registrar / Registrar of Chits', securities: ['All'],
  summary: 'The subscriber confirms they accepted the prize money calculation and deductions as per the payment voucher and have no claim against the company. The file contains two copies of the certificate.',
  sections: [
    { id: 'n', h: 'Declarations 1–4', points: ['Became prized subscriber on the auction date', 'Verified and accepted the calculation and deductions per PMMD-08', 'No dispute or claim regarding calculation or settlement', 'Voluntary, full and final acceptance subject to chit agreement and law'] }
  ] });

F({ id: 'PMFD-01', code: 'PMFD-01', series: 'PMFD', title: 'Fixed Deposit Authorisation & Pledge Request', pages: 1,
  use: 'Fixed Deposit security', who: 'Subscriber; third-party FD holder where applicable', securities: ['FD'],
  summary: 'Chooses how an FD will secure the liability: Option A — create a new FD out of the prize money; Option B — pledge an existing FD.',
  sections: [
    { id: 's1', h: '1. Subscriber & Chit Details' },
    { id: 's2', h: '2. Nature of Request', points: ['Option A – creation of new FD from prize money', 'Option B – pledge of existing FD (own or third party)'] },
    { id: 's3', h: '3. Fixed Deposit Particulars', means: 'Bank / NBFC, FD no., amount, dates, holders and relationship.' },
    { id: 's4', h: '4. Authorisation & Declaration', points: ['FD subject to lien / pledge in favour of MPCIPL', 'No withdrawal, premature closure or transfer without MPCIPL consent', 'MPCIPL may enforce on default', 'Third-party holder voluntarily consents'] },
    { id: 's5', h: '5. Signatures' }
  ] });

F({ id: 'PMFD-02', code: 'PMFD-02', series: 'PMFD', title: 'FD Lien, Pledge & Payment Authorisation', pages: 2,
  use: 'Fixed Deposit security — addressed to the bank / NBFC', who: 'Depositor(s); endorsed by company; accepted by bank', securities: ['FD'],
  summary: 'The instruction to the bank / NBFC to mark a first-ranking lien in favour of the company. PMMD-02 requires two signed copies — one sent to the bank, one retained.',
  sections: [
    { id: 's1', h: '1. Depositor\'s Declaration & Irrevocable Instructions', points: ['Mark and keep a first-ranking lien on FD and interest', 'Block withdrawal, transfer, loan against FD, premature closure without MPCIPL release', 'Continue lien on renewal / rollover; notify before maturity', 'On MPCIPL invocation notice, encash and remit the amount demanded'] },
    { id: 's2', h: '2. MPCIPL Request & Undertaking', means: 'Company requests lien marking and undertakes to release on discharge.' },
    { id: 's3', h: '3. Bank / NBFC Acceptance and Lien Confirmation', means: 'Bank confirms lien marked — this confirmation is what the Policy requires before disbursement.' }
  ] });

F({ id: 'PMFD-03', code: 'PMFD-03', series: 'PMFD', title: 'FD Irrevocable Authorisation for Encashment & Direct Payment', pages: 1,
  use: 'Fixed Deposit security — kept for future invocation', who: 'FD holder(s), including third party / joint holders', securities: ['FD'],
  summary: 'Signed in advance and kept on file. On default, the company can instruct the bank to break the FD and pay the company directly, without further consent from the holder.',
  sections: [
    { id: 'c', h: 'Clauses 1–5', points: ['Bank may encash / prematurely close on authenticated instruction from MPCIPL', 'Holder accepts premature-closure interest, penalties and deductions; proceeds paid directly to MPCIPL', 'No withdrawal or revocation without MPCIPL consent', 'Payment to MPCIPL discharges the bank', 'Third-party / joint holders expressly consent'] }
  ],
  discuss: 'File name has typos ("rrevocable", "Enacashment").' });

F({ id: 'PMLI-01', code: 'PMLI-01', series: 'PMLI', title: 'LI Assignment Form and Notice of Assignment', pages: 2,
  use: 'Life Insurance security', who: 'Policyholder (assignor); company (assignee); 2 witnesses; insurer branch', securities: ['LI'],
  summary: 'Absolute assignment of a life insurance policy to the company, and the notice submitted to the insurer for registration. Policy §5.4(2) requires the insurer\'s confirmation of registration before disbursement.',
  sections: [
    { id: 's1', h: '1. Assignor / Policyholder Details', means: 'Name, PAN, address, policy no., life assured, plan, sum assured.' },
    { id: 's2', h: '2–3. Assignee & Assignee Bank Details', means: 'Muthoot Pappachan Chits (India) Pvt. Ltd., registered office and bank account for policy proceeds.' },
    { id: 's4', h: '4. Notice of Assignment', means: 'Assignment type: <b>Absolute Assignment</b>; consideration received; proof enclosed (endorsed policy or deed of assignment).' },
    { id: 's5', h: '5. Witnesses', means: 'Two witnesses confirm execution in their presence.' },
    { id: 's6', h: '6. Declaration' },
    { id: 's7', h: '7. Insurer\'s Branch Office Use & Acknowledgement Slip', means: 'Service request no., time stamp and staff signature — evidence that the insurer received the assignment.' }
  ] });

F({ id: 'PMMP-01', code: 'PMMP-01', series: 'PMMP', title: 'Memorandum Recording Deposit of Title Deeds (MODT)', pages: 2,
  use: 'Mortgage — fresh mortgage', who: 'Mortgagor(s) / depositor(s); company official', securities: ['Mortgage'],
  summary: 'Records, after the event, that the owners deposited the original title deeds with the company with the intention of creating security. Policy: used for every fresh mortgage, and also where an earlier MODT was unregistered (covering old + new liability).',
  sections: [
    { id: 'a', h: 'A. Mortgagor(s) / Depositor(s)' },
    { id: 'b', h: 'B. Chit and Deposit Particulars', points: ['Owners delivered the deeds on the actual deposit date', 'Intention at that time: deeds to be security for the chit liability', 'Memorandum only records the completed transaction', 'Property description for identification only'] },
    { id: 'sa', h: 'Schedule A – Description of Property' },
    { id: 'sb', h: 'Schedule B – Title Deeds Actually Deposited' },
    { id: 'c', h: 'C. Acknowledgement and Signatures' }
  ],
  discuss: 'Stamp duty / registration requirements differ by State — confirm per State before use (Policy §5.4(7)(xxii)).' });

F({ id: 'PMMP-02', code: 'PMMP-02', series: 'PMMP', title: 'Extension of Memorandum Recording Deposit of Title Deeds', pages: 2,
  use: 'Mortgage — extending an existing MODT to a new chit', who: 'Property owner(s); company official', securities: ['Mortgage'],
  summary: 'Used when a property already mortgaged to the company (deeds already in company custody) is extended to cover a new chit. Policy: only for an eligible extension, after checking existing liabilities and residual value.',
  sections: [
    { id: 'a', h: 'A. Property Owner(s) / Depositor(s)' },
    { id: 'b', h: 'B. Original Mortgage / Existing Security Particulars' },
    { id: 'c', h: 'C. New Chit Proposed to be Covered', means: 'New chit and additional secured amount.' },
    { id: 'd', h: 'D. Record and Confirmation', points: ['Original deeds remain with the company', 'Owners request the same property also secure the new chit', 'Owners confirm ownership and disclose any changes'] },
    { id: 'sch', h: 'Schedules A & B – Property and Original Deeds in Custody' },
    { id: 'e', h: 'E. Acknowledgement and Signatures' }
  ] });

F({ id: 'PMMP-03', code: 'PMMP-03', series: 'PMMP', title: 'Property Legal Verification & Clearance Report', pages: 2,
  use: 'Mortgage — internal legal clearance', who: 'Company Legal Officer', securities: ['Mortgage'],
  missing: true,
  summary: 'Per Policy §5.4(7)(vi) this is the internal legal verification & clearance report completed by the Legal Officer. <b>However, the PMMP-03 file supplied in the ZIP contains the text of PMMP-02 (Extension of MODT)</b> — the actual legal-verification template is not in the pack.',
  sections: [
    { id: 'x', h: 'Source defect', means: 'The PDF named PMMP-03 is a duplicate of PMMP-02. Until the correct template is supplied, the expected content can only be inferred from Policy §5.4(7): title chain, encumbrance certificate, CERSAI search, survey details reconciliation, land classification, building approvals, legal opinion and conditions.' }
  ],
  discuss: 'Obtain the correct PMMP-03 Legal Verification & Clearance Report template.' });

F({ id: 'PMPG-01', code: 'PMPG-01', series: 'PMPG', title: 'Guarantee Bond Agreement', pages: 3,
  use: 'Personal Surety ONLY when no other security is involved (otherwise PMMD-03 is used)', who: 'All guarantors', securities: ['Personal Surety'],
  summary: 'A standalone guarantee bond. Guarantors jointly and severally guarantee, on demand, all amounts due from the successful bidder, including interest, costs and losses.',
  sections: [
    { id: 'r', h: 'Recital', means: 'Company pays the prize money on the surety of the guarantors.' },
    { id: 't', h: 'Terms 1–14 (highlights)', points: ['1. Consideration and joint & several liability', '2. On-demand payment of all principal, interest, costs and losses', '4. Appropriation of payments received', '5. Account settlements bind the guarantors', '7. Guarantee revives if a payment is later refunded', '8. Continuing guarantee — not ended by guarantor except as stated', '9. Lien and set-off on guarantors\' money with the company', '11. Guarantee and indemnity remain enforceable', '13. Notices and demands', '14. Company records are evidence of the balance due'] },
    { id: 'g', h: 'Guarantor Details & Signatures' }
  ] });

F({ id: 'PMPG-02', code: 'PMPG-02', series: 'PMPG', title: 'Surety Form – Personal Surety Application & Declaration', pages: 3,
  use: 'Personal Surety (and any guarantor in mixed cases)', who: 'Subscriber + up to 5 guarantors; office for appraisal', securities: ['Personal Surety', 'Mortgage'],
  summary: 'Collects the personal, employment, income, business and property details of the subscriber and each guarantor side by side, with their declarations, bureau consent and the office credit appraisal.',
  sections: [
    { id: 'a', h: 'A. Personal, Identity & Contact Particulars' },
    { id: 'b', h: 'B. Employment and Income' },
    { id: 'c', h: 'C. Business / Professional Details' },
    { id: 'd', h: 'D. Property, Obligations & Other Disclosures' },
    { id: 'e', h: 'E. Subscriber\'s Offer and Undertaking', means: 'Subscriber requests release against the named guarantors and undertakes to pay all dues; acceptance subject to policy and approval.' },
    { id: 'f', h: 'F. Guarantors\' Declaration and Undertaking', means: 'Each guarantor confirms details, understands the chit, and agrees to be jointly and severally liable — supplementing (not replacing) PMMD-03 / DPN.' },
    { id: 'g', h: 'G. Joint Address Declaration and Verification Consent', means: 'Consent to verification and credit-bureau checks.' },
    { id: 'h', h: 'H. Signatures – All Parties' },
    { id: 'i', h: 'I–J. Office Use – Credit Appraisal & Document Checklist', means: 'Documents received per party type; proposed vs accepted surety count against the Surety Matrix.' }
  ] });

F({ id: 'PMSP-01', code: 'PMSP-01', series: 'PMSP', title: 'Continuing Irrevocable Power of Attorney', pages: 3,
  use: 'Demat shares (and other selected securities) — to be notarised', who: 'Each security holder (subscriber or guarantor)', securities: ['Demat – Shares'],
  summary: 'Appoints the company as attorney over the pledged securities, so it can invoke, sell, transfer and realise them on default. Supplementary to PMMD-03. Covers existing and future securities.',
  sections: [
    { id: 's1', h: '1. Parties and Linked Facility', means: 'Each grantor gives authority only over securities they own; third-party holders also sign PMMD-03 as guarantor.' },
    { id: 's2', h: '2. Appointment, Continuing Authority and Irrevocability', means: 'Continuing authority covering added / substituted / renewed securities; irrevocable to the extent recognised under Sec. 202 of the Contract Act.' },
    { id: 's3', h: '3. Specific Powers of the Attorney' },
    { id: 's4', h: '4. Future Securities, Additions and Substitutions' },
    { id: 's5', h: '5. Continuity of Guarantee and Changes in Guarantors' },
    { id: 's6', h: '6. Enforcement, Realisation and Appropriation' },
    { id: 's7', h: '7. Ratification, Limitations and Discharge' },
    { id: 'sch', h: 'Schedules A & B and Execution', means: 'Grantors and chit particulars; existing securities covered.' }
  ] });

/* Referenced by the policy but not in the ZIP */
PORTAL.missingForms = [
  { code: 'PMGP-01', title: 'Gold Security Application (Pledge Card)', note: 'Listed for Gold in the Policy forms table (p.5) but no file in the ZIP.' },
  { code: 'PMMP-03', title: 'Property Legal Verification & Clearance Report', note: 'File present but contains PMMP-02 text.' }
];
