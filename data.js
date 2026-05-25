// NC Realty Prep - Complete Study Data
// Sources: NCREC bulletins, NC General Statutes, NC Administrative Code, federal law references

const TOPICS = {
  nc: [
    { id: "nc_license_law", name: "NC License Law & NCREC", questions: "10-12", icon: "🏛️" },
    { id: "provisional_broker", name: "Provisional Broker Structure", questions: "3-4", icon: "📋" },
    { id: "working_with_agents", name: "Working With Real Estate Agents", questions: "4-5", icon: "🤝" },
    { id: "property_disclosures", name: "NC Property Disclosures", questions: "5-6", icon: "📝" },
    { id: "trust_accounts", name: "Trust Accounts", questions: "4-5", icon: "🏦" },
    { id: "coastal_regulations", name: "Coastal Regulations (CAMA)", questions: "3-4", icon: "🌊" }
  ],
  national: [
    { id: "property_ownership", name: "Property Rights & Ownership", questions: "9", icon: "🏠" },
    { id: "land_use", name: "Land Use Controls", questions: "8", icon: "🗺️" },
    { id: "valuation", name: "Valuation & Market Analysis", questions: "11", icon: "📊" },
    { id: "contracts_agency", name: "Contracts & Agency", questions: "16", icon: "📄" },
    { id: "financing", name: "Real Estate Financing", questions: "7", icon: "🏦" },
    { id: "practice", name: "Real Estate Practice & Fair Housing", questions: "14", icon: "💼" },
    { id: "disclosures", name: "Federal Disclosures", questions: "8", icon: "⚖️" },
    { id: "math", name: "Real Estate Math", questions: "7", icon: "🔢" }
  ]
};

