/** Deeds & Agreements — service catalogue. Each entry gets its own detail page at /agreements/:slug. */
export const AGREEMENT_SECTIONS = [
  {
    id: 'property-land',
    title: 'Property & Land',
    sub: 'Agreements and deeds for buying, selling, renting or transferring property.',
    items: [
      { slug: 'rent-lease-agreement', title: 'Rent / Lease Agreement' },
      { slug: 'agreement-to-sell', title: 'Agreement to Sell' },
      { slug: 'sale-deed', title: 'Sale Deed' },
      { slug: 'gift-deed', title: 'Gift Deed' },
      { slug: 'commercial-lease-agreement', title: 'Commercial Lease Agreement' },
    ],
  },
  {
    id: 'business',
    title: 'Business Agreements',
    sub: 'Documents for partnerships, franchises, joint ventures and vendor relationships.',
    items: [
      { slug: 'partnership-llp-deed', title: 'Partnership / LLP Deed' },
      { slug: 'franchise-agreement', title: 'Franchise Agreement' },
      { slug: 'joint-venture-agreement', title: 'Joint Venture Agreement' },
      { slug: 'business-transfer-agreement', title: 'Business Transfer Agreement' },
      { slug: 'vendor-supply-agreement', title: 'Vendor / Supply Agreement' },
    ],
  },
  {
    id: 'personal',
    title: 'Personal & Investment',
    sub: 'Agreements for loans, confidentiality, shareholding and personal transactions.',
    items: [
      { slug: 'loan-agreement', title: 'Loan Agreement' },
      { slug: 'non-disclosure-agreement', title: 'Non-Disclosure Agreement' },
      { slug: 'shareholder-agreement', title: 'Shareholder Agreement' },
      { slug: 'startup-investment-agreement', title: 'Startup Investment Agreement' },
      { slug: 'vehicle-sale-agreement', title: 'Vehicle Sale Agreement' },
    ],
  },
]

export const ALL_AGREEMENTS = AGREEMENT_SECTIONS.flatMap(s => s.items.map(it => ({ ...it, sectionId: s.id, sectionTitle: s.title })))
export const agreementBySlug = slug => ALL_AGREEMENTS.find(a => a.slug === slug)

export const AGREEMENT_PRICING = {
  standard: { label: 'Standard', price: 899, docValue: 100 },
  upgraded: { label: 'Upgraded', price: 1499, docValue: 500 },
}

export const AGREEMENT_DOCUMENTS = [
  'PAN Card (both parties)',
  'Aadhaar Card (both parties)',
  'Passport-size photograph (both parties)',
  'Two witnesses’ ID proof, for physical signing',
  'If a party is a Company, LLP or Firm: Certificate of Incorporation, entity PAN, and the authorised signatory’s ID proof',
]

export const LD_WA = '918548854859'
export const waLink = title => `https://wa.me/${LD_WA}?text=${encodeURIComponent(`Hi, I need a ${title} drafted.`)}`

/** Overview copy, templated per agreement title. Kept as one shared template (not hardcoded per page)
 *  so wording stays consistent and is editable in one place. */
export const agreementOverview = title =>
  `A ${title.toLowerCase()} records the terms agreed between the parties in writing, so both sides have a clear, enforceable reference if a dispute arises later. Use it whenever you need the arrangement confirmed on paper, with a government e-Stamp, before either party acts on it.`

/** Purpose — why this document exists, distinct from the general overview above. */
export const agreementPurpose = title =>
  `The purpose of a ${title.toLowerCase()} is to set out, in writing, exactly what each party has agreed to — so neither side can later dispute the terms, timelines or obligations. It protects both parties and gives either one a legal basis to act if the other doesn't hold up their end.`

/** When to use — the practical trigger for needing this document. */
export const agreementWhenToUse = title =>
  `Get a ${title.toLowerCase()} drafted before any money changes hands or possession is handed over — ideally as soon as both parties have agreed on the key terms. Having it signed and e-Stamped upfront avoids disputes later and is often required to register, enforce, or produce the document as evidence.`

export const AGREEMENT_BENEFITS = [
  'Drafted by our documentation team, not a generic template generator',
  'Reviewed for accuracy before it is sent to you',
  'Printed on genuine Government e-Stamp paper',
  'Doorstep delivery of the signed original, if you choose it',
]

/** Key features — what the service itself includes, distinct from Benefits (why it helps you). */
export const AGREEMENT_FEATURES = [
  'Lawyer-reviewed clause library, not a generic online template',
  'Editable draft — request changes before it is finalised',
  'Correct Government e-Stamp duty applied for your state',
  'Digital copy delivered to your dashboard, with physical delivery optional',
]

/** Eligibility — who can use this service / what's needed to qualify, templated per agreement. */
export const agreementEligibility = title =>
  [
    `Both parties to the ${title.toLowerCase()} must be 18 years or older and legally competent to enter into a contract.`,
    'Valid government-issued ID (PAN and Aadhaar) is required for every named party.',
    'If a party is a company, LLP or firm, its Certificate of Incorporation and an authorised signatory are required.',
  ]

export const AGREEMENT_PROCESS = [
  ['Share your details', 'Tell us the parties, dates and terms over WhatsApp.'],
  ['We draft it', 'Our documentation team prepares the agreement for your review.'],
  ['You review it', 'Check every detail and request changes before anything is finalised.'],
  ['e-Stamp and delivery', 'We print it on e-Stamp paper and deliver it to your door, if chosen.'],
]