// ============================================================
// TOPIC CONTENT - Textbook-level study material
// ============================================================
const TOPIC_CONTENT = {

  // ─── NC STATE TOPICS ─────────────────────────────────────
  nc_license_law: {
    sections: [
      {
        heading: "The NC Real Estate Commission (NCREC)",
        body: "The NCREC is a state agency created by the NC General Assembly to protect the public in real estate transactions. It has 9 members: 7 licensed brokers and 2 public members, all appointed by the Governor for 3-year terms. The Commission administers the Real Estate License Law (Chapter 93A of NC General Statutes) and adopts rules under Title 21, Chapter 58 of the NC Administrative Code.",
        terms: [
          { term: "Chapter 93A", def: "The NC Real Estate License Law statute governing all broker licensing and conduct." },
          { term: "Title 21, Ch. 58", def: "The NC Administrative Code section containing NCREC rules (has force of law)." },
          { term: "9 Commissioners", def: "7 licensed brokers + 2 public members, appointed by the Governor." }
        ],
        tip: "The Commission protects the PUBLIC, not brokers. Every rule interpretation flows from this principle."
      },
      {
        heading: "Who Needs a License",
        body: "Any person who, for compensation or valuable consideration, lists, sells, buys, auctions, or negotiates the purchase, sale, or exchange of real estate, or who leases or rents real property, must hold an active NC broker license. This includes property managers collecting rent. Exemptions exist for owners managing their own property, attorneys acting within their practice, and certain government employees.",
        terms: [
          { term: "Broker", def: "NC has ONE license level called 'broker.' There is no 'salesperson' license in NC." },
          { term: "Compensation", def: "Any valuable consideration — does not have to be money. A gift card or referral fee counts." },
          { term: "Exempt Parties", def: "Property owners, licensed attorneys (in scope of practice), salaried employees of owners (limited acts)." }
        ],
        warn: "NC does NOT have a 'salesperson' license. Everyone is a broker — either provisional or full."
      },
      {
        heading: "License Requirements",
        body: "To obtain a broker license: must be at least 18, a US citizen or lawful resident, complete 75 hours of approved pre-licensing education, pass the state and national exam (120 questions, 75% to pass), submit to a background check, and demonstrate good moral character. The license is initially issued as 'provisional broker' status.",
        terms: [
          { term: "75 Hours Pre-Licensing", def: "Required classroom or online education from an NCREC-approved school." },
          { term: "Background Check", def: "Criminal history review; certain felonies may disqualify an applicant." },
          { term: "Exam Format", def: "120 questions total: 80 national + 40 NC state. Need 75% on each section." }
        ]
      },
      {
        heading: "Grounds for Disciplinary Action",
        body: "The Commission can reprimand, suspend, or revoke a license for: making willful misrepresentations, making false promises likely to influence a transaction, pursuing a course of misrepresentation through agents or advertising, acting as an undisclosed dual agent, failing to account for or remit money belonging to others, paying a referral fee to an unlicensed person, violating any provision of the License Law or Commission rules, or demonstrating unworthiness to act as a broker.",
        terms: [
          { term: "Willful Misrepresentation", def: "Intentionally providing false information to influence a transaction." },
          { term: "Commingling", def: "Mixing client/trust funds with personal or business operating funds." },
          { term: "Unworthiness", def: "Broad catch-all: any conduct showing the broker is unfit to serve the public." }
        ],
        warn: "The Commission can discipline for conduct OUTSIDE of real estate if it demonstrates unworthiness (e.g., fraud conviction in another business)."
      }
    ]
  },

  provisional_broker: {
    sections: [
      {
        heading: "Provisional Broker Status",
        body: "Every new licensee in NC starts as a Provisional Broker (PB). A PB must be supervised by a Broker-in-Charge (BIC) at all times. The PB cannot operate independently, cannot be a BIC, and cannot supervise other brokers. The provisional status is removed after completing three 30-hour post-licensing courses within 18 months of initial licensure.",
        terms: [
          { term: "Provisional Broker (PB)", def: "Entry-level license status requiring BIC supervision for all brokerage activities." },
          { term: "Broker-in-Charge (BIC)", def: "A full broker designated to supervise provisional brokers and manage an office." },
          { term: "Post-Licensing", def: "Three 30-hour courses (90 hours total) that must be completed within 18 months." }
        ],
        warn: "If a PB fails to complete post-licensing within 18 months, the license goes INACTIVE — not revoked, but they cannot practice."
      },
      {
        heading: "BIC Supervision Requirements",
        body: "The BIC is personally responsible for ensuring the PB complies with License Law and Commission rules. The BIC must review all contracts, offers, and advertising. The BIC must be reasonably available to the PB. A BIC can supervise brokers at only ONE office location (though they may hold BIC status at multiple firms with Commission approval). The BIC must complete a 12-hour BIC course and take the annual BICUP continuing education course.",
        terms: [
          { term: "BIC Eligible", def: "Status allowing a broker to serve as BIC; requires 2 years full-time experience within prior 5 years + 12-hour BIC course." },
          { term: "Reasonable Availability", def: "BIC must be accessible for questions, review, and guidance — not just on paper." },
          { term: "One Office Rule", def: "A BIC can only be designated BIC at one office location per firm." }
        ],
        tip: "A BIC who fails to supervise can be disciplined even if the PB acted without the BIC's knowledge."
      },
      {
        heading: "Continuing Education (CE)",
        body: "All active brokers must complete 8 hours of CE annually by June 10. This includes a mandatory 4-hour update course (GENUP for regular brokers, BICUP for BIC/BIC-eligible) plus one 4-hour elective. Provisional brokers must also complete CE in addition to their post-licensing requirements. Failure to complete CE by June 10 results in the license becoming inactive on July 1.",
        terms: [
          { term: "8 Hours Annual CE", def: "4-hour update course + 4-hour elective, due by June 10 each year." },
          { term: "GENUP", def: "General Update Course — required for all brokers without BIC-Eligible status." },
          { term: "BICUP", def: "Broker-in-Charge Update Course — required for BICs and BIC-Eligible brokers." }
        ],
        warn: "CE and post-licensing are SEPARATE requirements. A PB must do BOTH during their first 18 months."
      }
    ]
  },

  working_with_agents: {
    sections: [
      {
        heading: "The WWREA Disclosure",
        body: "North Carolina requires brokers to provide the 'Working With Real Estate Agents' (WWREA) disclosure at first substantial contact with a prospective buyer or seller. First substantial contact occurs when the conversation moves beyond general factual information about properties and shifts to personal, financial, or confidential information. The disclosure explains the types of agency relationships available and helps consumers understand who represents them.",
        terms: [
          { term: "First Substantial Contact", def: "The point when discussion moves from general property info to personal/confidential matters." },
          { term: "WWREA Brochure", def: "Commission-published document explaining agency options; must be provided AND reviewed with consumer." },
          { term: "WWREAD Form", def: "Working With Real Estate Agents Disclosure form — mandatory since July 1, 2021." }
        ],
        warn: "Simply handing over the brochure is NOT enough. The broker must REVIEW the content with the consumer."
      },
      {
        heading: "Types of Agency in NC",
        body: "NC recognizes several agency relationships: Seller's Agent (listing agent represents seller), Buyer's Agent (represents buyer exclusively), Dual Agent (represents both parties with informed written consent), and Designated Agent (firm assigns individual brokers to represent each party separately in a dual agency situation). A broker may also act as a facilitator/transaction coordinator with no fiduciary duty to either party.",
        terms: [
          { term: "Seller's Agent", def: "Owes fiduciary duties to the seller; must still be honest with buyers about material facts." },
          { term: "Buyer's Agent", def: "Owes fiduciary duties to the buyer; represents buyer's interests in negotiations." },
          { term: "Dual Agency", def: "One broker represents both parties — requires written informed consent from BOTH parties." },
          { term: "Designated Agency", def: "Modified dual agency where the firm assigns separate individual brokers to each party." }
        ],
        tip: "In dual agency, the broker CANNOT advocate for either party's negotiating position or disclose confidential info of one party to the other."
      },
      {
        heading: "Fiduciary Duties",
        body: "An agent owes fiduciary duties to their client: Obedience (follow lawful instructions), Loyalty (put client's interests first), Disclosure (reveal all material information), Confidentiality (protect client's private information), Accounting (track all money/documents), and Reasonable Care/Diligence. Remember the acronym OLD CAR. Even when representing one party, a broker must still be honest and not misrepresent material facts to ANY party.",
        terms: [
          { term: "OLD CAR", def: "Obedience, Loyalty, Disclosure, Confidentiality, Accounting, Reasonable Care." },
          { term: "Material Fact", def: "Any fact that could affect a reasonable person's decision to buy, sell, or lease property." },
          { term: "Confidentiality Survives", def: "The duty of confidentiality continues even AFTER the agency relationship ends." }
        ],
        warn: "A broker must disclose material facts to ALL parties regardless of who they represent. This duty overrides confidentiality."
      },
      {
        heading: "Telephone & Electronic Contact Rules",
        body: "When first substantial contact occurs via telephone or email, the broker must transmit or mail the WWREA brochure within three days of that contact. At open houses, the listing agent represents the seller — but if a visitor begins sharing personal information, that triggers first substantial contact and the brochure must be provided immediately.",
        terms: [
          { term: "3-Day Rule", def: "If first contact is by phone/email, brochure must be sent within 3 days." },
          { term: "Open House Trigger", def: "Visitor sharing personal/financial info at an open house = first substantial contact." }
        ]
      }
    ]
  },

  property_disclosures: {
    sections: [
      {
        heading: "Residential Property & Owners' Association Disclosure (RPOADS)",
        body: "Under NC General Statute 47E, residential property owners must complete the Residential Property and Owners' Association Disclosure Statement and provide it to the buyer BEFORE an offer is made. The form covers structural issues, mechanical systems, water/sewer, environmental hazards, and HOA information. If the owner fails to provide it, the buyer may cancel the contract. Owners may choose to answer questions or check 'No Representation' for each item.",
        terms: [
          { term: "N.C.G.S. 47E", def: "The statute requiring residential property disclosure by sellers." },
          { term: "No Representation", def: "Owner chooses not to disclose — does NOT mean there are no problems." },
          { term: "Before Offer", def: "Disclosure must be provided to buyer BEFORE any offer to purchase is made." }
        ],
        warn: "Checking 'No Representation' does NOT relieve the seller of liability for fraud or willful concealment of known defects."
      },
      {
        heading: "Material Facts — Broker's Duty",
        body: "NC brokers must disclose all material facts they know or reasonably should know to ALL parties in a transaction, regardless of whom they represent. A material fact is any fact that could affect a reasonable person's decision to enter into a transaction or the price/terms they would accept. This duty is mandatory and cannot be waived — even if the seller instructs the broker not to disclose, the broker MUST disclose material facts.",
        terms: [
          { term: "Know or Reasonably Should Know", def: "Broker must exercise reasonable diligence — ignorance from laziness is no defense." },
          { term: "Cannot Be Waived", def: "Neither seller nor buyer can instruct a broker to withhold material facts." },
          { term: "All Parties", def: "Disclosure goes to buyers, sellers, landlords, AND tenants — everyone in the transaction." }
        ],
        tip: "If a broker discovers a material fact from an inspection report, they must disclose it to ALL parties — including the other side."
      },
      {
        heading: "What Constitutes a Material Fact",
        body: "Material facts include but are not limited to: structural defects, water damage, mold, pest infestations, environmental contamination, zoning violations, pending assessments, boundary disputes, deaths on property (if asked), sex offender proximity (if asked), planned road construction nearby, and any fact that would affect property value or desirability. NC does NOT require disclosure of stigmatizing events (murder, suicide, haunting) unless directly asked.",
        terms: [
          { term: "Latent Defect", def: "A hidden defect not discoverable by ordinary inspection — must be disclosed if known." },
          { term: "Patent Defect", def: "A visible/obvious defect — buyer is expected to notice these themselves." },
          { term: "Stigmatized Property", def: "Property where an event occurred that may psychologically impact value (murder, etc.)." }
        ]
      },
      {
        heading: "Mineral & Oil/Gas Rights Disclosure",
        body: "NC requires disclosure if mineral rights, oil/gas rights, or other subsurface rights have been severed from the surface rights. The Mineral and Oil and Gas Rights Mandatory Disclosure Statement must be provided if the seller knows that such rights do not transfer with the property. This is separate from the RPOADS.",
        terms: [
          { term: "Severed Rights", def: "When subsurface mineral/oil/gas rights are owned separately from the surface property." },
          { term: "Separate Disclosure", def: "This is a standalone form, not part of the standard property disclosure." }
        ]
      }
    ]
  },

  trust_accounts: {
    sections: [
      {
        heading: "Trust Account Basics",
        body: "A trust account (also called escrow account) holds money belonging to others — primarily earnest money deposits, tenant security deposits, and rents collected for property owners. NC Rule 58A .0116 governs trust account handling. The account must be a demand deposit account (checking) at an FDIC-insured bank in NC, allowing full withdrawal without prior notice or penalty. The account must be labeled as a 'trust' or 'escrow' account.",
        terms: [
          { term: "Trust Account", def: "A separate bank account holding funds belonging to clients or third parties." },
          { term: "Demand Deposit", def: "Must be a checking account — not savings, CD, or money market." },
          { term: "FDIC Insured", def: "Must be at a federally insured depository institution located in NC." }
        ],
        warn: "NEVER put trust money in a savings account, CD, or money market — it must be immediately accessible without penalty."
      },
      {
        heading: "Deposit Timing Rules",
        body: "Earnest money received in connection with a pending offer must be deposited no later than 3 banking days after acceptance of the offer. If the broker receives cash (currency), it must be deposited by the end of the next banking day. Tenant security deposits must be deposited within 3 banking days of receipt. The date of acceptance must be noted in the purchase agreement.",
        terms: [
          { term: "3 Banking Days", def: "Earnest money (non-cash) must be deposited within 3 banking days of contract acceptance." },
          { term: "Next Banking Day", def: "Cash (currency) must be deposited by end of the NEXT banking day after receipt." },
          { term: "Banking Day", def: "A day the bank is open for business — excludes weekends and bank holidays." }
        ],
        tip: "The 3-day clock starts at ACCEPTANCE of the offer, not when the broker receives the check."
      },
      {
        heading: "Commingling & Conversion",
        body: "Commingling is mixing trust funds with personal or business operating funds — it is strictly prohibited. Conversion is using trust funds for personal benefit — this is both a License Law violation and potentially criminal theft. A broker may keep up to $100 of personal funds in the trust account to cover bank service charges, but no more. The BIC is responsible for trust account management at their office.",
        terms: [
          { term: "Commingling", def: "Illegally mixing client funds with broker's own money in any account." },
          { term: "Conversion", def: "Using client trust funds for personal purposes — potential criminal offense." },
          { term: "$100 Allowance", def: "Broker may maintain up to $100 of personal funds to cover bank fees only." }
        ],
        warn: "Even accidentally depositing a commission check into the trust account is commingling. Remove it immediately and document the error."
      },
      {
        heading: "Record Keeping & Reconciliation",
        body: "The broker must maintain a journal (recording all deposits and disbursements), individual ledger sheets for each transaction or property owner, and perform a monthly trial balance reconciliation comparing the bank statement to the ledger totals. Records must be kept for 3 years. The Commission may audit trust accounts at any time without prior notice.",
        terms: [
          { term: "Monthly Reconciliation", def: "Required comparison of bank balance to ledger totals — must be done every month." },
          { term: "3-Year Retention", def: "All trust account records must be maintained for at least 3 years." },
          { term: "Audit Without Notice", def: "NCREC can audit trust accounts at any time — no advance warning required." }
        ]
      }
    ]
  },

  coastal_regulations: {
    sections: [
      {
        heading: "Coastal Area Management Act (CAMA)",
        body: "CAMA was enacted in 1974 to establish a cooperative program of coastal area management between local and state governments. It applies to the 20 coastal counties of NC. The Coastal Resources Commission (CRC) designates Areas of Environmental Concern (AECs) and sets development standards. Any development within an AEC requires a CAMA permit. Local governments handle land use planning while the state establishes AECs.",
        terms: [
          { term: "CAMA", def: "Coastal Area Management Act (1974) — governs development in NC's 20 coastal counties." },
          { term: "CRC", def: "Coastal Resources Commission — designates AECs and adopts development rules." },
          { term: "AEC", def: "Area of Environmental Concern — sensitive areas requiring CAMA permits for development." },
          { term: "20 Counties", def: "CAMA applies only to NC's 20 designated coastal counties." }
        ]
      },
      {
        heading: "Oceanfront Setback Rules",
        body: "The standard oceanfront construction setback is a minimum of 60 feet from the first stable line of natural vegetation. For larger structures, the setback is calculated using the erosion rate multiplied by 30 (years). If a structure is within the setback zone, it is 'non-conforming' — repairs up to 50% of the structure's value are allowed, but if damage exceeds 50%, the structure cannot be rebuilt unless it meets current setback requirements.",
        terms: [
          { term: "60-Foot Minimum", def: "Standard minimum setback from first stable line of vegetation on the oceanfront." },
          { term: "Erosion Rate × 30", def: "For larger structures, setback = local annual erosion rate multiplied by 30 years." },
          { term: "50% Rule", def: "Non-conforming structures damaged beyond 50% of value cannot be rebuilt in the setback zone." },
          { term: "First Stable Vegetation Line", def: "The measurement point for oceanfront setbacks — where permanent vegetation begins." }
        ],
        warn: "Buyers of oceanfront property must understand that non-conforming structures may NOT be rebuildable after a major storm."
      },
      {
        heading: "CAMA Permits",
        body: "Two types of CAMA permits exist: Minor permits (for single-family homes and projects under 60,000 sq ft that don't involve dredging/filling) are issued by local permit officers. Major permits (for larger projects, multi-family, commercial, or projects involving dredging/filling in coastal waters) are issued by the Division of Coastal Management (DCM). Violations can result in fines up to $10,000 for major development violations and $1,000 for minor violations.",
        terms: [
          { term: "Minor Permit", def: "Issued locally for single-family homes and small projects (under 60,000 sq ft)." },
          { term: "Major Permit", def: "Issued by DCM for larger/commercial projects or those involving dredging/filling." },
          { term: "Penalty — Major", def: "Up to $10,000 fine for major development violations." },
          { term: "Penalty — Minor", def: "Up to $1,000 fine for minor development violations." }
        ],
        tip: "Real estate brokers selling coastal property should verify CAMA permit status and setback compliance before listing."
      }
    ]
  },

  // ─── NATIONAL TOPICS ───────────────────────────────────────
  property_ownership: {
    sections: [
      {
        heading: "Bundle of Rights",
        body: "Property ownership is described as a 'bundle of rights' — the legal rights attached to ownership of real property. These include the right to possess, use, enjoy, exclude others, and dispose of (sell, lease, will, or abandon) the property. These rights can be separated and transferred individually (e.g., leasing transfers possession but not ownership).",
        terms: [
          { term: "Bundle of Rights", def: "Possession, Use, Enjoyment, Exclusion, and Disposition — the five rights of ownership." },
          { term: "Real Property", def: "Land, anything permanently attached to it, and the rights associated with ownership." },
          { term: "Personal Property", def: "Movable items not permanently attached to land (also called chattels)." }
        ]
      },
      {
        heading: "Freehold Estates",
        body: "Freehold estates are ownership interests of indefinite duration. Fee Simple Absolute is the highest form — complete ownership with no conditions or limitations, inheritable and of infinite duration. Fee Simple Defeasible has conditions attached: Determinable (automatically ends if condition is violated — uses 'so long as' language) and Subject to Condition Subsequent (grantor must take action to reclaim — uses 'but if' language). Life Estate lasts only for the lifetime of a designated person.",
        terms: [
          { term: "Fee Simple Absolute", def: "Highest form of ownership — no conditions, infinite duration, fully inheritable." },
          { term: "Fee Simple Determinable", def: "Ownership that automatically reverts if a condition is violated ('so long as')." },
          { term: "Fee Simple Subject to Condition Subsequent", def: "Ownership where grantor has right to reclaim if condition violated ('but if')." },
          { term: "Life Estate", def: "Ownership lasting only for the lifetime of a named person (life tenant)." },
          { term: "Remainder Interest", def: "The future interest held by a third party who receives property after a life estate ends." },
          { term: "Reversion", def: "Property returns to the original grantor (or heirs) after a life estate ends." }
        ],
        tip: "Key exam distinction: Determinable = AUTOMATIC reversion. Condition Subsequent = grantor must ACT to reclaim."
      },
      {
        heading: "Leasehold Estates",
        body: "Leasehold estates (less-than-freehold) give possession but not ownership. Estate for Years has a definite start and end date (no notice needed to terminate). Periodic Estate (month-to-month, year-to-year) auto-renews until proper notice is given. Estate at Will has no fixed term and can be terminated by either party. Estate at Sufferance occurs when a tenant stays after the lease expires without permission (holdover tenant).",
        terms: [
          { term: "Estate for Years", def: "Fixed-term lease with definite beginning and end — terminates automatically." },
          { term: "Periodic Estate", def: "Auto-renewing lease (month-to-month) requiring notice to terminate." },
          { term: "Estate at Will", def: "No fixed term — either party can terminate at any time." },
          { term: "Estate at Sufferance", def: "Holdover tenant — remains after lease expires without landlord's consent." }
        ]
      },
      {
        heading: "Forms of Co-Ownership",
        body: "Tenancy in Common: each owner has an undivided interest (can be unequal shares), can sell/will their share independently, no right of survivorship. Joint Tenancy: equal shares, right of survivorship (deceased owner's share passes to surviving owners), requires four unities (TTIP: Time, Title, Interest, Possession). Tenancy by the Entirety: only for married couples, right of survivorship, neither spouse can sell without the other's consent. In NC, married couples are presumed to hold as tenants by the entirety.",
        terms: [
          { term: "Tenancy in Common", def: "Default co-ownership — unequal shares allowed, no survivorship, freely transferable." },
          { term: "Joint Tenancy", def: "Equal shares with right of survivorship — requires TTIP unities." },
          { term: "Tenancy by the Entirety", def: "Married couples only — survivorship, neither can convey without the other." },
          { term: "TTIP", def: "Four unities required for joint tenancy: Time, Title, Interest, Possession." }
        ],
        warn: "In NC, if a deed to a married couple doesn't specify, the law PRESUMES tenancy by the entirety."
      }
    ]
  },

  land_use: {
    sections: [
      {
        heading: "Government Powers (PETE)",
        body: "Government has four powers that limit private property rights, remembered by the acronym PETE: Police Power (zoning, building codes, environmental regulations — no compensation required), Eminent Domain (government takes private property for public use — MUST pay just compensation), Taxation (property taxes, special assessments), and Escheat (property reverts to state if owner dies with no will and no heirs).",
        terms: [
          { term: "Police Power", def: "Government regulation for public health/safety/welfare — NO compensation to owner." },
          { term: "Eminent Domain", def: "Government takes property for public use — MUST pay just compensation (5th Amendment)." },
          { term: "Condemnation", def: "The legal process by which eminent domain is exercised." },
          { term: "Taxation", def: "Government power to levy property taxes and special assessments." },
          { term: "Escheat", def: "Property reverts to the state when owner dies intestate with no heirs." }
        ],
        tip: "Key distinction: Police power = NO compensation. Eminent domain = MUST compensate. Both limit property rights."
      },
      {
        heading: "Zoning",
        body: "Zoning is the primary exercise of police power over land use. Municipalities divide land into districts (residential, commercial, industrial, agricultural) and regulate what can be built and how property can be used. Zoning controls: use (what activities are allowed), height, setbacks, lot coverage, density, and parking. Zoning does NOT apply retroactively — existing non-conforming uses are 'grandfathered' in.",
        terms: [
          { term: "Non-Conforming Use", def: "A legal use that existed before zoning changed — grandfathered in, but cannot be expanded." },
          { term: "Variance", def: "Permission to deviate from zoning rules due to unique hardship — granted by Board of Adjustment." },
          { term: "Special Use Permit", def: "Permission for a use not normally allowed in a zone but compatible with conditions (e.g., church in residential)." },
          { term: "Spot Zoning", def: "Rezoning a small parcel inconsistently with surrounding area — generally illegal." }
        ]
      },
      {
        heading: "Private Land Use Controls",
        body: "Private restrictions include: Deed Restrictions/Covenants (limitations placed in a deed that run with the land), CC&Rs (Covenants, Conditions & Restrictions in subdivisions/HOAs), and Easements (right to use another's land for a specific purpose). Private restrictions can be MORE restrictive than zoning but never LESS restrictive. When zoning and private restrictions conflict, the MORE restrictive one applies.",
        terms: [
          { term: "Deed Restriction", def: "Private limitation on property use placed in the deed — runs with the land." },
          { term: "CC&Rs", def: "Covenants, Conditions & Restrictions — rules governing subdivisions and HOAs." },
          { term: "Easement Appurtenant", def: "Benefits a neighboring property (dominant tenement) — runs with the land." },
          { term: "Easement in Gross", def: "Benefits a person or company (utility easement) — does not run with the land." },
          { term: "Prescriptive Easement", def: "Acquired by open, notorious, continuous, hostile use for the statutory period." }
        ],
        warn: "When zoning says you CAN do something but a deed restriction says you CANNOT — the restriction wins (more restrictive controls)."
      },
      {
        heading: "Environmental Regulations",
        body: "Federal and state environmental laws affect land use: CERCLA (Superfund) imposes liability for hazardous waste cleanup on current and past owners. The Clean Water Act regulates wetlands development. Lead-based paint disclosure is required for pre-1978 homes. Asbestos, radon, underground storage tanks, and mold are all environmental hazards that can affect property value and require disclosure.",
        terms: [
          { term: "CERCLA/Superfund", def: "Federal law imposing strict liability for hazardous waste cleanup — even innocent owners can be liable." },
          { term: "Wetlands", def: "Protected areas where development requires Army Corps of Engineers permits." },
          { term: "Phase I ESA", def: "Environmental Site Assessment — investigates potential contamination before purchase." }
        ]
      }
    ]
  },

  valuation: {
    sections: [
      {
        heading: "Three Approaches to Value",
        body: "Appraisers use three approaches to estimate market value: (1) Sales Comparison Approach — compares subject property to recently sold similar properties, adjusting for differences. Most reliable for residential. (2) Cost Approach — estimates land value + replacement cost of improvements minus depreciation. Best for new/unique properties. (3) Income Approach — capitalizes net operating income to determine value. Used for investment/commercial properties.",
        terms: [
          { term: "Sales Comparison (Market) Approach", def: "Value based on comparable recent sales — most reliable for residential properties." },
          { term: "Cost Approach", def: "Land value + replacement cost − depreciation. Best for new, unique, or special-purpose properties." },
          { term: "Income (Capitalization) Approach", def: "Value = NOI ÷ Cap Rate. Used for income-producing commercial properties." },
          { term: "Reconciliation", def: "Appraiser weighs all three approaches and selects final value estimate." }
        ]
      },
      {
        heading: "Sales Comparison Approach Details",
        body: "The appraiser selects at least 3 comparable properties (comps) that sold recently in the same market area. Adjustments are always made TO THE COMPARABLE, not to the subject. If the comp is BETTER than the subject, subtract value. If the comp is WORSE, add value. Remember: CBS — Comp Better Subtract. Adjustments are made for differences in location, size, age, condition, features, and sale date.",
        terms: [
          { term: "Comparable (Comp)", def: "A recently sold similar property used as a benchmark for the subject property's value." },
          { term: "CBS Rule", def: "Comp Better = Subtract; Comp Worse = Add (adjustments always to the comp)." },
          { term: "Arm's Length Transaction", def: "A sale between unrelated parties with no unusual pressure — required for valid comps." }
        ],
        tip: "Adjustments are ALWAYS made to the comp, never the subject. If comp has a pool and subject doesn't, SUBTRACT pool value from comp."
      },
      {
        heading: "Cost Approach Details",
        body: "Formula: Land Value + Replacement Cost − Depreciation = Property Value. Land is valued separately (never depreciates). Replacement cost is what it would cost to build an equivalent structure today. Depreciation has three types: Physical (wear and tear — curable or incurable), Functional Obsolescence (outdated design/features — curable or incurable), and External/Economic Obsolescence (factors outside the property — ALWAYS incurable).",
        terms: [
          { term: "Replacement Cost", def: "Cost to build a structure of equal utility using modern materials and methods." },
          { term: "Reproduction Cost", def: "Cost to build an exact replica using same materials and methods (rarely used)." },
          { term: "Physical Depreciation", def: "Loss in value from wear, tear, and age — can be curable or incurable." },
          { term: "Functional Obsolescence", def: "Loss from outdated design (e.g., no garage, tiny closets) — curable or incurable." },
          { term: "External Obsolescence", def: "Loss from factors outside the property (highway noise, factory) — ALWAYS incurable." }
        ],
        warn: "External/Economic obsolescence is ALWAYS incurable because the owner cannot control external factors."
      },
      {
        heading: "Income Approach & Key Formulas",
        body: "Used for investment properties. Key formula: Value = Net Operating Income (NOI) ÷ Capitalization Rate. NOI = Gross Income − Vacancy Loss − Operating Expenses (does NOT include mortgage payments or depreciation). Gross Rent Multiplier (GRM) is a simpler method: Value = Gross Monthly Rent × GRM. GRM does not account for expenses, so it's less precise than cap rate analysis.",
        terms: [
          { term: "Cap Rate", def: "Rate of return on investment property. Cap Rate = NOI ÷ Value." },
          { term: "NOI", def: "Net Operating Income = Gross Income − Vacancy − Operating Expenses (no debt service)." },
          { term: "GRM", def: "Gross Rent Multiplier = Sale Price ÷ Gross Monthly Rent." },
          { term: "Debt Service", def: "Mortgage payments — NOT included in NOI calculation." }
        ],
        tip: "Higher cap rate = higher risk/return. Lower cap rate = lower risk/return (safer investment)."
      }
    ]
  },

  contracts_agency: {
    sections: [
      {
        heading: "Elements of a Valid Contract",
        body: "A valid real estate contract requires: (1) Competent parties (legal age, sound mind), (2) Offer and acceptance (mutual assent/meeting of the minds), (3) Consideration (something of value exchanged), (4) Legal purpose (cannot be for an illegal objective), and (5) In writing (Statute of Frauds requires real estate contracts to be in writing to be enforceable). A contract missing any element is void or voidable.",
        terms: [
          { term: "Void Contract", def: "Has no legal effect — as if it never existed (e.g., contract for illegal purpose)." },
          { term: "Voidable Contract", def: "Valid until one party chooses to void it (e.g., contract with a minor)." },
          { term: "Statute of Frauds", def: "Requires real estate contracts to be IN WRITING to be enforceable." },
          { term: "Consideration", def: "Something of value — can be money, a promise, or even 'love and affection' in a deed." },
          { term: "Meeting of the Minds", def: "Both parties agree to the same terms — mutual assent." }
        ]
      },
      {
        heading: "Contract Types & Status",
        body: "Bilateral contract: both parties make promises (most real estate contracts). Unilateral contract: one party makes a promise in exchange for an act (option contract, open listing). Executed contract: all terms have been performed. Executory contract: one or more terms remain to be performed. Express contract: terms stated explicitly. Implied contract: created by actions/conduct of the parties.",
        terms: [
          { term: "Bilateral", def: "Both parties exchange promises — a promise for a promise." },
          { term: "Unilateral", def: "One party promises, the other acts — a promise for an act." },
          { term: "Executory", def: "Contract where obligations remain to be performed (pending closing)." },
          { term: "Executed", def: "All obligations have been fulfilled — contract is complete." },
          { term: "Option Contract", def: "Buyer pays for the RIGHT to purchase within a time period — seller must sell if buyer exercises." }
        ]
      },
      {
        heading: "Offer and Acceptance",
        body: "An offer can be revoked any time before acceptance. Acceptance must be unconditional and communicated to the offeror. A counteroffer REJECTS the original offer and creates a new offer. The mailbox rule generally does not apply to real estate — acceptance is effective when RECEIVED (or communicated), not when sent. Time is of the essence means deadlines are strictly enforced.",
        terms: [
          { term: "Counteroffer", def: "Rejects the original offer and creates a new offer — original offer is dead." },
          { term: "Time is of the Essence", def: "Deadlines are strict — missing a deadline is a material breach." },
          { term: "Equitable Title", def: "Buyer's interest in property between contract signing and closing." },
          { term: "Earnest Money", def: "Deposit showing good faith — not required for a valid contract but customary." }
        ],
        tip: "Earnest money is NOT required for a valid contract. Consideration can be the mutual promises alone."
      },
      {
        heading: "Contract Remedies & Termination",
        body: "If a party breaches: Specific Performance (court forces the breaching party to perform — most common remedy for buyers), Compensatory Damages (money to cover losses), Liquidated Damages (pre-agreed amount, often the earnest money), or Rescission (cancel the contract and restore parties to original position). Contracts can also terminate by: mutual agreement, expiration, impossibility of performance, or operation of law.",
        terms: [
          { term: "Specific Performance", def: "Court orders the breaching party to complete the transaction — common for unique real property." },
          { term: "Liquidated Damages", def: "Pre-agreed damage amount in the contract — often the earnest money deposit." },
          { term: "Rescission", def: "Canceling the contract and returning both parties to their pre-contract positions." },
          { term: "Novation", def: "Substituting a new party or new terms — releases the original party from liability." }
        ]
      },
      {
        heading: "Agency Relationships (National)",
        body: "Agency is created when a principal authorizes an agent to act on their behalf. Creation methods: Express (written agreement — listing contract, buyer agency agreement), Implied (by conduct), Ratification (after the fact approval), or Estoppel (third party reasonably believes agency exists). Agency terminates by: completion, expiration, mutual agreement, death/incapacity of either party, destruction of property, or revocation/renunciation.",
        terms: [
          { term: "Principal", def: "The client — the person who authorizes the agent to act on their behalf." },
          { term: "Agent", def: "The broker — authorized to act on behalf of the principal." },
          { term: "Customer", def: "A party the broker works WITH but does not represent (no fiduciary duties owed)." },
          { term: "Vicarious Liability", def: "The principal (or BIC) can be liable for the agent's actions within scope of authority." }
        ]
      }
    ]
  },

  financing: {
    sections: [
      {
        heading: "Mortgage Basics",
        body: "A mortgage is a two-part instrument: the Promissory Note (the borrower's promise to repay — creates personal liability) and the Mortgage/Deed of Trust (the security instrument that pledges the property as collateral). NC uses a Deed of Trust with three parties: Trustor (borrower), Beneficiary (lender), and Trustee (neutral third party who holds title). If the borrower defaults, the trustee can conduct a non-judicial foreclosure (power of sale).",
        terms: [
          { term: "Promissory Note", def: "The borrower's personal promise to repay the debt — creates personal liability." },
          { term: "Deed of Trust", def: "Security instrument pledging property as collateral — used in NC instead of a mortgage." },
          { term: "Trustor", def: "The borrower in a deed of trust." },
          { term: "Beneficiary", def: "The lender in a deed of trust." },
          { term: "Trustee", def: "Neutral third party holding bare legal title until loan is paid." }
        ],
        tip: "NC uses Deed of Trust (not mortgage). This allows faster non-judicial foreclosure through power of sale."
      },
      {
        heading: "Loan Types",
        body: "Conventional loans are not government-insured/guaranteed. If LTV exceeds 80%, Private Mortgage Insurance (PMI) is required. FHA loans are insured by the Federal Housing Administration — require only 3.5% down payment (96.5% LTV), have Mortgage Insurance Premium (MIP). VA loans are guaranteed by the Department of Veterans Affairs — 0% down payment for eligible veterans, no monthly mortgage insurance, but have a funding fee. USDA loans are for rural properties — 0% down for eligible areas.",
        terms: [
          { term: "LTV (Loan-to-Value)", def: "Loan amount ÷ property value. Higher LTV = more risk for lender." },
          { term: "PMI", def: "Private Mortgage Insurance — required on conventional loans with LTV > 80%." },
          { term: "MIP", def: "Mortgage Insurance Premium — required on ALL FHA loans regardless of down payment." },
          { term: "FHA Minimum Down", def: "3.5% down payment (96.5% LTV maximum)." },
          { term: "VA Entitlement", def: "VA guarantees a portion of the loan — allows 0% down for eligible veterans." }
        ]
      },
      {
        heading: "Interest Rate Types & Loan Features",
        body: "Fixed-rate mortgage: interest rate stays the same for the entire loan term. Adjustable-rate mortgage (ARM): rate changes periodically based on an index plus a margin. ARMs have caps (periodic cap limits each adjustment, lifetime cap limits total increase). Discount points: prepaid interest paid at closing to lower the rate (1 point = 1% of loan amount). Origination fee: lender's charge for processing the loan.",
        terms: [
          { term: "Fixed Rate", def: "Interest rate remains constant for the entire loan term — predictable payments." },
          { term: "ARM", def: "Adjustable Rate Mortgage — rate changes based on index + margin." },
          { term: "Discount Point", def: "1% of loan amount paid upfront to reduce interest rate (prepaid interest)." },
          { term: "Origination Fee", def: "Lender's charge for processing/underwriting the loan." },
          { term: "Usury", def: "Charging interest above the legal maximum rate — illegal." }
        ]
      },
      {
        heading: "Secondary Mortgage Market",
        body: "The secondary market is where existing loans are bought and sold between lenders and investors. Key players: Fannie Mae (FNMA) — buys conventional loans. Freddie Mac (FHLMC) — also buys conventional loans. Ginnie Mae (GNMA) — guarantees securities backed by FHA/VA loans. The secondary market provides liquidity to lenders so they can make more loans. Lenders must follow Fannie/Freddie guidelines for loans to be sellable.",
        terms: [
          { term: "Fannie Mae (FNMA)", def: "Federal National Mortgage Association — buys conventional conforming loans." },
          { term: "Freddie Mac (FHLMC)", def: "Federal Home Loan Mortgage Corporation — also buys conventional loans." },
          { term: "Ginnie Mae (GNMA)", def: "Government National Mortgage Association — guarantees FHA/VA mortgage-backed securities." },
          { term: "Conforming Loan", def: "Meets Fannie/Freddie guidelines (loan limits, credit standards) — can be sold on secondary market." }
        ]
      }
    ]
  },

  practice: {
    sections: [
      {
        heading: "Fair Housing Act (Federal)",
        body: "The Fair Housing Act (Title VIII of the Civil Rights Act of 1968, amended 1988) prohibits discrimination in the sale, rental, or financing of housing based on seven protected classes: Race, Color, Religion, National Origin, Sex, Familial Status (families with children under 18), and Disability/Handicap. The act covers virtually all housing with limited exemptions. Violations can result in civil penalties exceeding $26,000 for first offense.",
        terms: [
          { term: "7 Protected Classes", def: "Race, Color, Religion, National Origin, Sex, Familial Status, Disability." },
          { term: "Steering", def: "Directing buyers toward or away from neighborhoods based on protected class — illegal." },
          { term: "Blockbusting", def: "Inducing panic selling by suggesting a protected class is moving into the area — illegal." },
          { term: "Redlining", def: "Refusing to lend or insure in certain areas based on racial/ethnic composition — illegal." }
        ],
        warn: "There is NO exemption for real estate brokers. Even if a property qualifies for an owner exemption, a broker involved makes it subject to the Act."
      },
      {
        heading: "Fair Housing Exemptions",
        body: "Limited exemptions exist: (1) Owner-occupied buildings with 4 or fewer units (Mrs. Murphy exemption), (2) Single-family homes sold by owner without a broker and without discriminatory advertising (limited to one sale per 24 months), (3) Religious organizations restricting housing to members (if membership isn't restricted by race/color/national origin), (4) Private clubs providing housing to members. NO exemption ever applies to race — race discrimination is ALWAYS prohibited (Civil Rights Act of 1866).",
        terms: [
          { term: "Mrs. Murphy Exemption", def: "Owner-occupied building with 4 or fewer units — exempt from Fair Housing Act (not race)." },
          { term: "Civil Rights Act of 1866", def: "Prohibits ALL race discrimination in property — NO exemptions whatsoever." },
          { term: "No Broker Exemption", def: "If a broker is involved, NO exemption applies — full Fair Housing Act coverage." }
        ],
        tip: "Race is NEVER exempt. The 1866 Act has no exemptions. If an exam question involves race discrimination, the answer is always 'illegal.'"
      },
      {
        heading: "Americans with Disabilities Act (ADA)",
        body: "The ADA requires reasonable accommodations in housing and public accommodations. In housing: landlords must allow reasonable modifications (at tenant's expense) and make reasonable accommodations to rules/policies. New multi-family buildings (4+ units, built after 1991) must meet accessibility requirements. In commercial: public accommodations must remove barriers where readily achievable and provide auxiliary aids.",
        terms: [
          { term: "Reasonable Modification", def: "Physical change to the unit — tenant pays, landlord must allow it." },
          { term: "Reasonable Accommodation", def: "Change to rules/policies — landlord pays (e.g., allowing service animal in no-pet building)." },
          { term: "Accessible Design", def: "New multi-family (4+ units after 1991) must have accessible common areas and adaptable units." }
        ]
      },
      {
        heading: "Listing Agreements",
        body: "Types of listings: Exclusive Right to Sell (broker earns commission regardless of who finds the buyer — most common and protective for broker), Exclusive Agency (broker earns commission unless the OWNER finds the buyer), Open Listing (non-exclusive — only the broker who produces the buyer earns commission, owner can sell independently), Net Listing (broker keeps everything above a set price — legal but discouraged/prohibited in many states).",
        terms: [
          { term: "Exclusive Right to Sell", def: "Broker earns commission no matter who sells — most common listing type." },
          { term: "Exclusive Agency", def: "Broker earns commission unless the owner personally finds the buyer." },
          { term: "Open Listing", def: "Non-exclusive — multiple brokers can compete; only procuring cause earns commission." },
          { term: "Net Listing", def: "Broker keeps all proceeds above a minimum price — legal in NC but discouraged." },
          { term: "Procuring Cause", def: "The broker whose efforts were the primary cause of the sale." }
        ]
      }
    ]
  },

  disclosures: {
    sections: [
      {
        heading: "RESPA (Real Estate Settlement Procedures Act)",
        body: "RESPA applies to federally related mortgage loans (most residential loans). It requires: Loan Estimate within 3 business days of application, Closing Disclosure at least 3 business days before closing, prohibits kickbacks and unearned fees for referrals, limits escrow account deposits, and requires disclosure of affiliated business arrangements. RESPA is enforced by the CFPB (Consumer Financial Protection Bureau).",
        terms: [
          { term: "Loan Estimate", def: "Must be provided within 3 business days of loan application — shows estimated costs." },
          { term: "Closing Disclosure", def: "Must be received at least 3 business days before closing — shows final costs." },
          { term: "Section 8 Kickbacks", def: "RESPA prohibits paying or receiving fees for referrals of settlement services." },
          { term: "Affiliated Business Arrangement", def: "Must be disclosed when referring to a company you have ownership interest in." },
          { term: "CFPB", def: "Consumer Financial Protection Bureau — enforces RESPA and TILA." }
        ],
        tip: "Remember: Loan Estimate = 3 days after APPLICATION. Closing Disclosure = 3 days before CLOSING."
      },
      {
        heading: "TILA (Truth in Lending Act) & Regulation Z",
        body: "TILA/Reg Z requires lenders to disclose the true cost of credit to consumers. Key disclosures: Annual Percentage Rate (APR), total finance charges, amount financed, total of payments, and payment schedule. The APR includes interest plus certain closing costs, making it higher than the note rate. TILA also provides a 3-day right of rescission for refinances and home equity loans (NOT for purchase money mortgages).",
        terms: [
          { term: "APR", def: "Annual Percentage Rate — includes interest + certain fees; always higher than note rate." },
          { term: "Right of Rescission", def: "3 business days to cancel a refinance or home equity loan — does NOT apply to purchase loans." },
          { term: "Trigger Terms", def: "Specific credit terms in advertising that trigger full disclosure requirements (e.g., 'only $1,500 down')." },
          { term: "Regulation Z", def: "The regulation implementing TILA — governs credit advertising and disclosure." }
        ],
        warn: "The 3-day right of rescission does NOT apply to purchase money mortgages — only refinances and HELOCs."
      },
      {
        heading: "Lead-Based Paint Disclosure",
        body: "Federal law (Residential Lead-Based Paint Hazard Reduction Act of 1992) requires disclosure for ALL residential properties built before 1978. Sellers must: provide the EPA pamphlet 'Protect Your Family From Lead in Your Home,' disclose known lead-based paint hazards, provide any available reports, and give buyers a 10-day opportunity to conduct a lead inspection (can be waived but must be offered). Applies to sales AND rentals.",
        terms: [
          { term: "Pre-1978", def: "Lead paint disclosure required for any residential property built before 1978." },
          { term: "10-Day Inspection Period", def: "Buyer must be given 10 days to inspect for lead — can waive but must be offered." },
          { term: "EPA Pamphlet", def: "'Protect Your Family From Lead in Your Home' — must be provided to buyer/tenant." }
        ]
      },
      {
        heading: "Other Federal Disclosures",
        body: "FIRREA requires appraisals for federally related transactions over $400,000 (residential) or $500,000 (commercial). Flood zone disclosure: if property is in a Special Flood Hazard Area (SFHA), flood insurance is required for federally backed loans. Megan's Law: sex offender registries are public — brokers should direct buyers to the registry but are not required to research it. ECOA (Equal Credit Opportunity Act): prohibits credit discrimination based on protected classes.",
        terms: [
          { term: "FIRREA", def: "Requires licensed/certified appraisals for federally related transactions above thresholds." },
          { term: "SFHA", def: "Special Flood Hazard Area — flood insurance required for federally backed loans." },
          { term: "ECOA", def: "Equal Credit Opportunity Act — prohibits discrimination in lending." },
          { term: "HMDA", def: "Home Mortgage Disclosure Act — requires lenders to report lending data to detect discrimination." }
        ]
      }
    ]
  },

  math: {
    sections: [
      {
        heading: "Commission Calculations",
        body: "Commission is typically a percentage of the sale price. Formula: Sale Price × Commission Rate = Commission. Commission splits: Total commission is split between listing broker and selling broker, then each broker splits with their agent. Example: $300,000 sale × 6% = $18,000 total. Split 50/50 = $9,000 each side. Agent gets 70% of their broker's share = $6,300.",
        terms: [
          { term: "Commission Formula", def: "Sale Price × Rate = Commission Amount." },
          { term: "Split Calculation", def: "Total commission ÷ between brokers, then broker share × agent split percentage." }
        ],
        tip: "If given commission amount and rate, find price: Commission ÷ Rate = Sale Price."
      },
      {
        heading: "Loan & Interest Calculations",
        body: "Annual interest: Loan Balance × Interest Rate = Annual Interest. Monthly interest: Annual Interest ÷ 12. LTV: Loan Amount ÷ Property Value (or Sale Price). Discount points: 1 point = 1% of the LOAN amount (not sale price). Example: $200,000 loan × 2 points = $4,000 in points. Qualifying ratios: Housing ratio (PITI ÷ Gross Monthly Income) should be ≤ 28%. Total debt ratio (all debts ÷ GMI) should be ≤ 36%.",
        terms: [
          { term: "Annual Interest", def: "Loan Balance × Annual Interest Rate." },
          { term: "Monthly Interest", def: "Annual Interest ÷ 12 months." },
          { term: "LTV Formula", def: "Loan Amount ÷ Property Value = LTV ratio." },
          { term: "28/36 Rule", def: "Housing costs ≤ 28% of gross income; total debt ≤ 36% of gross income." }
        ]
      },
      {
        heading: "Property Tax & Assessment",
        body: "Property Tax = Assessed Value × Tax Rate. Assessed value may be a percentage of market value (assessment ratio). Tax rates may be expressed in mills (1 mill = $0.001 or $1 per $1,000 of assessed value). Example: Home worth $200,000, assessed at 80% = $160,000 assessed value. Tax rate of 25 mills = $160,000 × 0.025 = $4,000 annual tax.",
        terms: [
          { term: "Mill", def: "1/1000 of a dollar — $1 per $1,000 of assessed value." },
          { term: "Assessment Ratio", def: "Percentage of market value used for tax purposes (e.g., 80%)." },
          { term: "Tax Formula", def: "Assessed Value × Tax Rate = Annual Property Tax." }
        ]
      },
      {
        heading: "Prorations (NC Uses 360-Day Year)",
        body: "Prorations divide expenses between buyer and seller at closing based on the closing date. NC uses the 360-day/30-day month method (statutory year). Steps: (1) Find annual amount, (2) Divide by 360 for daily rate, (3) Count days owed by seller (Jan 1 through day BEFORE closing), (4) Multiply daily rate × days. Seller typically pays through the day before closing; buyer pays from closing day forward.",
        terms: [
          { term: "360-Day Year", def: "NC proration method — 12 months × 30 days each = 360 days." },
          { term: "Daily Rate", def: "Annual amount ÷ 360 = daily proration amount." },
          { term: "Seller's Share", def: "From January 1 through the day BEFORE closing." },
          { term: "Buyer's Share", def: "From closing day through December 31." }
        ],
        warn: "NC uses 360-day year for prorations. Using 365 days will give you the WRONG answer on the exam."
      },
      {
        heading: "Area & Investment Calculations",
        body: "Area of a rectangle: Length × Width. Area of a triangle: (Base × Height) ÷ 2. 1 acre = 43,560 square feet. Price per square foot: Price ÷ Square Footage. GRM (Gross Rent Multiplier): Sale Price ÷ Gross Monthly Rent. Cap Rate: NOI ÷ Value. To find value from cap rate: NOI ÷ Cap Rate = Value. Net Operating Income: Gross Income − Vacancy − Operating Expenses.",
        terms: [
          { term: "1 Acre", def: "43,560 square feet." },
          { term: "GRM Formula", def: "Sale Price ÷ Gross Monthly Rent = GRM." },
          { term: "Cap Rate Formula", def: "NOI ÷ Sale Price (or Value) = Cap Rate." },
          { term: "Value from Cap Rate", def: "NOI ÷ Cap Rate = Property Value." },
          { term: "Triangle Area", def: "(Base × Height) ÷ 2." }
        ],
        tip: "For cap rate problems, remember the triangle: Value on bottom, NOI on top, Cap Rate on the side. Cover what you need to find."
      }
    ]
  }

};