export const agreementFaqs = title => [
  [`Is this ${title.toLowerCase()} legally valid?`, 'Yes. Once printed on Government e-Stamp paper and signed by both parties, it is legally valid and admissible as evidence, the same as a physical stamp paper agreement.'],
  ['How long does drafting take?', 'Most agreements are drafted and ready for your review within 24 to 48 hours of sharing your details.'],
  ['Can I request changes after seeing the draft?', 'Yes. You review the full draft before it is finalised and can request changes at no extra cost.'],
]

/** Other items in the same sub-category, for "Related agreements" — excludes the current one. */
export const relatedAgreements = (slug, limit = 3) => {
  const current = agreementBySlug(slug)
  if (!current) return []
  const section = AGREEMENT_SECTIONS.find(s => s.id === current.sectionId)
  return (section?.items || []).filter(i => i.slug !== slug).slice(0, limit)
}

const B = '_______________'

/** Sample draft previews — clause-by-clause, matching the structure of a real rent/lease agreement.
 *  Blank fields are shown as underscores, exactly as a live draft preview would, until the order is paid for. */
export const DRAFT_PREVIEWS = {
  'rent-lease-agreement': {
    docTitle: 'RENT AGREEMENT (Residential Rent Agreement)',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Rent Agreement is made and executed on this ${B} at ${B}, ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `FIRST PARTY (LANDLORD): ${B}, son/daughter/spouse of ${B}, holding Aadhaar Card, residing at ${B}.`,
      `AND`,
      `SECOND PARTY (TENANT): ${B}, son/daughter/spouse of ${B}, holding Aadhaar Card, residing at ${B}.`,
    ],
    whereas: `WHEREAS the Landlord is the absolute owner and is in peaceful possession of the residential property situated at ${B}. The Landlord has agreed to let out the said premises to the Tenant exclusively for residential purposes, and the Tenant has agreed to take the said premises on rent upon the terms herein.`,
    clauses: [
      ['Monthly Rent', `The Tenant agrees to pay a monthly rent of ${B} to the Landlord, payable on or before the ${B} day of every calendar month, without demand or reminder, through any mutually agreed lawful mode of payment.`],
      ['Security Deposit', `The Tenant has paid a refundable security deposit of ${B} to the Landlord. The deposit is interest-free and shall be refunded at the time of vacating, after adjusting any lawful dues or damages.`],
      ['Duration of Tenancy', `This tenancy is granted for a fixed period of 11 months, commencing from ${B} and ending on ${B}, unless terminated earlier under this Agreement. Renewal requires the mutual written consent of both parties.`],
      ['Purpose of Tenancy', `The Tenant shall use the rented premises strictly for lawful residential purposes only, and shall not use the premises for any other purpose without the Landlord's prior written consent.`],
      ['Lock-in Period', `This Agreement carries no lock-in period; either party may terminate it per the Notice of Termination clause below.`],
      ['Utilities and Maintenance', `Electricity and water charges, and routine maintenance, are covered as agreed between the parties. The Tenant shall use all utilities responsibly.`],
      ['Possession', `The Landlord delivers peaceful and vacant possession of the premises to the Tenant on the commencement date. The Tenant confirms having inspected the premises and accepts its present condition.`],
      ['Alterations and Structural Changes', `The Tenant shall not make any permanent structural alteration without the Landlord's prior written consent, though reasonable temporary fixtures may be installed and removed on vacating.`],
      ['Subletting and Transfer', `The Tenant shall not sub-let, assign, transfer, or part with possession of the premises without the Landlord's prior written consent. Unauthorised subletting is a material breach entitling termination.`],
      ['Inspection of Premises', `The Landlord, or an authorised representative, may inspect the premises during reasonable hours with reasonable prior notice, to verify condition, carry out repairs, or comply with statutory requirements.`],
      ['Repairs and Maintenance', `The Tenant shall attend to minor day-to-day upkeep from ordinary use. Major structural repairs remain the Landlord's responsibility, unless caused by the Tenant's negligence or misuse.`],
      ['Damage to Property', `The Tenant shall exercise reasonable care and, in the event of damage caused by the Tenant, shall restore the premises or reimburse the actual cost of repairs. Normal wear and tear is excluded.`],
      ['Cleanliness and Peaceful Enjoyment', `The Tenant shall keep the premises in a clean, hygienic condition and shall not cause nuisance to neighbouring occupants. The Landlord shall ensure the Tenant's peaceful possession, subject to compliance with this Agreement.`],
      ['Illegal or Prohibited Activities', `The Tenant shall not use the premises for any unlawful or anti-social activity, nor store hazardous or prohibited substances except those ordinarily required for domestic use.`],
      ['Notice of Termination', `Either party may terminate this Agreement before expiry by giving the other party 30 days' prior written notice. During the notice period the Tenant shall continue paying rent and complying with all obligations.`],
      ['Default', `If the Tenant fails to pay rent on time, materially breaches any provision, or uses the premises unlawfully, the Landlord may take appropriate legal action, including termination. The Tenant may likewise seek lawful remedies if the Landlord defaults on their obligations.`],
      ['Renewal of Tenancy', `Upon expiry of the initial term, this Agreement may be renewed only by mutual written consent, on terms (including any revised rent) agreed between the parties at that time.`],
      ['Compliance with Laws', `The Tenant shall comply with all applicable central, state, municipal and local authority laws, rules and directions relating to the occupation and use of the premises.`],
      ['Indemnity', `The Tenant shall indemnify the Landlord against loss, damage or claim arising from a breach of this Agreement or unlawful acts by the Tenant. The Landlord shall similarly indemnify the Tenant against claims arising solely from defects in title.`],
      ['Governing Law and Jurisdiction', `This Agreement is governed by the applicable laws of ${B} and the Republic of India. Disputes are subject to the exclusive jurisdiction of the competent courts at ${B}.`],
      ['Entire Agreement', `This Agreement constitutes the complete understanding between the Landlord and the Tenant. No amendment is valid unless made in writing and accepted by both parties.`],
      ['Electronic Execution', `The parties agree that this Agreement may be executed electronically, with the same legal validity and enforceability as a manually signed Agreement, subject to applicable law.`],
      ['Declaration by the Landlord', `The Landlord declares that they are the lawful owner and in peaceful possession of the premises, have full legal authority to let it out, and that it is free from any encumbrance adversely affecting this tenancy.`],
      ['Declaration by the Tenant', `The Tenant declares that they have inspected the premises, found them suitable, and shall use them strictly for the stated purpose, pay the agreed rent, and peacefully hand over vacant possession on expiry or lawful termination.`],
      ['Severability', `If any provision of this Agreement is held invalid or unenforceable, the remaining provisions shall continue in full force and effect.`],
    ],
    execution: [
      `ELECTRONIC EXECUTION`,
      `FIRST PARTY (LANDLORD): ${B}`,
      `SECOND PARTY (TENANT): ${B}`,
    ],
  },
  'agreement-to-sell': {
    docTitle: 'AGREEMENT TO SELL (Immovable Property)',
    stampDocType: 'Agreement to Sell',
    stampPurpose: 'Sale consideration & conveyance terms for immovable property',
    firstPartyLabel: 'Vendor / Seller',
    secondPartyLabel: 'Vendee / Purchaser',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Agreement to Sell is made and executed on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `FIRST PARTY (SELLER / VENDOR): ${B}, son/daughter/spouse of ${B}, holding PAN ${B}, residing at ${B}.`,
      `AND`,
      `SECOND PARTY (PURCHASER / VENDEE): ${B}, son/daughter/spouse of ${B}, holding PAN ${B}, residing at ${B}.`,
    ],
    whereas: `WHEREAS the Seller is the absolute and lawful owner of the immovable property situated at ${B} ("Schedule Property"), and has agreed to sell, convey and transfer the Schedule Property to the Purchaser for the total sale consideration agreed herein, free from all encumbrances.`,
    clauses: [
      ['Total Sale Consideration', `The total sale consideration for the Schedule Property is fixed at ₹${B}, out of which the Purchaser has paid ₹${B} as earnest money / advance on execution of this Agreement.`],
      ['Balance Payment & Timeline', `The Purchaser shall pay the remaining balance of ₹${B} on or before ${B}, simultaneously with the execution and registration of the final Sale Deed.`],
      ['Title Verification & Encumbrances', `The Seller declares that the Schedule Property is free from mortgages, liens, attachments, litigation, or prior agreements, and agrees to furnish all original title deeds for inspection.`],
      ['Delivery of Possession', `Vacant and peaceful physical possession of the Schedule Property shall be handed over by the Seller to the Purchaser upon receipt of the full sale consideration and registration of the Sale Deed.`],
      ['Statutory Dues & Outgoings', `All property taxes, electricity, water charges, and society dues up to the date of registration shall be cleared by the Seller, and thereafter borne by the Purchaser.`],
      ['Default & Specific Performance', `If the Seller fails to complete the sale despite the Purchaser being ready and willing, the Purchaser may enforce specific performance or claim refund with damages. If the Purchaser defaults, the earnest amount may be adjusted as agreed.`],
      ['Governing Law & Jurisdiction', `This Agreement is governed by the laws of India, and disputes shall be subject to the competent courts at ${B}.`],
    ],
    execution: [
      `IN WITNESS WHEREOF, the parties have signed this Agreement to Sell on the date above.`,
      `FIRST PARTY (SELLER): ${B}`,
      `SECOND PARTY (PURCHASER): ${B}`,
    ],
  },
  'sale-deed': {
    docTitle: 'DEED OF ABSOLUTE SALE',
    stampDocType: 'Sale Deed',
    stampPurpose: 'Absolute conveyance and transfer of immovable property',
    firstPartyLabel: 'Vendor / Seller',
    secondPartyLabel: 'Vendee / Purchaser',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Deed of Absolute Sale is executed on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `VENDOR (SELLER): ${B}, holding PAN ${B} and Aadhaar ${B}, residing at ${B}.`,
      `AND`,
      `VENDEE (PURCHASER): ${B}, holding PAN ${B} and Aadhaar ${B}, residing at ${B}.`,
    ],
    whereas: `WHEREAS the Vendor is seized and possessed of all that piece and parcel of immovable property described in the Schedule hereunder ("Property"), and has agreed to sell and convey the Property absolutely and forever to the Vendee for the consideration mentioned herein.`,
    clauses: [
      ['Consideration & Receipt', `In consideration of ₹${B} paid in full by the Vendee to the Vendor (receipt whereof the Vendor hereby acknowledges), the Vendor hereby sells, conveys and transfers the Property unto the Vendee.`],
      ['Absolute Conveyance', `The Vendee shall hold, possess and enjoy the Property absolutely forever with full rights of ownership, alienation, and enjoyment without any interruption from the Vendor or any person claiming through the Vendor.`],
      ['Covenant of Clear Title', `The Vendor covenants that the Property is free from all prior sales, mortgages, charges, litigation, or encumbrances, and warrants full legal authority to convey the same.`],
      ['Handover of Original Deeds & Possession', `The Vendor has delivered peaceful vacant possession of the Property along with all available original title documents to the Vendee on execution hereof.`],
      ['Indemnity', `The Vendor agrees to keep the Vendee indemnified against any loss, claim or defect in title arising prior to the date of this Sale Deed.`],
      ['Mutation & Registration', `The Vendee shall be entitled to have the Property mutated in their name in all revenue, municipal and utility records on the strength of this registered Sale Deed.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Vendor and Vendee have set their hands in the presence of two witnesses.`,
      `VENDOR: ${B}`,
      `VENDEE: ${B}`,
    ],
  },
  'gift-deed': {
    docTitle: 'GIFT DEED',
    stampDocType: 'Gift Deed',
    stampPurpose: 'Voluntary transfer of property without monetary consideration',
    firstPartyLabel: 'Donor',
    secondPartyLabel: 'Donee',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Gift Deed is made and executed on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `DONOR: ${B}, son/daughter/spouse of ${B}, residing at ${B}.`,
      `AND`,
      `DONEE: ${B}, related to the Donor as ${B}, residing at ${B}.`,
    ],
    whereas: `WHEREAS the Donor is the absolute owner of the property described in the Schedule below and, out of natural love and affection towards the Donee, desires to gift and transfer the said property to the Donee voluntarily without any monetary consideration.`,
    clauses: [
      ['Voluntary Gift & Conveyance', `Out of natural love and affection, the Donor hereby voluntarily gifts, grants and transfers all right, title and interest in the Schedule Property unto the Donee absolutely and forever.`],
      ['No Monetary Consideration', `This transfer is made strictly out of love and affection without any money, exchange, or monetary consideration.`],
      ['Delivery & Acceptance of Possession', `The Donor has handed over possession of the Schedule Property to the Donee, and the Donee hereby accepts the gift with full ownership rights.`],
      ['Clear & Encumbrance-Free Title', `The Donor declares that the gifted property is self-acquired / lawfully owned and is free from any mortgage, attachment, or encumbrance.`],
      ['Irrevocability', `Upon execution, acceptance and registration in accordance with law, this Gift Deed shall be irrevocable and binding on the Donor and their legal heirs.`],
      ['Mutation & Records', `The Donee may apply for mutation in municipal, revenue and society records using this Gift Deed.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Donor and Donee have signed this Gift Deed.`,
      `DONOR: ${B}`,
      `DONEE (ACCEPTED): ${B}`,
    ],
  },
  'commercial-lease-agreement': {
    docTitle: 'COMMERCIAL LEASE AGREEMENT',
    stampDocType: 'Commercial Lease Agreement',
    stampPurpose: 'Lease of commercial office / retail premises',
    firstPartyLabel: 'Lessor (Owner)',
    secondPartyLabel: 'Lessee (Business Tenant)',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Commercial Lease Agreement is made on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `LESSOR: ${B}, having registered office / address at ${B}.`,
      `AND`,
      `LESSEE: ${B}, represented by authorised signatory ${B}, having address at ${B}.`,
    ],
    whereas: `WHEREAS the Lessor is the lawful owner of the commercial premises measuring ${B} sq. ft. situated at ${B} ("Demised Premises"), and has agreed to lease the same to the Lessee for commercial business operations on the terms below.`,
    clauses: [
      ['Lease Term & Lock-In', `The lease is granted for a term of ${B} years commencing from ${B}, with an initial lock-in period of ${B} months.`],
      ['Monthly Lease Rent & Escalation', `The Lessee shall pay a monthly rent of ₹${B} (+ applicable GST) on or before the ${B} day of each month, subject to an annual escalation of ${B}%.`],
      ['Interest-Free Security Deposit', `The Lessee has deposited ₹${B} as an interest-free refundable security deposit, refundable upon peaceful handover after adjusting unpaid dues or damages.`],
      ['Permitted Commercial Use & Fit-Outs', `The Demised Premises shall be used solely for lawful commercial / office activities of the Lessee. Any interior fit-outs shall follow building norms without structural alterations.`],
      ['Utilities, CAM & Taxes', `Electricity, water, internet and common area maintenance (CAM) charges shall be borne by the Lessee as billed; property tax shall remain the Lessor’s responsibility.`],
      ['Subletting & Assignment', `The Lessee shall not sub-lease, assign, or part with possession of the Demised Premises without the Lessor’s prior written consent.`],
      ['Termination & Handover', `Post lock-in, either party may terminate by serving ${B} months’ prior written notice. Upon expiry or termination, the Lessee shall restore and hand over peaceful possession.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Lessor and Lessee have executed this Commercial Lease Agreement.`,
      `LESSOR: ${B}`,
      `LESSEE: ${B}`,
    ],
  },
  'partnership-llp-deed': {
    docTitle: 'PARTNERSHIP / LLP DEED',
    stampDocType: 'Partnership / LLP Deed',
    stampPurpose: 'Constitution of Partnership Firm / LLP, capital & profit sharing',
    firstPartyLabel: 'First Partner',
    secondPartyLabel: 'Second Partner',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Deed of Partnership / LLP Agreement is made and executed on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `FIRST PARTNER: ${B}, son/daughter/spouse of ${B}, holding PAN ${B}, residing at ${B}.`,
      `AND`,
      `SECOND PARTNER: ${B}, son/daughter/spouse of ${B}, holding PAN ${B}, residing at ${B}.`,
    ],
    whereas: `WHEREAS the Partners have mutually agreed to carry on business in partnership / LLP under the name and style of "${B}" upon the terms, capital contributions, profit-sharing ratios, and governance conditions recorded in this Deed.`,
    clauses: [
      ['Name & Principal Place of Business', `The business shall be carried on under the name "${B}" with its principal office at ${B}, or such other place(s) as the Partners may mutually decide.`],
      ['Nature of Business', `The firm / LLP shall carry on the business of ${B}, along with all ancillary and incidental commercial activities permitted by law.`],
      ['Capital Contribution', `The initial capital of ₹${B} shall be contributed by the Partners in the agreed proportion: First Partner ₹${B} (${B}%) and Second Partner ₹${B} (${B}%).`],
      ['Profit & Loss Sharing Ratio', `The net profits and losses of the business, after statutory deductions and partner remuneration, shall be shared in the ratio of ${B}% and ${B}%.`],
      ['Management, Remuneration & Drawings', `Working Partners shall devote due time to the business and may draw monthly remuneration and interest on capital within limits prescribed under the Income Tax Act, 1961.`],
      ['Bank Account & Books of Account', `Bank accounts shall be opened in the firm / LLP name and operated jointly or as resolved by the Partners. Proper books of account shall be maintained and closed on 31st March every year.`],
      ['Admission, Retirement & Dissolution', `A new partner may be admitted only with mutual written consent. Any retiring partner shall give ${B} days’ notice, and accounts shall be settled up to the retirement date.`],
      ['Arbitration & Jurisdiction', `Disputes arising out of this Deed shall be referred to arbitration under the Arbitration and Conciliation Act, 1996, with seat at ${B}.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Partners have signed this Partnership / LLP Deed.`,
      `FIRST PARTNER: ${B}`,
      `SECOND PARTNER: ${B}`,
    ],
  },
  'franchise-agreement': {
    docTitle: 'FRANCHISE AGREEMENT',
    stampDocType: 'Franchise Agreement',
    stampPurpose: 'Grant of brand licence, territory rights & franchise operations',
    firstPartyLabel: 'Franchisor',
    secondPartyLabel: 'Franchisee',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Franchise Agreement is entered into on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `FRANCHISOR: ${B}, a company/entity incorporated under the laws of India, having its office at ${B}.`,
      `AND`,
      `FRANCHISEE: ${B}, having its business premises at ${B}.`,
    ],
    whereas: `WHEREAS the Franchisor owns proprietary trademarks, operational systems and brand goodwill under "${B}", and desires to grant the Franchisee a non-exclusive / territorial right to operate an outlet on the terms set forth herein.`,
    clauses: [
      ['Grant of Franchise & Territory', `The Franchisor grants the Franchisee the right to operate a franchised outlet at ${B} for a term of ${B} years under the Franchisor’s brand and operating standards.`],
      ['Franchise Fee & Ongoing Royalty', `The Franchisee shall pay a one-time non-refundable franchise fee of ₹${B} and a monthly royalty of ${B}% on gross sales, payable by the ${B} day of each month.`],
      ['Brand Standards & Intellectual Property', `The Franchisee acknowledges the Franchisor’s exclusive ownership of all trademarks, logos and SOPs, and shall strictly adhere to quality and branding guidelines.`],
      ['Training, Supply & Support', `The Franchisor shall provide initial staff training, launch guidance and approved vendor specifications; the Franchisee shall source designated items only from approved suppliers.`],
      ['Confidentiality & Non-Compete', `The Franchisee shall keep all manuals, recipes and business secrets strictly confidential and shall not operate a competing business during the term and for ${B} months thereafter.`],
      ['Termination & Post-Termination', `Upon expiry or material breach uncured within ${B} days’ notice, the Franchisee shall immediately cease using all brand marks and return confidential manuals.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the parties have executed this Franchise Agreement.`,
      `FRANCHISOR: ${B}`,
      `FRANCHISEE: ${B}`,
    ],
  },
  'joint-venture-agreement': {
    docTitle: 'JOINT VENTURE AGREEMENT',
    stampDocType: 'Joint Venture Agreement',
    stampPurpose: 'Strategic collaboration, contributions & profit sharing',
    firstPartyLabel: 'First Co-Venturer',
    secondPartyLabel: 'Second Co-Venturer',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Joint Venture Agreement is made on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `FIRST PARTY: ${B}, having its registered office at ${B}.`,
      `AND`,
      `SECOND PARTY: ${B}, having its registered office at ${B}.`,
    ],
    whereas: `WHEREAS both Parties wish to pool their respective resources, expertise and capital to jointly execute the project / business venture described as "${B}" ("Venture") on the terms recorded herein.`,
    clauses: [
      ['Scope & Objective of Venture', `The Parties agree to collaborate for ${B} with clearly defined operational, financial and technical responsibilities.`],
      ['Contributions & Ownership Split', `Each Party shall contribute capital, assets or expertise as scheduled, holding a ${B}% and ${B}% participating interest respectively.`],
      ['Governance & Decision Making', `Strategic decisions, budgets and new commitments above ₹${B} shall require mutual written approval of authorised representatives of both Parties.`],
      ['Revenue & Profit Distribution', `Project revenues shall first discharge approved Venture expenses and statutory taxes, with net profits distributed quarterly in the agreed sharing ratio.`],
      ['Intellectual Property & Confidentiality', `Pre-existing IP remains with its respective owner; jointly developed IP shall be owned as agreed. All commercial and technical data shall remain strictly confidential.`],
      ['Exit, Deadlock & Arbitration', `In case of deadlock or exit, the outgoing Party shall first offer its stake to the other Party at fair valuation. Unresolved disputes shall go to arbitration at ${B}.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Parties have signed this Joint Venture Agreement.`,
      `FIRST PARTY: ${B}`,
      `SECOND PARTY: ${B}`,
    ],
  },
  'business-transfer-agreement': {
    docTitle: 'BUSINESS TRANSFER AGREEMENT',
    stampDocType: 'Business Transfer Agreement',
    stampPurpose: 'Sale and transfer of business undertaking as a going concern',
    firstPartyLabel: 'Seller (Transferor)',
    secondPartyLabel: 'Buyer (Transferee)',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Business Transfer Agreement is executed on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `SELLER: ${B}, having its principal place of business at ${B}.`,
      `AND`,
      `BUYER: ${B}, having its registered office at ${B}.`,
    ],
    whereas: `WHEREAS the Seller is carrying on the business of "${B}" ("Business Undertaking") and has agreed to sell and transfer the Business Undertaking as a going concern to the Buyer for the lump-sum consideration agreed herein.`,
    clauses: [
      ['Transfer of Business Undertaking', `On the Closing Date (${B}), the Seller shall transfer to the Buyer the entire Business Undertaking including listed tangible assets, inventory, customer contracts, domain and brand goodwill.`],
      ['Purchase Consideration', `The Buyer shall pay a lump-sum consideration of ₹${B} as per the milestone schedule agreed between the Parties.`],
      ['Excluded Liabilities & Pre-Closing Dues', `All taxes, statutory dues, vendor payables and employee claims prior to the Closing Date shall be solely discharged by the Seller.`],
      ['Transition Support & Handover', `The Seller shall assist the Buyer for ${B} days post-closing to ensure smooth handover of client relationships, vendor accounts and statutory registrations.`],
      ['Non-Compete & Confidentiality', `For a period of ${B} years from Closing, the Seller shall not directly or indirectly solicit existing clients or engage in a competing business within ${B}.`],
      ['Indemnity & Governing Law', `The Seller indemnifies the Buyer against undisclosed pre-closing liabilities. Governed by Indian law with jurisdiction at ${B}.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Seller and Buyer have executed this Business Transfer Agreement.`,
      `SELLER: ${B}`,
      `BUYER: ${B}`,
    ],
  },
  'vendor-supply-agreement': {
    docTitle: 'VENDOR / SUPPLY AGREEMENT',
    stampDocType: 'Vendor / Supply Agreement',
    stampPurpose: 'Commercial supply of goods / services & SLA terms',
    firstPartyLabel: 'Buyer / Client',
    secondPartyLabel: 'Vendor / Supplier',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Vendor / Supply Agreement is made on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `COMPANY / BUYER: ${B}, having its office at ${B}.`,
      `AND`,
      `VENDOR / SUPPLIER: ${B}, having its place of business at ${B}.`,
    ],
    whereas: `WHEREAS the Company desires to procure goods / services described in Schedule A from the Vendor, and the Vendor has agreed to supply the same on the pricing, quality and delivery terms set out herein.`,
    clauses: [
      ['Scope of Supply & Purchase Orders', `The Vendor shall supply ${B} strictly against written Purchase Orders issued by the Company, adhering to agreed specifications and quantities.`],
      ['Delivery Timelines & Inspection', `Deliveries shall be completed within ${B} days of each Purchase Order. The Company reserves the right to inspect and reject non-conforming or defective goods.`],
      ['Pricing, Invoicing & Payment Terms', `Prices shall remain fixed as per Schedule A (+ applicable GST). Undisputed invoices shall be settled within ${B} days of delivery and acceptance.`],
      ['Warranties & Replacement', `The Vendor warrants that all supplied items are genuine, free from defects and compliant with applicable laws, and shall replace defective supplies at its own cost.`],
      ['Confidentiality & Indemnity', `Each Party shall protect the other’s proprietary pricing and business data. The Vendor indemnifies the Company against third-party IP or product defect claims.`],
      ['Term & Termination', `This Agreement remains valid for ${B} months and may be terminated by either Party with ${B} days’ written notice or immediately upon material breach.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Parties have executed this Vendor / Supply Agreement.`,
      `BUYER: ${B}`,
      `VENDOR: ${B}`,
    ],
  },
  'loan-agreement': {
    docTitle: 'LOAN AGREEMENT',
    stampDocType: 'Loan Agreement',
    stampPurpose: 'Advancement of principal loan, interest & repayment schedule',
    firstPartyLabel: 'Lender',
    secondPartyLabel: 'Borrower',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Loan Agreement is executed on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `LENDER: ${B}, holding PAN ${B}, residing / having office at ${B}.`,
      `AND`,
      `BORROWER: ${B}, holding PAN ${B}, residing / having office at ${B}.`,
    ],
    whereas: `WHEREAS the Borrower has approached the Lender for a loan of ₹${B} for ${B}, and the Lender has agreed to advance the said sum upon the repayment, interest and security terms recorded herein.`,
    clauses: [
      ['Principal Loan Amount & Disbursement', `The Lender agrees to lend and advance to the Borrower a principal sum of ₹${B} via bank transfer / cheque No. ${B} dated ${B}.`],
      ['Interest Rate', `The loan shall carry interest at ${B}% per annum (simple / reducing), calculated from the date of disbursement until full repayment.`],
      ['Repayment Schedule', `The Borrower shall repay the principal together with accrued interest in ${B} instalments of ₹${B} on or before the ${B} day of every month, or in full on or before ${B}.`],
      ['Prepayment', `The Borrower may prepay the whole or part of the outstanding principal before maturity without penalty upon ${B} days’ prior notice to the Lender.`],
      ['Event of Default', `Failure to pay any instalment within ${B} days of its due date shall constitute an Event of Default, entitling the Lender to recall the entire balance with default interest.`],
      ['Governing Law & Jurisdiction', `This Agreement is governed by Indian law and disputes are subject to the courts at ${B}.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Lender and Borrower have signed this Loan Agreement.`,
      `LENDER: ${B}`,
      `BORROWER: ${B}`,
    ],
  },
  'non-disclosure-agreement': {
    docTitle: 'NON-DISCLOSURE AGREEMENT (NDA)',
    stampDocType: 'Non-Disclosure Agreement',
    stampPurpose: 'Protection of confidential business, technical & client data',
    firstPartyLabel: 'Disclosing Party',
    secondPartyLabel: 'Receiving Party',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Non-Disclosure Agreement is made on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `DISCLOSING PARTY: ${B}, having its office / address at ${B}.`,
      `AND`,
      `RECEIVING PARTY: ${B}, having its office / address at ${B}.`,
    ],
    whereas: `WHEREAS the Parties are exploring a business relationship regarding "${B}", during which the Disclosing Party may share proprietary technical, commercial or financial information that must remain strictly confidential.`,
    clauses: [
      ['Definition of Confidential Information', `"Confidential Information" includes all non-public business plans, source code, pricing, client lists, financials, trade secrets and documents disclosed orally, visually or in writing.`],
      ['Exclusions', `Obligations shall not apply to information that becomes publicly available without breach, was lawfully known prior to disclosure, or is required to be disclosed by court order.`],
      ['Non-Use & Standard of Care', `The Receiving Party shall use Confidential Information solely for evaluating the Permitted Purpose and protect it with at least the same care it uses for its own confidential data.`],
      ['Term of Confidentiality', `Confidentiality obligations shall survive for a period of ${B} years from the date of disclosure or termination of discussions.`],
      ['Return or Destruction', `Upon written request or end of engagement, the Receiving Party shall promptly return or certify destruction of all copies of Confidential Information.`],
      ['Remedies & Jurisdiction', `The Disclosing Party may seek injunctive relief in addition to monetary damages for breach. Subject to courts at ${B}.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Parties have executed this Non-Disclosure Agreement.`,
      `DISCLOSING PARTY: ${B}`,
      `RECEIVING PARTY: ${B}`,
    ],
  },
  'shareholder-agreement': {
    docTitle: 'SHAREHOLDERS’ AGREEMENT',
    stampDocType: 'Shareholder Agreement',
    stampPurpose: 'Shareholder rights, governance, transfer restrictions & exit',
    firstPartyLabel: 'Company / Founders',
    secondPartyLabel: 'Shareholders',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Shareholders’ Agreement is executed on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `COMPANY & FOUNDER(S): ${B}, CIN ${B}, having registered office at ${B}.`,
      `AND`,
      `SHAREHOLDER(S): ${B}, holding ${B} equity shares, residing / office at ${B}.`,
    ],
    whereas: `WHEREAS the Parties hold equity shares in the Company and desire to record their mutual rights, board representation, reserved matters, share transfer restrictions and exit mechanisms in accordance with the Companies Act, 2013.`,
    clauses: [
      ['Shareholding & Capitalisation', `The issued and paid-up share capital of the Company is held in the proportions recorded in Schedule 1, and all future issuances shall follow pre-emptive rights.`],
      ['Board Governance & Reserved Matters', `The Board shall comprise ${B} directors. Key reserved matters including charter amendments, borrowing above ₹${B}, or sale of core assets require affirmative shareholder consent.`],
      ['Transfer Restrictions, ROFR & Tag-Along', `No Shareholder shall transfer shares without first offering them pro-rata to existing Shareholders (Right of First Refusal). Tag-along rights apply on majority exits.`],
      ['Founder Vesting & Non-Compete', `Founder shares shall vest over ${B} years. During shareholding and for ${B} months post-exit, Founders shall not engage in any competing business.`],
      ['Information & Audit Rights', `Shareholders shall receive quarterly financial statements, annual audited accounts and advance notice of general meetings.`],
      ['Deadlock & Arbitration', `Disputes or deadlocks unresolved within ${B} days shall be referred to arbitration under Indian law with seat at ${B}.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Parties have signed this Shareholders’ Agreement.`,
      `FOR THE COMPANY / FOUNDER: ${B}`,
      `SHAREHOLDER: ${B}`,
    ],
  },
  'startup-investment-agreement': {
    docTitle: 'STARTUP INVESTMENT AGREEMENT',
    stampDocType: 'Startup Investment Agreement',
    stampPurpose: 'Equity / seed capital subscription & investor covenants',
    firstPartyLabel: 'Startup Company',
    secondPartyLabel: 'Investor',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Startup Investment Agreement is executed on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `COMPANY & PROMOTERS: ${B}, CIN ${B}, having its registered office at ${B}.`,
      `AND`,
      `INVESTOR: ${B}, holding PAN ${B}, having address at ${B}.`,
    ],
    whereas: `WHEREAS the Company is engaged in developing "${B}" and the Investor has agreed to subscribe to securities of the Company for an aggregate investment of ₹${B} upon the terms and conditions herein.`,
    clauses: [
      ['Investment Amount & Instrument', `The Investor agrees to invest ₹${B} against allotment of ${B} equity / preference shares at a pre-money valuation of ₹${B}.`],
      ['Conditions Precedent & Closing', `Closing is subject to completion of due diligence, board/shareholder approvals and statutory filings (PAS-3) with the Registrar of Companies.`],
      ['Use of Proceeds', `The Company shall utilise the investment funds strictly toward product development, team expansion and approved working capital requirements.`],
      ['Investor Information & Anti-Dilution Rights', `The Company shall share monthly MIS and quarterly financials with the Investor, and grant pro-rata participation and standard anti-dilution protection.`],
      ['Founder Lock-In & Representations', `The Founders commit to full-time employment and a ${B}-year lock-in period, and warrant accurate disclosure of IP, cap table and liabilities.`],
      ['Governing Law & Arbitration', `Governed by the laws of India; disputes shall be resolved by arbitration seated at ${B}.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Parties have executed this Startup Investment Agreement.`,
      `COMPANY / PROMOTER: ${B}`,
      `INVESTOR: ${B}`,
    ],
  },
  'vehicle-sale-agreement': {
    docTitle: 'VEHICLE SALE AGREEMENT',
    stampDocType: 'Vehicle Sale Agreement',
    stampPurpose: 'Sale, delivery & RTO ownership transfer of motor vehicle',
    firstPartyLabel: 'Seller (Registered Owner)',
    secondPartyLabel: 'Buyer (Purchaser)',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This Vehicle Sale Agreement is made and executed on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `SELLER: ${B}, son/daughter/spouse of ${B}, holding Aadhaar ${B}, residing at ${B}.`,
      `AND`,
      `BUYER: ${B}, son/daughter/spouse of ${B}, holding Aadhaar ${B}, residing at ${B}.`,
    ],
    whereas: `WHEREAS the Seller is the registered owner of the motor vehicle bearing Registration No. ${B}, Make/Model ${B}, Chassis No. ${B}, Engine No. ${B} ("Vehicle"), and has agreed to sell the Vehicle to the Buyer for the price herein.`,
    clauses: [
      ['Vehicle Particulars & Sale Price', `The Seller agrees to sell the Vehicle for a total price of ₹${B}, paid by the Buyer via ${B} (receipt acknowledged by the Seller).`],
      ['Delivery of Vehicle & Documents', `The Seller has handed over physical possession of the Vehicle along with the original RC, valid Insurance Policy, PUC certificate and signed RTO Forms 29 & 30.`],
      ['RTO Ownership Transfer', `The Buyer undertakes to apply for transfer of registration at the concerned RTO within ${B} days from the date of delivery.`],
      ['Pre-Sale & Post-Sale Liabilities', `All traffic challans, accidents, taxes and liabilities prior to ${B} (time of delivery) shall be the Seller’s responsibility; all liabilities thereafter shall belong solely to the Buyer.`],
      ['Condition of Vehicle', `The Buyer confirms having inspected and test-driven the Vehicle and accepts it in its present "as-is, where-is" working condition.`],
      ['Governing Law', `This Agreement shall be governed by Indian law and subject to courts at ${B}.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Seller and Buyer have signed this Vehicle Sale Agreement.`,
      `SELLER: ${B}`,
      `BUYER: ${B}`,
    ],
  },
}