// ============================================================
// FLASHCARDS
// ============================================================
const FLASHCARDS = [
  // NC License Law
  { topic: "nc_license_law", q: "How many members are on the NC Real Estate Commission?", a: "9 members: 7 licensed brokers + 2 public members, all appointed by the Governor for 3-year terms." },
  { topic: "nc_license_law", q: "What statute governs NC real estate licensing?", a: "Chapter 93A of the NC General Statutes (the Real Estate License Law)." },
  { topic: "nc_license_law", q: "What is the primary purpose of the NCREC?", a: "To protect the PUBLIC in real estate transactions — not to protect brokers." },
  { topic: "nc_license_law", q: "What are the requirements to obtain a NC broker license?", a: "Age 18+, US citizen/resident, 75 hours pre-licensing education, pass exam (75%), background check, good moral character." },
  { topic: "nc_license_law", q: "Does NC have a 'salesperson' license?", a: "No. NC has only ONE license type: 'broker.' New licensees start as Provisional Brokers." },
  { topic: "nc_license_law", q: "What is commingling?", a: "Mixing client/trust funds with the broker's personal or business operating funds — strictly prohibited." },
  { topic: "nc_license_law", q: "Can the Commission discipline a broker for conduct outside of real estate?", a: "Yes — if the conduct demonstrates 'unworthiness' to act as a broker (e.g., fraud in another business)." },

  // Provisional Broker
  { topic: "provisional_broker", q: "What happens if a PB doesn't complete post-licensing within 18 months?", a: "The license goes INACTIVE (not revoked). The PB cannot practice until requirements are met." },
  { topic: "provisional_broker", q: "How many hours of post-licensing must a PB complete?", a: "90 hours total (three 30-hour courses) within 18 months of initial licensure." },
  { topic: "provisional_broker", q: "What is the annual CE requirement for all active brokers?", a: "8 hours: a 4-hour update course (GENUP or BICUP) + one 4-hour elective, due by June 10." },
  { topic: "provisional_broker", q: "What is required to become BIC-Eligible?", a: "2 years full-time experience within prior 5 years + completion of the 12-hour BIC course." },
  { topic: "provisional_broker", q: "Can a BIC be designated at multiple offices?", a: "No — a BIC can only be designated at ONE office location per firm." },

  // Working With Agents
  { topic: "working_with_agents", q: "When must the WWREA brochure be provided?", a: "At first substantial contact — when conversation shifts from general property info to personal/confidential matters." },
  { topic: "working_with_agents", q: "What is 'first substantial contact'?", a: "The point when discussion moves beyond general factual information to personal, financial, or confidential information." },
  { topic: "working_with_agents", q: "If first contact is by phone/email, when must the brochure be sent?", a: "Within 3 days of that first substantial contact." },
  { topic: "working_with_agents", q: "What is designated agency?", a: "A modified form of dual agency where the firm assigns separate individual brokers to represent each party." },
  { topic: "working_with_agents", q: "What are the fiduciary duties (OLD CAR)?", a: "Obedience, Loyalty, Disclosure, Confidentiality, Accounting, Reasonable Care/Diligence." },
  { topic: "working_with_agents", q: "Does confidentiality override the duty to disclose material facts?", a: "No — material facts must be disclosed to ALL parties regardless of representation. Disclosure overrides confidentiality." },

  // Property Disclosures
  { topic: "property_disclosures", q: "When must the RPOADS be provided to the buyer?", a: "BEFORE any offer to purchase is made." },
  { topic: "property_disclosures", q: "What does 'No Representation' mean on the disclosure form?", a: "The owner chooses not to disclose info about that item — does NOT mean there are no problems." },
  { topic: "property_disclosures", q: "Can a seller instruct their broker NOT to disclose a material fact?", a: "No — the broker MUST disclose material facts regardless of seller's instructions. This duty cannot be waived." },
  { topic: "property_disclosures", q: "What is a material fact?", a: "Any fact that could affect a reasonable person's decision to buy/sell/lease or the price/terms they would accept." },
  { topic: "property_disclosures", q: "Must NC brokers disclose stigmatizing events (murder, suicide)?", a: "Only if directly asked. NC does not require voluntary disclosure of stigmatizing events." },

  // Trust Accounts
  { topic: "trust_accounts", q: "How quickly must earnest money (non-cash) be deposited?", a: "Within 3 banking days after acceptance of the offer to purchase." },
  { topic: "trust_accounts", q: "How quickly must cash (currency) be deposited?", a: "By the end of the NEXT banking day after receipt." },
  { topic: "trust_accounts", q: "What type of bank account must a trust account be?", a: "A demand deposit (checking) account at an FDIC-insured bank in NC — must allow full withdrawal without penalty." },
  { topic: "trust_accounts", q: "How much personal money can a broker keep in the trust account?", a: "Up to $100 — only to cover bank service charges." },
  { topic: "trust_accounts", q: "How often must trust accounts be reconciled?", a: "Monthly — comparing bank statement to ledger totals (trial balance)." },
  { topic: "trust_accounts", q: "How long must trust account records be retained?", a: "At least 3 years." },

  // Coastal Regulations
  { topic: "coastal_regulations", q: "What is the standard oceanfront construction setback?", a: "Minimum 60 feet from the first stable line of natural vegetation." },
  { topic: "coastal_regulations", q: "What is the 50% rule for non-conforming coastal structures?", a: "If damage exceeds 50% of the structure's value, it cannot be rebuilt unless it meets current setback requirements." },
  { topic: "coastal_regulations", q: "How many NC counties does CAMA apply to?", a: "20 coastal counties." },
  { topic: "coastal_regulations", q: "What is the maximum penalty for a major CAMA violation?", a: "$10,000 per violation." },
  { topic: "coastal_regulations", q: "Who issues minor CAMA permits?", a: "Local permit officers (for single-family homes and projects under 60,000 sq ft)." },

  // Property Ownership
  { topic: "property_ownership", q: "What is fee simple absolute?", a: "The highest form of property ownership — complete rights, no conditions, infinite duration, fully inheritable." },
  { topic: "property_ownership", q: "What are the four unities required for joint tenancy?", a: "TTIP: Time, Title, Interest, Possession — all owners must acquire equal shares at the same time via the same deed." },
  { topic: "property_ownership", q: "What is tenancy by the entirety?", a: "Co-ownership for married couples only — includes right of survivorship, neither spouse can sell without the other's consent." },
  { topic: "property_ownership", q: "What is the difference between Determinable and Condition Subsequent?", a: "Determinable: automatically reverts ('so long as'). Condition Subsequent: grantor must take action to reclaim ('but if')." },
  { topic: "property_ownership", q: "What is an estate at sufferance?", a: "A holdover tenant who remains after the lease expires without the landlord's consent." },
  { topic: "property_ownership", q: "What is the 'bundle of rights'?", a: "The five rights of ownership: Possession, Use, Enjoyment, Exclusion, and Disposition." },

  // Land Use
  { topic: "land_use", q: "What does PETE stand for (government powers)?", a: "Police Power, Eminent Domain, Taxation, Escheat — the four government limitations on property rights." },
  { topic: "land_use", q: "What is the key difference between police power and eminent domain?", a: "Police power: NO compensation required. Eminent domain: MUST pay just compensation." },
  { topic: "land_use", q: "What is a variance?", a: "Permission to deviate from zoning rules due to unique hardship — granted by the Board of Adjustment." },
  { topic: "land_use", q: "When zoning and deed restrictions conflict, which controls?", a: "The MORE restrictive one always controls." },
  { topic: "land_use", q: "What is a non-conforming use?", a: "A legal use that existed before zoning changed — grandfathered in but cannot be expanded." },
  { topic: "land_use", q: "What is an easement appurtenant?", a: "An easement that benefits a neighboring property (dominant tenement) — runs with the land when sold." },

  // Valuation
  { topic: "valuation", q: "Which appraisal approach is most reliable for residential property?", a: "Sales Comparison (Market) Approach — based on comparable recent sales." },
  { topic: "valuation", q: "In the sales comparison approach, are adjustments made to the subject or the comp?", a: "Always to the COMPARABLE. Comp Better = Subtract. Comp Worse = Add." },
  { topic: "valuation", q: "What is the formula for the cost approach?", a: "Land Value + Replacement Cost − Depreciation = Property Value." },
  { topic: "valuation", q: "What are the three types of depreciation?", a: "Physical (wear/tear), Functional Obsolescence (outdated design), External/Economic Obsolescence (outside factors — always incurable)." },
  { topic: "valuation", q: "What is the cap rate formula?", a: "Cap Rate = NOI ÷ Property Value. To find value: NOI ÷ Cap Rate = Value." },
  { topic: "valuation", q: "What is NOT included in NOI?", a: "Debt service (mortgage payments) and depreciation are NOT included in NOI." },

  // Contracts & Agency
  { topic: "contracts_agency", q: "What are the 5 elements of a valid contract?", a: "Competent parties, Offer & Acceptance, Consideration, Legal Purpose, and In Writing (Statute of Frauds)." },
  { topic: "contracts_agency", q: "What does the Statute of Frauds require?", a: "Real estate contracts must be IN WRITING to be enforceable." },
  { topic: "contracts_agency", q: "What is the effect of a counteroffer?", a: "It REJECTS the original offer (which is now dead) and creates a new offer." },
  { topic: "contracts_agency", q: "What is specific performance?", a: "A court order forcing the breaching party to complete the transaction — common remedy for real property (unique)." },
  { topic: "contracts_agency", q: "What is an exclusive right to sell listing?", a: "Broker earns commission regardless of who finds the buyer — most common and protective listing type." },
  { topic: "contracts_agency", q: "Is earnest money required for a valid contract?", a: "No — consideration can be the mutual promises alone. Earnest money is customary but not legally required." },

  // Financing
  { topic: "financing", q: "What is the minimum down payment for an FHA loan?", a: "3.5% (maximum LTV of 96.5%)." },
  { topic: "financing", q: "What is PMI and when is it required?", a: "Private Mortgage Insurance — required on conventional loans when LTV exceeds 80% (down payment less than 20%)." },
  { topic: "financing", q: "What is a discount point?", a: "1% of the LOAN amount paid upfront to reduce the interest rate (prepaid interest)." },
  { topic: "financing", q: "What security instrument does NC use?", a: "Deed of Trust (not a mortgage) — with three parties: Trustor (borrower), Beneficiary (lender), Trustee." },
  { topic: "financing", q: "What does Fannie Mae do?", a: "Buys conventional conforming loans on the secondary mortgage market — provides liquidity to lenders." },
  { topic: "financing", q: "What is the VA loan down payment requirement?", a: "0% — eligible veterans can finance 100% of the purchase price with no monthly mortgage insurance." },

  // Practice & Fair Housing
  { topic: "practice", q: "What are the 7 federal protected classes under the Fair Housing Act?", a: "Race, Color, Religion, National Origin, Sex, Familial Status, and Disability/Handicap." },
  { topic: "practice", q: "What is steering?", a: "Directing buyers toward or away from neighborhoods based on protected class membership — illegal." },
  { topic: "practice", q: "What is blockbusting?", a: "Inducing panic selling by suggesting a protected class is moving into the neighborhood — illegal." },
  { topic: "practice", q: "What is redlining?", a: "Refusing to lend or insure in certain areas based on racial/ethnic composition — illegal." },
  { topic: "practice", q: "Is there ever an exemption for race discrimination?", a: "NEVER. The Civil Rights Act of 1866 prohibits ALL race discrimination with NO exemptions." },
  { topic: "practice", q: "What is the Mrs. Murphy exemption?", a: "Owner-occupied buildings with 4 or fewer units are exempt from the Fair Housing Act (but NEVER from race protections)." },

  // Federal Disclosures
  { topic: "disclosures", q: "When must the Loan Estimate be provided?", a: "Within 3 business days of the loan APPLICATION." },
  { topic: "disclosures", q: "When must the Closing Disclosure be received?", a: "At least 3 business days BEFORE closing." },
  { topic: "disclosures", q: "What does RESPA prohibit?", a: "Kickbacks and unearned fees for referrals of settlement services (Section 8)." },
  { topic: "disclosures", q: "When is lead-based paint disclosure required?", a: "For ALL residential properties built before 1978 — both sales and rentals." },
  { topic: "disclosures", q: "Does the 3-day right of rescission apply to purchase loans?", a: "No — only to refinances and home equity loans. Purchase money mortgages are NOT rescindable." },
  { topic: "disclosures", q: "What is the APR?", a: "Annual Percentage Rate — includes interest plus certain closing costs, making it higher than the note rate." },

  // Math
  { topic: "math", q: "How many square feet in an acre?", a: "43,560 square feet." },
  { topic: "math", q: "What proration method does NC use?", a: "360-day year (statutory year) — 12 months × 30 days each." },
  { topic: "math", q: "How do you calculate GRM?", a: "GRM = Sale Price ÷ Gross Monthly Rent." },
  { topic: "math", q: "What is 1 mill?", a: "1/1000 of a dollar = $0.001 = $1 per $1,000 of assessed value." },
  { topic: "math", q: "How do you calculate LTV?", a: "LTV = Loan Amount ÷ Property Value (or Sale Price)." },
  { topic: "math", q: "What is the 28/36 qualifying rule?", a: "Housing costs ≤ 28% of gross monthly income; total debt payments ≤ 36% of gross monthly income." }
];