/** Fallback draft generator so any future agreement slug also displays a complete white-paper e-Stamp preview. */
export function getDraftPreview(agreement) {
  if (!agreement) return null
  if (DRAFT_PREVIEWS[agreement.slug]) return DRAFT_PREVIEWS[agreement.slug]
  const title = agreement.title
  return {
    docTitle: title.toUpperCase(),
    stampDocType: title,
    stampPurpose: `Execution of ${title}`,
    firstPartyLabel: 'First Party',
    secondPartyLabel: 'Second Party',
    intro: [
      `Executed on Government e-Stamp Paper — Certificate No.: ${B}`,
      `This ${title} is made and executed on this ${B} day of ${B}, at ${B}.`,
    ],
    parties: [
      `BETWEEN`,
      `FIRST PARTY: ${B}, holding PAN/Aadhaar ${B}, residing / having office at ${B}.`,
      `AND`,
      `SECOND PARTY: ${B}, holding PAN/Aadhaar ${B}, residing / having office at ${B}.`,
    ],
    whereas: `WHEREAS both Parties have mutually agreed to record their rights, obligations and commercial understanding in this ${title} upon the terms set out below.`,
    clauses: [
      ['Scope & Purpose', `The Parties hereby formalise the arrangement pertaining to ${B}, with each Party performing its obligations in good faith.`],
      ['Consideration & Timelines', `Any agreed consideration of ₹${B} and performance milestones shall be honoured within ${B} days as scheduled.`],
      ['Compliance & Governing Law', `Both Parties shall comply with applicable laws of India. Disputes shall be subject to competent courts at ${B}.`],
    ],
    execution: [
      `IN WITNESS WHEREOF the Parties have executed this ${title}.`,
      `FIRST PARTY: ${B}`,
      `SECOND PARTY: ${B}`,
    ],
  }
}