// ============================================================
// QUIZ QUESTIONS (120+ exam-style questions)
// ============================================================
const QUIZ_QUESTIONS = [
  // ─── NC LICENSE LAW (12 questions) ────────────────────────
  {
    topic: "nc_license_law",
    q: "How many members serve on the NC Real Estate Commission?",
    options: ["5 members", "7 members", "9 members", "12 members"],
    answer: 2,
    explanation: "The NCREC has 9 members: 7 licensed brokers and 2 public members, all appointed by the Governor."
  },
  {
    topic: "nc_license_law",
    q: "The NC Real Estate License Law is found in which chapter of the General Statutes?",
    options: ["Chapter 47E", "Chapter 93A", "Chapter 58", "Chapter 105"],
    answer: 1,
    explanation: "Chapter 93A of the NC General Statutes contains the Real Estate License Law."
  },
  {
    topic: "nc_license_law",
    q: "What is the primary purpose of the NC Real Estate Commission?",
    options: ["To protect brokers from unfair competition", "To set commission rates", "To protect the public in real estate transactions", "To promote real estate sales"],
    answer: 2,
    explanation: "The NCREC exists to protect the PUBLIC — not brokers, not the industry."
  },
  {
    topic: "nc_license_law",
    q: "Which of the following does NOT require a real estate license in NC?",
    options: ["Listing property for sale for compensation", "An owner managing their own rental property", "Negotiating a lease for a fee", "Auctioning real estate for compensation"],
    answer: 1,
    explanation: "Property owners managing their own property are exempt from licensing requirements."
  },
  {
    topic: "nc_license_law",
    q: "What score is needed to pass the NC real estate licensing exam?",
    options: ["70% on each section", "75% on each section", "80% on each section", "75% overall combined"],
    answer: 1,
    explanation: "Candidates must score 75% on EACH section (national and state) independently."
  },
  {
    topic: "nc_license_law",
    q: "How many hours of pre-licensing education are required in NC?",
    options: ["60 hours", "75 hours", "90 hours", "120 hours"],
    answer: 1,
    explanation: "NC requires 75 clock hours of approved pre-licensing education."
  },
  {
    topic: "nc_license_law",
    q: "A broker who mixes client trust funds with personal funds is guilty of:",
    options: ["Conversion", "Commingling", "Misrepresentation", "Fraud"],
    answer: 1,
    explanation: "Commingling is mixing trust funds with personal or business operating funds. Conversion is using trust funds for personal benefit."
  },
  {
    topic: "nc_license_law",
    q: "The NCREC can take disciplinary action for all of the following EXCEPT:",
    options: ["Willful misrepresentation", "Failing to complete a sale", "Undisclosed dual agency", "Paying referral fees to unlicensed persons"],
    answer: 1,
    explanation: "A broker is not required to complete every sale. The other options are all grounds for discipline."
  },
  {
    topic: "nc_license_law",
    q: "NC Commission rules are found in:",
    options: ["Chapter 93A of the General Statutes", "Title 21, Chapter 58 of the NC Administrative Code", "The NC Constitution", "Federal Register"],
    answer: 1,
    explanation: "NCREC rules are in Title 21, Chapter 58 of the NC Administrative Code (they have the force of law)."
  },
  {
    topic: "nc_license_law",
    q: "Which type of license does NC issue?",
    options: ["Salesperson and Broker", "Agent and Broker", "Broker only (provisional and full)", "Realtor and Associate"],
    answer: 2,
    explanation: "NC has only ONE license type: broker. New licensees start as Provisional Brokers, then become full brokers."
  },
  {
    topic: "nc_license_law",
    q: "A broker convicted of embezzlement in a non-real-estate business can be disciplined by the Commission because:",
    options: ["It violates Chapter 93A directly", "It demonstrates unworthiness to act as a broker", "The Commission has criminal jurisdiction", "It violates the Statute of Frauds"],
    answer: 1,
    explanation: "The Commission can discipline for conduct outside real estate if it demonstrates 'unworthiness' to serve the public."
  },
  {
    topic: "nc_license_law",
    q: "The NC licensing exam consists of how many total questions?",
    options: ["80 questions", "100 questions", "120 questions", "140 questions"],
    answer: 2,
    explanation: "The exam has 120 questions: 80 national + 40 NC state portion."
  },

  // ─── PROVISIONAL BROKER (6 questions) ──────────────────────
  {
    topic: "provisional_broker",
    q: "A provisional broker must complete post-licensing education within:",
    options: ["12 months", "18 months", "24 months", "36 months"],
    answer: 1,
    explanation: "PBs must complete three 30-hour courses (90 hours total) within 18 months of initial licensure."
  },
  {
    topic: "provisional_broker",
    q: "If a provisional broker fails to complete post-licensing on time, the license becomes:",
    options: ["Revoked", "Suspended", "Inactive", "Expired"],
    answer: 2,
    explanation: "The license goes INACTIVE — not revoked. The PB cannot practice until requirements are met."
  },
  {
    topic: "provisional_broker",
    q: "A Broker-in-Charge must complete which continuing education course?",
    options: ["GENUP", "BICUP", "Either GENUP or BICUP", "No CE is required for BICs"],
    answer: 1,
    explanation: "BICs and BIC-Eligible brokers must take BICUP (Broker-in-Charge Update Course) annually."
  },
  {
    topic: "provisional_broker",
    q: "To become BIC-Eligible, a broker needs:",
    options: ["1 year experience + 8-hour course", "2 years full-time experience within prior 5 years + 12-hour BIC course", "5 years experience + master's degree", "3 years experience + BICUP course"],
    answer: 1,
    explanation: "BIC-Eligible requires 2 years full-time experience within the prior 5 years plus the 12-hour BIC course."
  },
  {
    topic: "provisional_broker",
    q: "The annual CE deadline for all NC brokers is:",
    options: ["December 31", "June 10", "July 1", "March 31"],
    answer: 1,
    explanation: "All active brokers must complete 8 hours of CE by June 10 each year. Failure results in inactive status on July 1."
  },
  {
    topic: "provisional_broker",
    q: "A BIC who fails to supervise a provisional broker can be disciplined even if:",
    options: ["The PB acted without the BIC's knowledge", "The PB has more experience", "The transaction closed successfully", "All of the above"],
    answer: 3,
    explanation: "The BIC is personally responsible for PB supervision regardless of circumstances — even if unaware of the PB's actions."
  },

  // ─── WORKING WITH AGENTS (7 questions) ────────────────────
  {
    topic: "working_with_agents",
    q: "The WWREA brochure must be provided at:",
    options: ["The time of closing", "First substantial contact", "When the offer is written", "When the listing agreement is signed"],
    answer: 1,
    explanation: "The brochure must be provided at first substantial contact — when conversation shifts to personal/confidential matters."
  },
  {
    topic: "working_with_agents",
    q: "If first substantial contact occurs by telephone, the brochure must be sent within:",
    options: ["24 hours", "3 days", "5 days", "7 days"],
    answer: 1,
    explanation: "When first contact is by phone or email, the WWREA brochure must be transmitted within 3 days."
  },
  {
    topic: "working_with_agents",
    q: "In a dual agency situation, the broker CANNOT:",
    options: ["Show the property", "Prepare a CMA", "Advocate for either party's negotiating position", "Attend the closing"],
    answer: 2,
    explanation: "A dual agent cannot advocate for either party or disclose confidential information of one party to the other."
  },
  {
    topic: "working_with_agents",
    q: "Which fiduciary duty survives the termination of an agency relationship?",
    options: ["Obedience", "Loyalty", "Confidentiality", "Accounting"],
    answer: 2,
    explanation: "Confidentiality continues even AFTER the agency relationship ends — the broker must never reveal former client's secrets."
  },
  {
    topic: "working_with_agents",
    q: "Designated agency is best described as:",
    options: ["One broker representing both parties", "The firm assigning separate brokers to represent each party", "A broker acting as a facilitator only", "An agent representing only the seller"],
    answer: 1,
    explanation: "Designated agency assigns individual brokers within the same firm to exclusively represent each party separately."
  },
  {
    topic: "working_with_agents",
    q: "A broker discovers a material fact about a property. The broker must disclose it to:",
    options: ["Only their client", "Only the buyer", "All parties in the transaction", "Only the listing agent"],
    answer: 2,
    explanation: "Material facts must be disclosed to ALL parties regardless of whom the broker represents."
  },
  {
    topic: "working_with_agents",
    q: "Simply handing the WWREA brochure to a consumer satisfies the requirement.",
    options: ["True — delivery is sufficient", "False — the broker must also review the content with the consumer", "True — if the consumer signs a receipt", "False — only the BIC can deliver it"],
    answer: 1,
    explanation: "The broker must REVIEW the brochure content with the consumer — simply handing it over is not enough."
  },

  // ─── PROPERTY DISCLOSURES (7 questions) ────────────────────
  {
    topic: "property_disclosures",
    q: "The Residential Property Disclosure Statement must be provided to the buyer:",
    options: ["At closing", "Within 3 days of listing", "Before any offer is made", "After the inspection"],
    answer: 2,
    explanation: "Under N.C.G.S. 47E, the disclosure must be provided BEFORE any offer to purchase is made."
  },
  {
    topic: "property_disclosures",
    q: "A seller checks 'No Representation' on the disclosure form. This means:",
    options: ["There are no problems with that item", "The seller guarantees the item is in good condition", "The seller chooses not to disclose information about that item", "The item has been inspected and approved"],
    answer: 2,
    explanation: "'No Representation' means the owner chooses not to disclose — it does NOT mean there are no problems."
  },
  {
    topic: "property_disclosures",
    q: "A seller tells their listing agent not to disclose a known foundation crack. The agent should:",
    options: ["Follow the seller's instructions — obedience is a fiduciary duty", "Disclose the material fact to all parties regardless", "Only disclose if directly asked", "Withdraw from the listing"],
    answer: 1,
    explanation: "Material fact disclosure is mandatory and cannot be waived. The broker must disclose regardless of seller's instructions."
  },
  {
    topic: "property_disclosures",
    q: "Which of the following is a material fact that must be disclosed?",
    options: ["The seller is getting divorced", "A known roof leak", "The seller's asking price strategy", "The seller's motivation to sell"],
    answer: 1,
    explanation: "A known roof leak is a material fact affecting property condition and value. Personal seller information is confidential."
  },
  {
    topic: "property_disclosures",
    q: "NC brokers must disclose material facts they:",
    options: ["Know only", "Know or reasonably should know", "Are told by the seller only", "Discover through inspection only"],
    answer: 1,
    explanation: "Brokers must disclose facts they know OR reasonably should know — ignorance from lack of diligence is no defense."
  },
  {
    topic: "property_disclosures",
    q: "A murder occurred in a home 5 years ago. Must the NC broker disclose this?",
    options: ["Yes — always", "Only if directly asked by the buyer", "Only if it affected property value", "Never — it's protected information"],
    answer: 1,
    explanation: "NC does not require voluntary disclosure of stigmatizing events, but if directly asked, the broker must answer honestly."
  },
  {
    topic: "property_disclosures",
    q: "The Mineral and Oil/Gas Rights Disclosure is:",
    options: ["Part of the standard RPOADS form", "A separate standalone disclosure", "Only required for commercial property", "Optional in all cases"],
    answer: 1,
    explanation: "It is a separate standalone form required when mineral/oil/gas rights have been severed from the surface rights."
  },

  // ─── TRUST ACCOUNTS (6 questions) ─────────────────────────
  {
    topic: "trust_accounts",
    q: "Earnest money (paid by check) must be deposited within:",
    options: ["24 hours of receipt", "3 banking days after acceptance of the offer", "5 business days of receipt", "By the end of the next banking day"],
    answer: 1,
    explanation: "Non-cash earnest money must be deposited within 3 banking days after acceptance of the offer to purchase."
  },
  {
    topic: "trust_accounts",
    q: "Cash (currency) received as earnest money must be deposited by:",
    options: ["3 banking days after acceptance", "End of the next banking day after receipt", "Within 24 hours", "Within 5 business days"],
    answer: 1,
    explanation: "Cash must be deposited by the end of the NEXT banking day after receipt — faster than non-cash deposits."
  },
  {
    topic: "trust_accounts",
    q: "A trust account must be which type of account?",
    options: ["Savings account", "Money market account", "Demand deposit (checking) account", "Certificate of deposit"],
    answer: 2,
    explanation: "Must be a demand deposit (checking) account allowing full withdrawal without prior notice or penalty."
  },
  {
    topic: "trust_accounts",
    q: "The maximum amount of personal funds a broker may keep in a trust account is:",
    options: ["$0", "$50", "$100", "$500"],
    answer: 2,
    explanation: "Up to $100 of personal funds may be maintained to cover bank service charges — no more."
  },
  {
    topic: "trust_accounts",
    q: "The NCREC may audit a broker's trust account:",
    options: ["Only with 30 days written notice", "Only with a court order", "At any time without prior notice", "Only during business hours with 24-hour notice"],
    answer: 2,
    explanation: "The Commission can audit trust accounts at any time without advance warning."
  },
  {
    topic: "trust_accounts",
    q: "Trust account records must be retained for at least:",
    options: ["1 year", "2 years", "3 years", "5 years"],
    answer: 2,
    explanation: "All trust account records must be maintained for at least 3 years."
  },

  // ─── COASTAL REGULATIONS (5 questions) ─────────────────────
  {
    topic: "coastal_regulations",
    q: "The standard oceanfront construction setback in NC is:",
    options: ["30 feet from the high-water mark", "60 feet from the first stable line of vegetation", "100 feet from the ocean", "50 feet from the dune line"],
    answer: 1,
    explanation: "The minimum setback is 60 feet from the first stable line of natural vegetation."
  },
  {
    topic: "coastal_regulations",
    q: "CAMA applies to how many NC counties?",
    options: ["10 counties", "15 counties", "20 counties", "All 100 counties"],
    answer: 2,
    explanation: "CAMA applies to NC's 20 designated coastal counties."
  },
  {
    topic: "coastal_regulations",
    q: "A non-conforming oceanfront structure is damaged by a hurricane. If damage exceeds what percentage, it cannot be rebuilt?",
    options: ["25%", "50%", "75%", "100%"],
    answer: 1,
    explanation: "If damage exceeds 50% of the structure's value, it cannot be rebuilt unless it meets current setback requirements."
  },
  {
    topic: "coastal_regulations",
    q: "Minor CAMA permits are issued by:",
    options: ["The Division of Coastal Management", "Local permit officers", "The NC Real Estate Commission", "The Army Corps of Engineers"],
    answer: 1,
    explanation: "Minor permits (single-family, under 60,000 sq ft) are issued by local permit officers."
  },
  {
    topic: "coastal_regulations",
    q: "The maximum civil penalty for a major CAMA development violation is:",
    options: ["$1,000", "$5,000", "$10,000", "$25,000"],
    answer: 2,
    explanation: "Major development violations can result in fines up to $10,000; minor violations up to $1,000."
  },

  // ─── PROPERTY OWNERSHIP (10 questions) ────────────────────
  {
    topic: "property_ownership",
    q: "The highest form of property ownership is:",
    options: ["Life estate", "Fee simple determinable", "Fee simple absolute", "Leasehold estate"],
    answer: 2,
    explanation: "Fee simple absolute provides complete ownership with no conditions, infinite duration, and full inheritability."
  },
  {
    topic: "property_ownership",
    q: "A deed states property is granted 'so long as it is used for educational purposes.' This creates a:",
    options: ["Fee simple absolute", "Fee simple determinable", "Fee simple subject to condition subsequent", "Life estate"],
    answer: 1,
    explanation: "'So long as' language creates a fee simple determinable — ownership automatically reverts if the condition is violated."
  },
  {
    topic: "property_ownership",
    q: "Joint tenancy requires which four unities?",
    options: ["Time, Title, Interest, Possession (TTIP)", "Trust, Title, Insurance, Payment", "Tenancy, Transfer, Interest, Possession", "Time, Trust, Intent, Purpose"],
    answer: 0,
    explanation: "Joint tenancy requires TTIP: Time, Title, Interest, and Possession — all must be equal and simultaneous."
  },
  {
    topic: "property_ownership",
    q: "In NC, a deed to a married couple that does not specify the form of ownership creates:",
    options: ["Tenancy in common", "Joint tenancy", "Tenancy by the entirety", "Community property"],
    answer: 2,
    explanation: "NC law presumes tenancy by the entirety when a deed to a married couple doesn't specify the form of ownership."
  },
  {
    topic: "property_ownership",
    q: "A tenant who remains after the lease expires without the landlord's permission has a:",
    options: ["Periodic estate", "Estate for years", "Estate at will", "Estate at sufferance"],
    answer: 3,
    explanation: "Estate at sufferance = holdover tenant remaining without landlord's consent after lease expiration."
  },
  {
    topic: "property_ownership",
    q: "Which estate automatically terminates on a specific date without notice?",
    options: ["Estate for years", "Periodic estate", "Estate at will", "Estate at sufferance"],
    answer: 0,
    explanation: "Estate for years has a definite start and end date — terminates automatically without notice."
  },
  {
    topic: "property_ownership",
    q: "A life estate measured by the life of someone other than the tenant is called:",
    options: ["Life estate in remainder", "Life estate pur autre vie", "Life estate in reversion", "Defeasible life estate"],
    answer: 1,
    explanation: "Life estate pur autre vie ('for another's life') is measured by the lifetime of a person other than the life tenant."
  },
  {
    topic: "property_ownership",
    q: "In tenancy in common, if one owner dies, their share:",
    options: ["Passes to the surviving co-owners", "Reverts to the state", "Passes to their heirs or as directed by their will", "Is divided equally among all owners"],
    answer: 2,
    explanation: "Tenancy in common has NO right of survivorship — a deceased owner's share passes through their estate."
  },
  {
    topic: "property_ownership",
    q: "Which of the following is personal property (NOT real property)?",
    options: ["A built-in dishwasher", "A chandelier bolted to the ceiling", "A potted plant on the patio", "A fence around the yard"],
    answer: 2,
    explanation: "A potted plant is not permanently attached to the land — it's personal property (chattel). The others are fixtures."
  },
  {
    topic: "property_ownership",
    q: "The right to exclude others from your property is part of the:",
    options: ["Statute of Frauds", "Bundle of rights", "Police power", "Eminent domain"],
    answer: 1,
    explanation: "The bundle of rights includes: Possession, Use, Enjoyment, Exclusion, and Disposition."
  },

  // ─── LAND USE (9 questions) ─────────────────────────────────
  {
    topic: "land_use",
    q: "Zoning is an exercise of which government power?",
    options: ["Eminent domain", "Taxation", "Police power", "Escheat"],
    answer: 2,
    explanation: "Zoning is the primary exercise of police power — regulating land use for public health, safety, and welfare."
  },
  {
    topic: "land_use",
    q: "Which government power requires payment of just compensation?",
    options: ["Police power", "Eminent domain", "Taxation", "Escheat"],
    answer: 1,
    explanation: "Eminent domain (condemnation) requires just compensation under the 5th Amendment. Police power does not."
  },
  {
    topic: "land_use",
    q: "A property owner wants to build a structure that doesn't comply with current zoning. They should apply for a:",
    options: ["Spot zone", "Non-conforming use permit", "Variance", "Condemnation"],
    answer: 2,
    explanation: "A variance allows deviation from zoning rules due to unique hardship — granted by the Board of Adjustment."
  },
  {
    topic: "land_use",
    q: "A store that was legally operating before the area was rezoned residential is called a:",
    options: ["Variance", "Special use", "Non-conforming use", "Illegal use"],
    answer: 2,
    explanation: "A non-conforming use is a legal use that existed before zoning changed — it's grandfathered in."
  },
  {
    topic: "land_use",
    q: "When a deed restriction is MORE restrictive than zoning, which controls?",
    options: ["Zoning always controls", "The deed restriction (more restrictive wins)", "The owner chooses", "Neither — they cancel each other out"],
    answer: 1,
    explanation: "When there's a conflict, the MORE restrictive limitation always controls."
  },
  {
    topic: "land_use",
    q: "An easement that benefits a neighboring property is called:",
    options: ["Easement in gross", "Easement appurtenant", "Prescriptive easement", "License"],
    answer: 1,
    explanation: "Easement appurtenant benefits a neighboring property (dominant tenement) and runs with the land."
  },
  {
    topic: "land_use",
    q: "Property that reverts to the state when the owner dies without a will or heirs is an example of:",
    options: ["Police power", "Eminent domain", "Taxation", "Escheat"],
    answer: 3,
    explanation: "Escheat is the government power by which property reverts to the state when the owner dies intestate with no heirs."
  },
  {
    topic: "land_use",
    q: "CERCLA (Superfund) imposes liability for hazardous waste cleanup on:",
    options: ["Only the party who caused the contamination", "Only current owners", "Current and past owners, even innocent ones", "Only the government"],
    answer: 2,
    explanation: "CERCLA imposes strict liability on current and past owners — even innocent purchasers can be liable."
  },
  {
    topic: "land_use",
    q: "A utility company's right to run power lines across private property is typically a:",
    options: ["Easement appurtenant", "Easement in gross", "License", "Encroachment"],
    answer: 1,
    explanation: "Utility easements are easements in gross — they benefit a person/company rather than a neighboring property."
  },

  // ─── VALUATION (10 questions) ──────────────────────────────
  {
    topic: "valuation",
    q: "Which appraisal approach is most appropriate for a single-family home?",
    options: ["Cost approach", "Income approach", "Sales comparison approach", "Gross rent multiplier"],
    answer: 2,
    explanation: "The sales comparison (market) approach is most reliable for residential properties with available comparable sales."
  },
  {
    topic: "valuation",
    q: "In the sales comparison approach, if a comparable has a feature the subject lacks, the appraiser should:",
    options: ["Add value to the comparable", "Subtract value from the comparable", "Add value to the subject", "Ignore the difference"],
    answer: 1,
    explanation: "CBS rule: Comp Better = Subtract. If the comp has something extra, subtract its value from the comp's price."
  },
  {
    topic: "valuation",
    q: "A factory next door causing noise pollution would be classified as:",
    options: ["Physical depreciation", "Functional obsolescence", "External (economic) obsolescence", "Curable depreciation"],
    answer: 2,
    explanation: "External/economic obsolescence is caused by factors outside the property — and is ALWAYS incurable."
  },
  {
    topic: "valuation",
    q: "The cost approach formula is:",
    options: ["Land + Improvements − Depreciation", "NOI ÷ Cap Rate", "Sale Price ÷ Gross Rent", "Comparable Sales − Adjustments"],
    answer: 0,
    explanation: "Cost Approach: Land Value + Replacement Cost of Improvements − Depreciation = Property Value."
  },
  {
    topic: "valuation",
    q: "A property generates $50,000 NOI and the cap rate is 8%. What is the property value?",
    options: ["$400,000", "$500,000", "$625,000", "$4,000,000"],
    answer: 2,
    explanation: "Value = NOI ÷ Cap Rate = $50,000 ÷ 0.08 = $625,000."
  },
  {
    topic: "valuation",
    q: "Which type of depreciation is ALWAYS incurable?",
    options: ["Physical depreciation", "Functional obsolescence", "External (economic) obsolescence", "All depreciation is curable"],
    answer: 2,
    explanation: "External/economic obsolescence is always incurable because the owner cannot control factors outside the property."
  },
  {
    topic: "valuation",
    q: "NOI does NOT include which of the following?",
    options: ["Property taxes", "Insurance", "Mortgage payments (debt service)", "Maintenance costs"],
    answer: 2,
    explanation: "NOI = Gross Income − Vacancy − Operating Expenses. Debt service (mortgage) is NOT an operating expense."
  },
  {
    topic: "valuation",
    q: "A home with only one bathroom in a neighborhood where all homes have two would suffer from:",
    options: ["Physical depreciation", "Functional obsolescence", "External obsolescence", "No depreciation"],
    answer: 1,
    explanation: "Functional obsolescence is caused by outdated or inadequate design features within the property."
  },
  {
    topic: "valuation",
    q: "The principle that a buyer won't pay more than the cost of an equally desirable substitute is:",
    options: ["Principle of contribution", "Principle of substitution", "Principle of conformity", "Principle of anticipation"],
    answer: 1,
    explanation: "The principle of substitution underlies the sales comparison approach — buyers compare alternatives."
  },
  {
    topic: "valuation",
    q: "A property sold for $180,000 and rents for $1,500/month. The GRM is:",
    options: ["12", "120", "150", "1,500"],
    answer: 1,
    explanation: "GRM = Sale Price ÷ Gross Monthly Rent = $180,000 ÷ $1,500 = 120."
  },

  // ─── CONTRACTS & AGENCY (14 questions) ──────────────────────
  {
    topic: "contracts_agency",
    q: "Which is NOT required for a valid real estate contract?",
    options: ["Competent parties", "Earnest money deposit", "Legal purpose", "Written form"],
    answer: 1,
    explanation: "Earnest money is customary but NOT required. The five elements are: competent parties, offer/acceptance, consideration, legal purpose, and writing."
  },
  {
    topic: "contracts_agency",
    q: "The Statute of Frauds requires real estate contracts to be:",
    options: ["Notarized", "In writing", "Recorded", "Witnessed by two people"],
    answer: 1,
    explanation: "The Statute of Frauds requires real estate contracts to be in writing to be enforceable."
  },
  {
    topic: "contracts_agency",
    q: "A buyer makes an offer. The seller changes the price and sends it back. This is a:",
    options: ["Acceptance", "Counteroffer", "Rejection only", "Novation"],
    answer: 1,
    explanation: "A counteroffer rejects the original offer and creates a new offer. The original offer is dead."
  },
  {
    topic: "contracts_agency",
    q: "A contract entered into by a 16-year-old is:",
    options: ["Void", "Voidable by the minor", "Valid and enforceable", "Illegal"],
    answer: 1,
    explanation: "Contracts with minors are voidable — the minor can choose to void it, but the adult cannot."
  },
  {
    topic: "contracts_agency",
    q: "The remedy that forces a seller to complete the sale as agreed is:",
    options: ["Liquidated damages", "Compensatory damages", "Specific performance", "Rescission"],
    answer: 2,
    explanation: "Specific performance is a court order forcing the breaching party to perform — common for unique real property."
  },
  {
    topic: "contracts_agency",
    q: "An exclusive right to sell listing means the broker earns commission:",
    options: ["Only if the broker personally finds the buyer", "Only if any broker finds the buyer", "Regardless of who finds the buyer — even the owner", "Only if the sale closes within 30 days"],
    answer: 2,
    explanation: "Exclusive right to sell = broker earns commission no matter who sells the property, including the owner."
  },
  {
    topic: "contracts_agency",
    q: "Substituting a new party into a contract, releasing the original party, is called:",
    options: ["Assignment", "Novation", "Subordination", "Estoppel"],
    answer: 1,
    explanation: "Novation substitutes a new party or new terms and releases the original party from liability."
  },
  {
    topic: "contracts_agency",
    q: "A contract for an illegal purpose is:",
    options: ["Voidable", "Void", "Valid until challenged", "Enforceable if both parties agree"],
    answer: 1,
    explanation: "A contract for an illegal purpose is void — it has no legal effect, as if it never existed."
  },
  {
    topic: "contracts_agency",
    q: "Agency can be created by all of the following EXCEPT:",
    options: ["Express agreement", "Implied conduct", "Ratification", "Unilateral decision by the agent"],
    answer: 3,
    explanation: "Agency requires authorization from the principal. An agent cannot unilaterally decide to represent someone."
  },
  {
    topic: "contracts_agency",
    q: "The buyer's interest in property between contract and closing is called:",
    options: ["Legal title", "Equitable title", "Possessory interest", "Remainder interest"],
    answer: 1,
    explanation: "Equitable title is the buyer's interest after signing the contract but before receiving the deed at closing."
  },
  {
    topic: "contracts_agency",
    q: "A listing where only the broker who produces the buyer earns commission is a(n):",
    options: ["Exclusive right to sell", "Exclusive agency", "Open listing", "Net listing"],
    answer: 2,
    explanation: "An open listing is non-exclusive — multiple brokers can compete, and only the procuring cause earns commission."
  },
  {
    topic: "contracts_agency",
    q: "'Time is of the essence' in a contract means:",
    options: ["The contract must be signed quickly", "Deadlines are strictly enforced — missing one is a material breach", "The closing must happen within 30 days", "Time extensions are automatically granted"],
    answer: 1,
    explanation: "Time is of the essence means all deadlines are strict — failure to meet them constitutes a material breach."
  },
  {
    topic: "contracts_agency",
    q: "Which listing type is legal in NC but discouraged due to potential conflicts?",
    options: ["Exclusive right to sell", "Open listing", "Net listing", "Exclusive agency"],
    answer: 2,
    explanation: "Net listings (broker keeps everything above a set price) are legal in NC but discouraged due to conflict of interest."
  },
  {
    topic: "contracts_agency",
    q: "A broker's authority to bind the principal in a transaction comes from:",
    options: ["The broker's license", "The agency agreement with the principal", "The MLS membership", "State law automatically"],
    answer: 1,
    explanation: "The agent's authority comes from the principal through the agency agreement (listing contract, buyer agency agreement)."
  },

  // ─── FINANCING (9 questions) ────────────────────────────────
  {
    topic: "financing",
    q: "The minimum down payment for an FHA loan is:",
    options: ["0%", "3%", "3.5%", "5%"],
    answer: 2,
    explanation: "FHA requires a minimum 3.5% down payment (maximum LTV of 96.5%)."
  },
  {
    topic: "financing",
    q: "PMI is required on conventional loans when LTV exceeds:",
    options: ["70%", "75%", "80%", "90%"],
    answer: 2,
    explanation: "Private Mortgage Insurance is required when the loan-to-value ratio exceeds 80% (less than 20% down)."
  },
  {
    topic: "financing",
    q: "NC uses which security instrument for real estate loans?",
    options: ["Mortgage (two parties)", "Deed of Trust (three parties)", "Land contract", "Security agreement"],
    answer: 1,
    explanation: "NC uses a Deed of Trust with three parties: Trustor (borrower), Beneficiary (lender), and Trustee."
  },
  {
    topic: "financing",
    q: "One discount point equals:",
    options: ["1% of the sale price", "1% of the loan amount", "1% of the down payment", "$1,000"],
    answer: 1,
    explanation: "One discount point = 1% of the LOAN amount (not the sale price), paid upfront to reduce the interest rate."
  },
  {
    topic: "financing",
    q: "Which loan type allows 0% down payment for eligible veterans?",
    options: ["FHA", "Conventional", "VA", "USDA"],
    answer: 2,
    explanation: "VA loans allow 0% down payment for eligible veterans with no monthly mortgage insurance requirement."
  },
  {
    topic: "financing",
    q: "The document that creates the borrower's personal obligation to repay is the:",
    options: ["Deed of trust", "Promissory note", "Mortgage", "Settlement statement"],
    answer: 1,
    explanation: "The promissory note is the borrower's personal promise to repay — it creates personal liability."
  },
  {
    topic: "financing",
    q: "Fannie Mae operates in the:",
    options: ["Primary mortgage market", "Secondary mortgage market", "Federal Reserve system", "Insurance market"],
    answer: 1,
    explanation: "Fannie Mae buys existing loans on the secondary market, providing liquidity so lenders can make more loans."
  },
  {
    topic: "financing",
    q: "An ARM's interest rate is determined by:",
    options: ["The Federal Reserve rate only", "An index plus a margin", "The prime rate only", "The borrower's credit score"],
    answer: 1,
    explanation: "ARM rates = index (market rate) + margin (lender's profit). Caps limit how much the rate can change."
  },
  {
    topic: "financing",
    q: "Charging interest above the legal maximum rate is called:",
    options: ["Redlining", "Usury", "Predatory lending", "Steering"],
    answer: 1,
    explanation: "Usury is charging interest above the legal maximum rate — it is illegal."
  },

  // ─── PRACTICE & FAIR HOUSING (12 questions) ────────────────
  {
    topic: "practice",
    q: "The Fair Housing Act protects how many classes?",
    options: ["5", "6", "7", "9"],
    answer: 2,
    explanation: "Seven protected classes: Race, Color, Religion, National Origin, Sex, Familial Status, and Disability."
  },
  {
    topic: "practice",
    q: "Directing buyers away from certain neighborhoods based on race is called:",
    options: ["Blockbusting", "Redlining", "Steering", "Discrimination"],
    answer: 2,
    explanation: "Steering is directing buyers toward or away from neighborhoods based on protected class membership."
  },
  {
    topic: "practice",
    q: "Which law provides NO exemptions for race discrimination?",
    options: ["Fair Housing Act of 1968", "Civil Rights Act of 1866", "Americans with Disabilities Act", "Equal Credit Opportunity Act"],
    answer: 1,
    explanation: "The Civil Rights Act of 1866 prohibits ALL race discrimination with absolutely NO exemptions."
  },
  {
    topic: "practice",
    q: "The Mrs. Murphy exemption applies to:",
    options: ["All rental properties", "Owner-occupied buildings with 4 or fewer units", "Properties managed by brokers", "Commercial properties"],
    answer: 1,
    explanation: "The Mrs. Murphy exemption covers owner-occupied buildings with 4 or fewer units — but NEVER exempts race discrimination."
  },
  {
    topic: "practice",
    q: "A landlord refuses to allow a tenant to install grab bars in the bathroom. This violates:",
    options: ["Fair Housing Act — disability discrimination", "RESPA", "Truth in Lending Act", "No law is violated"],
    answer: 0,
    explanation: "Landlords must allow reasonable modifications for disabled tenants (at tenant's expense). Refusing violates the Fair Housing Act."
  },
  {
    topic: "practice",
    q: "Inducing panic selling by suggesting a protected class is moving in is called:",
    options: ["Steering", "Blockbusting", "Redlining", "Flipping"],
    answer: 1,
    explanation: "Blockbusting (panic peddling) is inducing owners to sell by suggesting property values will decline due to a protected class moving in."
  },
  {
    topic: "practice",
    q: "A real estate broker is involved in a transaction. Can any Fair Housing exemption apply?",
    options: ["Yes — the Mrs. Murphy exemption still applies", "Yes — if the owner qualifies", "No — broker involvement eliminates ALL exemptions", "Yes — for religious organizations"],
    answer: 2,
    explanation: "When a broker is involved, NO exemption applies. Full Fair Housing Act coverage is triggered."
  },
  {
    topic: "practice",
    q: "New multi-family buildings (4+ units) built after 1991 must:",
    options: ["Have all units wheelchair accessible", "Meet accessibility design requirements in common areas", "Provide free modifications to disabled tenants", "Have elevators regardless of height"],
    answer: 1,
    explanation: "New multi-family (4+ units after 1991) must have accessible common areas and adaptable units per Fair Housing Act."
  },
  {
    topic: "practice",
    q: "A reasonable accommodation differs from a reasonable modification in that:",
    options: ["Accommodations are physical changes; modifications are policy changes", "Modifications are physical changes at tenant's expense; accommodations are policy changes at landlord's expense", "They are the same thing", "Accommodations require court approval"],
    answer: 1,
    explanation: "Modification = physical change (tenant pays). Accommodation = policy/rule change (landlord's responsibility)."
  },
  {
    topic: "practice",
    q: "Refusing to lend in certain neighborhoods based on racial composition is:",
    options: ["Steering", "Blockbusting", "Redlining", "Usury"],
    answer: 2,
    explanation: "Redlining is refusing to lend or insure in areas based on racial/ethnic composition — illegal."
  },
  {
    topic: "practice",
    q: "Familial status protects:",
    options: ["All family members", "Families with children under 18", "Only single parents", "Only married couples"],
    answer: 1,
    explanation: "Familial status protects families with children under 18, including pregnant women and those in the process of adopting."
  },
  {
    topic: "practice",
    q: "Which listing gives the broker commission protection even if the owner finds the buyer?",
    options: ["Open listing", "Exclusive agency", "Exclusive right to sell", "Net listing"],
    answer: 2,
    explanation: "Exclusive right to sell guarantees the broker's commission regardless of who finds the buyer — even the owner."
  },

  // ─── FEDERAL DISCLOSURES (9 questions) ──────────────────────
  {
    topic: "disclosures",
    q: "The Loan Estimate must be provided within how many days of loan application?",
    options: ["1 business day", "3 business days", "5 business days", "7 business days"],
    answer: 1,
    explanation: "RESPA requires the Loan Estimate within 3 business days of the loan application."
  },
  {
    topic: "disclosures",
    q: "The Closing Disclosure must be received at least how many days before closing?",
    options: ["1 business day", "3 business days", "5 business days", "7 business days"],
    answer: 1,
    explanation: "The Closing Disclosure must be received at least 3 business days before closing."
  },
  {
    topic: "disclosures",
    q: "RESPA Section 8 prohibits:",
    options: ["Adjustable rate mortgages", "Kickbacks and unearned referral fees", "Balloon payments", "Prepayment penalties"],
    answer: 1,
    explanation: "RESPA Section 8 prohibits paying or receiving fees/kickbacks for referrals of settlement services."
  },
  {
    topic: "disclosures",
    q: "Lead-based paint disclosure is required for homes built before:",
    options: ["1960", "1970", "1978", "1985"],
    answer: 2,
    explanation: "Federal law requires lead paint disclosure for all residential properties built before 1978."
  },
  {
    topic: "disclosures",
    q: "The buyer must be given how many days to inspect for lead-based paint?",
    options: ["5 days", "7 days", "10 days", "14 days"],
    answer: 2,
    explanation: "Buyers must be given a 10-day opportunity to conduct a lead inspection (can be waived but must be offered)."
  },
  {
    topic: "disclosures",
    q: "The 3-day right of rescission under TILA applies to:",
    options: ["All mortgage loans", "Purchase money mortgages only", "Refinances and home equity loans only", "FHA loans only"],
    answer: 2,
    explanation: "The right of rescission applies to refinances and HELOCs — NOT to purchase money mortgages."
  },
  {
    topic: "disclosures",
    q: "The APR is typically higher than the note rate because it includes:",
    options: ["Property taxes", "Homeowner's insurance", "Certain closing costs and fees", "The down payment"],
    answer: 2,
    explanation: "APR includes the interest rate plus certain closing costs/fees, making it higher than the note rate alone."
  },
  {
    topic: "disclosures",
    q: "Which federal agency enforces RESPA and TILA?",
    options: ["FHA", "HUD", "CFPB (Consumer Financial Protection Bureau)", "Federal Reserve"],
    answer: 2,
    explanation: "The CFPB (Consumer Financial Protection Bureau) enforces RESPA and TILA."
  },
  {
    topic: "disclosures",
    q: "If a property is in a Special Flood Hazard Area and has a federally backed loan:",
    options: ["The owner must relocate", "Flood insurance is required", "The loan is automatically denied", "No special requirements apply"],
    answer: 1,
    explanation: "Properties in SFHAs with federally backed loans must carry flood insurance."
  },

  // ─── REAL ESTATE MATH (10 questions) ───────────────────────
  {
    topic: "math",
    q: "A home sells for $250,000 with a 6% commission. The listing broker gets 60% of the total commission. How much does the listing broker receive?",
    options: ["$6,000", "$7,500", "$9,000", "$15,000"],
    answer: 2,
    explanation: "$250,000 × 6% = $15,000 total commission. $15,000 × 60% = $9,000 to listing broker."
  },
  {
    topic: "math",
    q: "A property has an assessed value of $180,000 and a tax rate of 30 mills. What is the annual property tax?",
    options: ["$3,600", "$5,400", "$6,000", "$54,000"],
    answer: 1,
    explanation: "$180,000 × 0.030 (30 mills = $30 per $1,000) = $5,400 annual tax."
  },
  {
    topic: "math",
    q: "A buyer obtains a $240,000 loan at 5% interest. What is the monthly interest for the first payment?",
    options: ["$800", "$1,000", "$1,200", "$12,000"],
    answer: 1,
    explanation: "$240,000 × 5% = $12,000 annual interest. $12,000 ÷ 12 = $1,000 monthly interest."
  },
  {
    topic: "math",
    q: "A property sells for $320,000. The buyer puts 20% down. What is the loan amount?",
    options: ["$64,000", "$240,000", "$256,000", "$288,000"],
    answer: 2,
    explanation: "20% down = $64,000. Loan = $320,000 − $64,000 = $256,000. (Or: $320,000 × 80% = $256,000.)"
  },
  {
    topic: "math",
    q: "Using NC's 360-day method: Annual taxes are $3,600. Closing is March 15. What does the seller owe? (Seller pays through day before closing.)",
    options: ["$700", "$740", "$1,400", "$1,440"],
    answer: 1,
    explanation: "Daily rate: $3,600 ÷ 360 = $10/day. Jan (30) + Feb (30) + 14 days in March = 74 days. 74 × $10 = $740."
  },
  {
    topic: "math",
    q: "A lot is 150 feet wide and 200 feet deep. How many acres is it?",
    options: ["0.50 acres", "0.69 acres", "1.00 acres", "1.38 acres"],
    answer: 1,
    explanation: "150 × 200 = 30,000 sq ft. 30,000 ÷ 43,560 = 0.689 acres ≈ 0.69 acres."
  },
  {
    topic: "math",
    q: "A property generates $4,200/month gross rent and sold for $504,000. What is the GRM?",
    options: ["10", "12", "100", "120"],
    answer: 3,
    explanation: "GRM = Sale Price ÷ Gross Monthly Rent = $504,000 ÷ $4,200 = 120."
  },
  {
    topic: "math",
    q: "A $200,000 loan with 2 discount points costs the buyer how much in points?",
    options: ["$2,000", "$4,000", "$6,000", "$400"],
    answer: 1,
    explanation: "2 points × 1% of loan = 2% × $200,000 = $4,000."
  },
  {
    topic: "math",
    q: "A property has NOI of $36,000 and a cap rate of 9%. What is the property value?",
    options: ["$324,000", "$360,000", "$400,000", "$3,240"],
    answer: 2,
    explanation: "Value = NOI ÷ Cap Rate = $36,000 ÷ 0.09 = $400,000."
  },
  {
    topic: "math",
    q: "A home is worth $300,000. It is assessed at 80% of market value. The tax rate is $2.50 per $100 of assessed value. Annual tax is:",
    options: ["$4,800", "$6,000", "$7,500", "$2,400"],
    answer: 1,
    explanation: "Assessed value: $300,000 × 80% = $240,000. Tax: $240,000 ÷ 100 × $2.50 = $6,000."
  }
];
