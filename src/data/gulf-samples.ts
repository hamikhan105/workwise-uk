import type { GccCountry } from "@/config/site";

/**
 * CLEARLY LABELLED SAMPLE DATA (PHASE 1)
 * ---------------------------------------------------------------------------
 * Every record below carries `isSample: true` so it can be visually marked
 * in development and removed cleanly in production once live Supabase rows
 * are approved in `/admin`.
 * Covers all 12 Gulf Job Categories across UAE, Saudi Arabia, Qatar, Oman,
 * Kuwait, and Bahrain — with Health & Safety (HSE / OSH) prioritized #1.
 */

export type JobSourceType = "employer" | "admin" | "permitted_feed";
export type JobStatus = "pending" | "approved" | "rejected" | "expired";
export type JobContractType = "Full-time" | "Part-time" | "Contract" | "Rotation";
export type JobExperienceLevel =
  | "Fresh / 0-1 year"
  | "2-5 years"
  | "5-10 years"
  | "10+ years";
export type JobQualificationLevel =
  | "Matric / High School"
  | "Diploma / Trade Certificate"
  | "Bachelor's Degree"
  | "Master's / Doctorate";

export interface GulfJob {
  id: string;
  slug: string;
  title: string;
  company: string;
  country: GccCountry;
  city: string;
  category: string;
  categoryLabel: string;
  experienceLevel: JobExperienceLevel;
  qualification: JobQualificationLevel;
  certificates: string[];
  salaryMin: number;
  salaryMax: number;
  salaryCurrency: string;
  salaryUsdMonthly: number;
  contractType: JobContractType;
  sourceType: JobSourceType;
  sourceName: string;
  applyUrl: string;
  postedAt: string;
  expiresAt: string;
  status: JobStatus;
  isFeatured: boolean;
  isSample: true;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export interface GulfArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: "GCC Labor Law" | "Certifications" | "Site Safety" | "Career & Anti-Scam";
  author: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  isSponsored: boolean;
  sponsorName?: string;
  isSample: true;
  disclaimer: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
}

export interface AffiliateResource {
  id: string;
  slug: string;
  title: string;
  providerName: string;
  accreditationInfo: string;
  category: "NEBOSH" | "IOSH" | "OSHA" | "Official Portal";
  description: string;
  targetUrl: string;
  isSponsored: boolean;
  isActive: boolean;
  clicksCount: number;
  isSample: true;
}

export interface AdSlotConfig {
  slotKey: string;
  label: string;
  placement: string;
  enabled: boolean;
  slotCode: string;
}

export const SAMPLE_GULF_JOBS: GulfJob[] = [
  // 1. Health & Safety (High Priority) — UAE
  {
    id: "sample-hse-1",
    slug: "senior-hse-officer-nebosh-igc-abu-dhabi-uae",
    title: "Senior HSE Officer (NEBOSH IGC Certified)",
    company: "Sample Infrastructure Contractor (Placeholder)",
    country: "UAE",
    city: "Abu Dhabi",
    category: "health-safety",
    categoryLabel: "Health & Safety",
    experienceLevel: "5-10 years",
    qualification: "Bachelor's Degree",
    certificates: ["NEBOSH IGC", "IOSH Managing Safely", "ISO 45001"],
    salaryMin: 11000,
    salaryMax: 14500,
    salaryCurrency: "AED",
    salaryUsdMonthly: 3500,
    contractType: "Full-time",
    sourceType: "employer",
    sourceName: "Employer Direct Submission (Sample)",
    applyUrl: "https://example.com/apply/uae-hse-officer",
    postedAt: "2026-12-21T08:00:00Z",
    expiresAt: "2027-02-20T23:59:59Z",
    status: "approved",
    isFeatured: true,
    isSample: true,
    summary:
      "Lead daily site safety inspections, permit-to-work verification, and OSHAD/Abu Dhabi compliance reporting on a multi-zone civil infrastructure project.",
    responsibilities: [
      "Conduct daily hazard identification tours, toolbox talks, and lifting/excavation safety audits.",
      "Review contractor RAMS, Job Safety Analyses (JSA), and confined space entry permits.",
      "Maintain monthly TRIR, LTIFR, and near-miss KPI dashboards for project leadership.",
    ],
    requirements: [
      "Verifiable NEBOSH IGC and IOSH Managing Safely / ISO 45001.",
      "5+ years of GCC civil or infrastructure HSE experience.",
    ],
    benefits: [
      "UAE employment visa & medical insurance",
      "Annual return ticket & statutory gratuity",
    ],
  },
  // 1b. Health & Safety — Saudi Arabia
  {
    id: "sample-hse-2",
    slug: "hse-manager-fire-safety-riyadh-saudi-arabia",
    title: "HSE Manager & Fire Safety Lead",
    company: "Sample Giga-Project Engineering KSA (Placeholder)",
    country: "Saudi Arabia",
    city: "Riyadh",
    category: "health-safety",
    categoryLabel: "Health & Safety",
    experienceLevel: "10+ years",
    qualification: "Bachelor's Degree",
    certificates: ["NEBOSH Diploma", "NEBOSH IGC", "OSHA 30 Hours", "ISO 45001"],
    salaryMin: 24000,
    salaryMax: 32000,
    salaryCurrency: "SAR",
    salaryUsdMonthly: 7400,
    contractType: "Full-time",
    sourceType: "employer",
    sourceName: "Employer Direct Submission (Sample)",
    applyUrl: "https://example.com/apply/ksa-hse-manager",
    postedAt: "2026-12-20T09:30:00Z",
    expiresAt: "2027-02-25T23:59:59Z",
    status: "approved",
    isFeatured: true,
    isSample: true,
    summary:
      "Direct a 12-person HSE & Fire Safety team across high-rise commercial packages in Riyadh, ensuring ISO 45001 governance and seasonal heat-stress compliance.",
    responsibilities: [
      "Own the project HSE Management Plan and executive safety committee reporting.",
      "Oversee subcontractor onboarding, crane/scaffolding inspections, and emergency drills.",
    ],
    requirements: [
      "NEBOSH Diploma (or OHS degree) + ISO 45001 and OSHA 30.",
      "10+ years progressive construction HSE leadership in the GCC.",
    ],
    benefits: ["Housing & transport allowance", "Family medical & annual leave ticket"],
  },
  // 2. Engineering — UAE
  {
    id: "sample-eng-1",
    slug: "mep-site-engineer-civil-dubai-uae",
    title: "MEP & Site Project Engineer (HVAC / Electrical)",
    company: "Sample Gulf MEP Engineering LLC (Placeholder)",
    country: "UAE",
    city: "Dubai",
    category: "engineering",
    categoryLabel: "Engineering",
    experienceLevel: "5-10 years",
    qualification: "Bachelor's Degree",
    certificates: ["OSHA 30 Hours", "GCC Driving License"],
    salaryMin: 12000,
    salaryMax: 16000,
    salaryCurrency: "AED",
    salaryUsdMonthly: 3800,
    contractType: "Full-time",
    sourceType: "employer",
    sourceName: "Employer Direct Submission (Sample)",
    applyUrl: "https://example.com/apply/dubai-mep-engineer",
    postedAt: "2026-12-21T07:00:00Z",
    expiresAt: "2027-02-22T23:59:59Z",
    status: "approved",
    isFeatured: false,
    isSample: true,
    summary:
      "Coordinate HVAC, electrical, and plumbing drawings, QA/QC inspections, and authority approvals for commercial high-rise towers in Dubai.",
    responsibilities: [
      "Supervise MEP installation, testing & commissioning, and site planning schedules.",
      "Coordinate with civil, structural, and HSE teams to resolve clashes on site.",
    ],
    requirements: [
      "B.Eng in Mechanical or Electrical Engineering.",
      "5+ years UAE/GCC MEP construction experience.",
    ],
    benefits: ["UAE employment visa & medical", "Car/transport allowance"],
  },
  // 3. Medical & Healthcare — UAE / KSA
  {
    id: "sample-med-1",
    slug: "registered-staff-nurse-dha-licensed-dubai-uae",
    title: "Registered Staff Nurse (DHA / MOH Licensed)",
    company: "Sample Specialist Medical Center (Placeholder)",
    country: "UAE",
    city: "Dubai",
    category: "medical-healthcare",
    categoryLabel: "Medical & Healthcare",
    experienceLevel: "2-5 years",
    qualification: "Bachelor's Degree",
    certificates: ["DHA License", "MOH License", "First Aid Certification"],
    salaryMin: 8000,
    salaryMax: 11000,
    salaryCurrency: "AED",
    salaryUsdMonthly: 2600,
    contractType: "Full-time",
    sourceType: "admin",
    sourceName: "Admin Verified Entry (Sample)",
    applyUrl: "https://example.com/apply/dubai-registered-nurse",
    postedAt: "2026-12-20T11:00:00Z",
    expiresAt: "2027-02-18T23:59:59Z",
    status: "approved",
    isFeatured: true,
    isSample: true,
    summary:
      "Deliver outpatient and inpatient clinical care in a multi-specialty medical facility in Dubai with active DHA eligibility or license.",
    responsibilities: [
      "Perform patient assessments, medication administration, and electronic charting.",
      "Maintain strict infection-control, clinical safety, and DHA documentation standards.",
    ],
    requirements: [
      "B.Sc. Nursing with active DHA License or Eligibility Letter (MOH/DOH transferable welcomed).",
      "2+ years clinical hospital or polyclinic experience + BLS/First Aid.",
    ],
    benefits: ["Tax-free AED salary & license renewal support", "Medical insurance & paid annual leave"],
  },
  // 4. Construction — Qatar
  {
    id: "sample-con-1",
    slug: "civil-scaffolding-site-supervisor-doha-qatar",
    title: "Site Construction & Scaffolding Supervisor",
    company: "Sample Civil Builders Qatar (Placeholder)",
    country: "Qatar",
    city: "Doha",
    category: "construction",
    categoryLabel: "Construction",
    experienceLevel: "5-10 years",
    qualification: "Diploma / Trade Certificate",
    certificates: ["IOSH Managing Safely", "First Aid Certification"],
    salaryMin: 6500,
    salaryMax: 8500,
    salaryCurrency: "QAR",
    salaryUsdMonthly: 2050,
    contractType: "Contract",
    sourceType: "employer",
    sourceName: "Employer Direct Submission (Sample)",
    applyUrl: "https://example.com/apply/qatar-construction-supervisor",
    postedAt: "2026-12-19T10:00:00Z",
    expiresAt: "2027-02-15T23:59:59Z",
    status: "approved",
    isFeatured: false,
    isSample: true,
    summary:
      "Supervise shuttering carpenters, steel fixers, masons, and scaffolding crews on a commercial stadium & hospitality precinct in Doha.",
    responsibilities: [
      "Assign daily crew targets and verify scaffold tagging, concrete pours, and rebar drawings.",
      "Enforce PPE compliance and safe working-at-height controls with site HSE officers.",
    ],
    requirements: [
      "Diploma in Civil Engineering or Trade Supervision + 5+ years GCC site experience.",
    ],
    benefits: ["Company accommodation, transport & medical"],
  },
  // 5. Plumbing & Technical — Saudi Arabia
  {
    id: "sample-plm-1",
    slug: "hvac-plumbing-maintenance-technician-jeddah-saudi-arabia",
    title: "HVAC, Plumbing & Pipe Fitting Technician",
    company: "Sample Technical Facilities KSA (Placeholder)",
    country: "Saudi Arabia",
    city: "Jeddah",
    category: "plumbing-technical",
    categoryLabel: "Plumbing & Technical",
    experienceLevel: "2-5 years",
    qualification: "Diploma / Trade Certificate",
    certificates: ["OSHA 10 Hours"],
    salaryMin: 2600,
    salaryMax: 3800,
    salaryCurrency: "SAR",
    salaryUsdMonthly: 850,
    contractType: "Full-time",
    sourceType: "employer",
    sourceName: "Employer Direct Submission (Sample)",
    applyUrl: "https://example.com/apply/ksa-hvac-plumber",
    postedAt: "2026-12-18T12:00:00Z",
    expiresAt: "2027-02-14T23:59:59Z",
    status: "approved",
    isFeatured: false,
    isSample: true,
    summary:
      "Install, troubleshoot, and maintain commercial chilled-water HVAC units, booster pumps, and copper/PPR plumbing lines in Jeddah.",
    responsibilities: [
      "Execute preventive maintenance on split/package AC systems and sanitary piping.",
      "Respond to urgent facility maintenance tickets safely using LOTO procedures.",
    ],
    requirements: [
      "Technical Diploma / ITI in Plumbing, HVAC, or Refrigeration.",
      "2+ years commercial maintenance experience.",
    ],
    benefits: ["Free shared accommodation & transport", "Iqama & medical insurance provided"],
  },
  // 6. Oil & Gas — Qatar
  {
    id: "sample-oil-1",
    slug: "welding-inspector-ndt-technician-ras-laffan-qatar",
    title: "Oil & Gas Welding Inspector & NDT Technician",
    company: "Sample Energy Services Qatar (Placeholder)",
    country: "Qatar",
    city: "Ras Laffan",
    category: "oil-gas",
    categoryLabel: "Oil & Gas",
    experienceLevel: "5-10 years",
    qualification: "Diploma / Trade Certificate",
    certificates: ["ASNT / NDT Level II", "NEBOSH IGC", "OSHA 30 Hours"],
    salaryMin: 15000,
    salaryMax: 20000,
    salaryCurrency: "QAR",
    salaryUsdMonthly: 4800,
    contractType: "Rotation",
    sourceType: "admin",
    sourceName: "Admin Verified Entry (Sample)",
    applyUrl: "https://example.com/apply/qatar-ndt-inspector",
    postedAt: "2026-12-19T14:00:00Z",
    expiresAt: "2027-02-12T23:59:59Z",
    status: "approved",
    isFeatured: false,
    isSample: true,
    summary:
      "Perform UT, RT, MT, and PT pipeline weld inspections during onshore LNG maintenance turnarounds in Ras Laffan.",
    responsibilities: [
      "Verify WPS/PQR compliance, weld fit-ups, and NDT reports per ASME codes.",
      "Adhere strictly to Permit-to-Work (PTW) and H2S safety rules on site.",
    ],
    requirements: [
      "ASNT NDT Level II (UT/MT/PT) and CSWIP 3.1 or AWS CWI.",
      "5+ years oil & gas pipeline or refinery inspection experience.",
    ],
    benefits: ["Rotation camp accommodation & meals", "Medical insurance"],
  },
  // 7. IT & Computer — UAE
  {
    id: "sample-it-1",
    slug: "full-stack-software-developer-it-support-dubai-uae",
    title: "Full-Stack Web Developer & Cloud IT Engineer",
    company: "Sample Digital Systems LLC (Placeholder)",
    country: "UAE",
    city: "Dubai",
    category: "it-computer",
    categoryLabel: "IT & Computer",
    experienceLevel: "2-5 years",
    qualification: "Bachelor's Degree",
    certificates: [],
    salaryMin: 11000,
    salaryMax: 15500,
    salaryCurrency: "AED",
    salaryUsdMonthly: 3600,
    contractType: "Full-time",
    sourceType: "employer",
    sourceName: "Employer Direct Submission (Sample)",
    applyUrl: "https://example.com/apply/dubai-fullstack-dev",
    postedAt: "2026-12-21T06:30:00Z",
    expiresAt: "2027-02-28T23:59:59Z",
    status: "approved",
    isFeatured: false,
    isSample: true,
    summary:
      "Build TypeScript/Next.js enterprise web portals, API integrations, and secure cloud infrastructure for GCC logistics and enterprise clients.",
    responsibilities: [
      "Develop responsive React/Next.js interfaces and PostgreSQL/REST backend APIs.",
      "Maintain application security, automated testing, and performance monitoring.",
    ],
    requirements: [
      "B.Sc. Computer Science / Software Engineering or equivalent portfolio.",
      "2+ years production TypeScript, React, Node.js, and SQL experience.",
    ],
    benefits: ["UAE residency visa & medical", "Hybrid work flexibility"],
  },
  // 8. Driving & Transport — Kuwait
  {
    id: "sample-drv-1",
    slug: "heavy-truck-trailer-driver-forklift-ahmadi-kuwait",
    title: "Heavy Truck & Trailer Driver (GCC Licensed)",
    company: "Sample Gulf Freight & Logistics Kuwait (Placeholder)",
    country: "Kuwait",
    city: "Ahmadi",
    category: "driving-transport",
    categoryLabel: "Driving & Transport",
    experienceLevel: "2-5 years",
    qualification: "Matric / High School",
    certificates: ["GCC Driving License", "First Aid Certification"],
    salaryMin: 320,
    salaryMax: 450,
    salaryCurrency: "KWD",
    salaryUsdMonthly: 1250,
    contractType: "Full-time",
    sourceType: "permitted_feed",
    sourceName: "Permitted Partner Feed (Sample)",
    applyUrl: "https://example.com/apply/kuwait-heavy-driver",
    postedAt: "2026-12-17T09:00:00Z",
    expiresAt: "2027-02-08T23:59:59Z",
    status: "approved",
    isFeatured: false,
    isSample: true,
    summary:
      "Operate heavy commercial trailers and industrial delivery vehicles across Ahmadi and Shuaiba industrial corridors with strict defensive driving standards.",
    responsibilities: [
      "Perform pre-trip vehicle safety inspections and secure cargo loads properly.",
      "Maintain accurate delivery manifests and obey all speed/IVMS rules.",
    ],
    requirements: [
      "Valid Kuwait / GCC Heavy Vehicle Driving License with clean safety record.",
    ],
    benefits: ["Accommodation & overtime pay", "Kuwait residency visa & health coverage"],
  },
  // 9. Hotel & Hospitality — Bahrain
  {
    id: "sample-hos-1",
    slug: "commis-chef-hospitality-supervisor-manama-bahrain",
    title: "Chef de Partie & Kitchen Operations Lead",
    company: "Sample Bayfront Hotel Bahrain (Placeholder)",
    country: "Bahrain",
    city: "Manama",
    category: "hotel-hospitality",
    categoryLabel: "Hotel & Hospitality",
    experienceLevel: "2-5 years",
    qualification: "Diploma / Trade Certificate",
    certificates: ["First Aid Certification"],
    salaryMin: 400,
    salaryMax: 600,
    salaryCurrency: "BHD",
    salaryUsdMonthly: 1325,
    contractType: "Full-time",
    sourceType: "employer",
    sourceName: "Employer Direct Submission (Sample)",
    applyUrl: "https://example.com/apply/bahrain-chef",
    postedAt: "2026-12-18T08:00:00Z",
    expiresAt: "2027-02-19T23:59:59Z",
    status: "approved",
    isFeatured: false,
    isSample: true,
    summary:
      "Lead hot-kitchen prep, buffet presentation, and HACCP food hygiene compliance for a 4-star hospitality venue in Manama.",
    responsibilities: [
      "Manage line cooks, kitchen helpers, and daily food-safety temperature logs.",
      "Control portion consistency and kitchen waste across breakfast and dinner service.",
    ],
    requirements: [
      "Culinary Diploma or 3+ years hotel/restaurant kitchen experience.",
      "Knowledge of HACCP food safety standards.",
    ],
    benefits: ["Duty meals, staff accommodation & service charge share"],
  },
  // 10. Security — UAE
  {
    id: "sample-sec-1",
    slug: "sira-security-guard-cctv-fire-watcher-dubai-uae",
    title: "Security Guard, CCTV Operator & Fire Watcher",
    company: "Sample Commercial Security Services LLC (Placeholder)",
    country: "UAE",
    city: "Dubai",
    category: "security",
    categoryLabel: "Security",
    experienceLevel: "Fresh / 0-1 year",
    qualification: "Matric / High School",
    certificates: ["SIRA / PSBD Security", "First Aid Certification"],
    salaryMin: 2400,
    salaryMax: 3200,
    salaryCurrency: "AED",
    salaryUsdMonthly: 760,
    contractType: "Full-time",
    sourceType: "admin",
    sourceName: "Admin Verified Entry (Sample)",
    applyUrl: "https://example.com/apply/dubai-security-guard",
    postedAt: "2026-12-20T07:30:00Z",
    expiresAt: "2027-02-24T23:59:59Z",
    status: "approved",
    isFeatured: false,
    isSample: true,
    summary:
      "Monitor access control gates, CCTV control rooms, and hot-work fire watch posts across commercial towers and logistics parks in Dubai.",
    responsibilities: [
      "Verify visitor IDs, log vehicle movements, and patrol assigned zones.",
      "Report fire hazards or security incidents immediately to the control supervisor.",
    ],
    requirements: [
      "High school / Matric certificate with clear English communication.",
      "Valid SIRA license (or SIRA training sponsorship provided by employer — zero applicant fees).",
    ],
    benefits: ["Free UAE visa, uniform, shared accommodation & transport"],
  },
  // 11. Office & Administration — Oman
  {
    id: "sample-adm-1",
    slug: "accountant-hr-document-controller-muscat-oman",
    title: "Accountant & Project Document Controller",
    company: "Sample Industrial Trading Oman (Placeholder)",
    country: "Oman",
    city: "Muscat",
    category: "office-administration",
    categoryLabel: "Office & Administration",
    experienceLevel: "2-5 years",
    qualification: "Bachelor's Degree",
    certificates: [],
    salaryMin: 650,
    salaryMax: 950,
    salaryCurrency: "OMR",
    salaryUsdMonthly: 2080,
    contractType: "Full-time",
    sourceType: "permitted_feed",
    sourceName: "Permitted Partner Feed (Sample)",
    applyUrl: "https://example.com/apply/oman-accountant-admin",
    postedAt: "2026-12-16T10:00:00Z",
    expiresAt: "2027-02-10T23:59:59Z",
    status: "approved",
    isFeatured: false,
    isSample: true,
    summary:
      "Manage accounts payable/receivable, VAT reconciliation, payroll entries, and ISO project document control in Muscat.",
    responsibilities: [
      "Prepare monthly trial balances, supplier reconciliations, and WPS payroll sheets.",
      "Maintain organized digital logs of contracts, LPOs, and safety submittals.",
    ],
    requirements: [
      "Bachelor's in Accounting, Commerce, or Business Administration.",
      "Proficiency in Excel, Tally/QuickBooks, or ERP systems.",
    ],
    benefits: ["Oman employment visa & medical insurance", "Annual leave & bonus"],
  },
  // 12. Sales & Marketing — Saudi Arabia
  {
    id: "sample-sal-1",
    slug: "sales-executive-customer-service-riyadh-saudi-arabia",
    title: "B2B Sales Executive & Business Development Representative",
    company: "Sample Industrial PPE & Safety Supply KSA (Placeholder)",
    country: "Saudi Arabia",
    city: "Riyadh",
    category: "sales-marketing",
    categoryLabel: "Sales & Marketing",
    experienceLevel: "2-5 years",
    qualification: "Bachelor's Degree",
    certificates: ["GCC Driving License"],
    salaryMin: 6000,
    salaryMax: 9000,
    salaryCurrency: "SAR",
    salaryUsdMonthly: 2000,
    contractType: "Full-time",
    sourceType: "employer",
    sourceName: "Employer Direct Submission (Sample)",
    applyUrl: "https://example.com/apply/ksa-sales-executive",
    postedAt: "2026-12-21T05:00:00Z",
    expiresAt: "2027-02-26T23:59:59Z",
    status: "approved",
    isFeatured: false,
    isSample: true,
    summary:
      "Grow B2B accounts for industrial PPE, gas detection, and fire-safety equipment with EPC contractors across Riyadh and Dammam.",
    responsibilities: [
      "Manage client quotations, CRM pipeline, and monthly sales targets.",
      "Coordinate with procurement officers and safety managers on product demos.",
    ],
    requirements: [
      "Bachelor's degree + 2+ years B2B sales or industrial marketing experience in KSA.",
      "Valid Saudi driving license; Arabic & English fluency preferred.",
    ],
    benefits: ["Base salary + transparent commission + fuel allowance"],
  },
  // Expired test listing (automatically hidden by filterActiveUniqueJobs)
  {
    id: "sample-expired-1",
    slug: "expired-sample-hse-coordinator-sharjah-uae",
    title: "Expired Sample Listing (Auto-Hidden from Public Board)",
    company: "Sample Archived Listing",
    country: "UAE",
    city: "Sharjah",
    category: "health-safety",
    categoryLabel: "Health & Safety",
    experienceLevel: "2-5 years",
    qualification: "Diploma / Trade Certificate",
    certificates: ["NEBOSH IGC"],
    salaryMin: 7000,
    salaryMax: 9000,
    salaryCurrency: "AED",
    salaryUsdMonthly: 2200,
    contractType: "Full-time",
    sourceType: "admin",
    sourceName: "Admin Entry (Expired Test)",
    applyUrl: "https://example.com/apply/expired",
    postedAt: "2025-10-01T08:00:00Z",
    expiresAt: "2025-11-01T23:59:59Z",
    status: "expired",
    isFeatured: false,
    isSample: true,
    summary: "Used to verify automatic expired-listing filtering.",
    responsibilities: ["Archived test listing."],
    requirements: ["Archived test listing."],
    benefits: ["Archived test listing."],
  },
];

export const SAMPLE_GULF_ARTICLES: GulfArticle[] = [
  {
    slug: "uae-gratuity-law-guide-2026-article-51",
    title: "UAE End-of-Service Gratuity Explained (Federal Decree-Law No. 33 of 2021)",
    excerpt:
      "Exactly how full-time private-sector employees in the UAE calculate end-of-service benefits on basic salary, partial years, unpaid leave, and the 2-year cap.",
    category: "GCC Labor Law",
    author: "Gulf Opportunities Editorial (Sample)",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-20",
    readTime: "6 min read",
    isSponsored: false,
    isSample: true,
    disclaimer:
      "General informational guide based on UAE Federal Decree-Law No. 33 of 2021 (Article 51). Not formal legal advice; verify official settlement figures via MOHRE.",
    sections: [
      {
        heading: "1. Basic Salary Only — Allowances Are Excluded",
        paragraphs: [
          "Under Article 51 of UAE Federal Decree-Law No. 33 of 2021 (effective 2 February 2022), end-of-service gratuity is calculated strictly on the employee's last drawn monthly basic wage. Housing, transport, site, food, and overtime allowances are excluded unless your employment contract explicitly states otherwise.",
        ],
      },
      {
        heading: "2. The 21-Day and 30-Day Service Tiers",
        paragraphs: [
          "Employees must complete at least one full year of continuous service to qualify. Days of unpaid absence from work do not count toward service length.",
        ],
        bullets: [
          "Less than 1 year of continuous service: 0 AED statutory gratuity.",
          "First 5 years of service: 21 calendar days of basic wage per year.",
          "Each year beyond 5 years: 30 calendar days of basic wage per year.",
          "Statutory ceiling: Total end-of-service gratuity shall not exceed two years' total basic wage (24 months of basic salary).",
        ],
      },
    ],
    faqs: [
      {
        question: "Does resignation reduce UAE gratuity under the current law?",
        answer:
          "No. Under UAE Federal Decree-Law No. 33 of 2021, the old unlimited-contract resignation reductions (1/3 and 2/3) were abolished. Full-time employees who complete at least 1 year of continuous service receive the full statutory 21/30-day gratuity calculation.",
      },
      {
        question: "How is daily basic wage calculated in the UAE?",
        answer:
          "MOHRE standard practice divides monthly basic salary by 30 calendar days: Daily Basic Wage = Monthly Basic Salary / 30.",
      },
    ],
  },
  {
    slug: "nebosh-igc-vs-iosh-vs-osha-30-gulf-hse-careers",
    title: "NEBOSH IGC vs IOSH Managing Safely vs OSHA 30: Which Matters Most in the Gulf?",
    excerpt:
      "A practical comparison of cost, level, hiring expectations across UAE, Saudi Arabia, and Qatar, and how to verify accredited training providers.",
    category: "Certifications",
    author: "Gulf Opportunities Editorial (Sample)",
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-19",
    readTime: "7 min read",
    isSponsored: false,
    isSample: true,
    disclaimer:
      "Independent career guidance. Gulf Opportunities is not affiliated with OSHA, IOSH, or NEBOSH. Always verify training providers on the official awarding body directory.",
    sections: [
      {
        heading: "Why Awarding Bodies Matter in GCC Recruitment",
        paragraphs: [
          "Across UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain, Tier-1 engineering consultants, oil & gas operators, and giga-project contractors use specific HSE credentials as minimum shortlisting filters.",
        ],
        bullets: [
          "NEBOSH IGC: The most widely requested baseline qualification for HSE Officer and Senior HSE Officer roles across all 6 GCC countries.",
          "IOSH Managing Safely: Excellent entry point for site supervisors, junior officers, and project engineers managing safety alongside operations.",
          "OSHA 30-Hour (Construction or General Industry): Frequently required on US-affiliated defense, industrial, and EPC projects, especially alongside NEBOSH IGC.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I get a Gulf HSE Officer job with only IOSH Managing Safely?",
        answer:
          "Entry-level and junior site safety roles in Bahrain, Oman, or smaller contractors sometimes accept IOSH Managing Safely, but most mid-to-senior UAE, Saudi, and Qatar HSE Officer roles require NEBOSH IGC as a minimum.",
      },
      {
        question: "Does Gulf Opportunities issue OSHA, IOSH, or NEBOSH certificates?",
        answer:
          "No. Only officially accredited learning partners and awarding bodies issue those qualifications. Any future quiz certificates on Gulf Opportunities are strictly 'Certificates of Completion' and not official OSHA, IOSH, or NEBOSH credentials.",
      },
    ],
  },
  {
    slug: "how-to-spot-fake-gulf-job-offers-scam-checklist",
    title: "7 Red Flags of Fake Gulf Job Offers & Recruitment Scams",
    excerpt:
      "Legitimate GCC employers never ask job seekers to pay visa processing, medical, or agency fees upfront. Learn how to verify real offers before sending documents.",
    category: "Career & Anti-Scam",
    author: "Gulf Opportunities Trust Desk (Sample)",
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-18",
    readTime: "5 min read",
    isSponsored: false,
    isSample: true,
    disclaimer:
      "Safety and consumer protection guidance. Report any suspicious listing on Gulf Opportunities immediately using the Report button on the job page.",
    sections: [
      {
        heading: "Zero-Fee Rule Across GCC Labor Laws",
        paragraphs: [
          "Under UAE, Saudi, Qatari, and other GCC labor regulations, employers bear statutory recruitment and employment visa costs—not job applicants. Any recruiter demanding Western Union, crypto, or bank transfers for 'offer letter stamping', 'visa insurance', or 'embassy clearance' is running a scam.",
        ],
        bullets: [
          "Free email domains (@gmail.com, @yahoo.com) claiming to represent major oil & gas operators.",
          "Instant job offers issued without a technical or HR interview.",
          "Requests for upfront payment for medical tests, travel agency vouchers, or work permits.",
          "Unverifiable company trade license numbers or newly registered lookalike domains.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Gulf Opportunities ever charge applicants to apply for jobs?",
        answer:
          "Never. Browsing jobs, applying to employers, and using our CV and safety calculators are 100% free for job seekers.",
      },
    ],
  },
  {
    slug: "trir-vs-ltifr-gcc-hse-reporting-explained",
    title: "TRIR vs LTIFR: How GCC Oil, Gas & Construction Projects Report Safety KPIs",
    excerpt:
      "Understand the difference between OSHA's 200,000-hour TRIR base and IOGP's 1,000,000-hour LTIFR base used on major Middle East EPC sites.",
    category: "Site Safety",
    author: "Gulf Opportunities Editorial (Sample)",
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-20",
    readTime: "5 min read",
    isSponsored: false,
    isSample: true,
    disclaimer:
      "Informational safety KPI reference based on OSHA 29 CFR 1904 and IOGP reporting methodologies. Always follow your client/operator's contractual HSE reporting manual.",
    sections: [
      {
        heading: "Why Two Different Multipliers Exist (200,000 vs 1,000,000)",
        paragraphs: [
          "OSHA's TRIR (Total Recordable Incident Rate) uses a 200,000-hour base—representing 100 full-time workers working 40 hours per week for 50 weeks. By contrast, IOGP and most GCC national oil companies report LTIFR (Lost Time Injury Frequency Rate) per 1,000,000 man-hours worked.",
        ],
        bullets: [
          "TRIR = (Total Recordable Incidents × 200,000) / Total Hours Worked",
          "LTIFR (IOGP) = (Lost Time Injuries × 1,000,000) / Total Hours Worked",
          "Never compare a 200,000-base rate directly against a 1,000,000-base rate without normalizing by a factor of 5.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are First Aid Cases (FAC) included in TRIR?",
        answer:
          "No. Under OSHA 29 CFR 1904, First Aid only cases are excluded from recordable incidents. Recordables include fatalities, days-away cases, restricted work/transfer cases, and medical treatment beyond first aid.",
      },
    ],
  },
];

export const SAMPLE_AFFILIATE_RESOURCES: AffiliateResource[] = [
  {
    id: "aff-1",
    slug: "nebosh-official-learning-partner-directory",
    title: "NEBOSH Official Learning Partner Finder",
    providerName: "NEBOSH Official Directory",
    accreditationInfo: "Official Awarding Body Verification Portal (Non-affiliate)",
    category: "Official Portal",
    description:
      "Verify whether a UAE, Saudi, Qatar, or online training institute is an officially accredited NEBOSH Gold, Silver, or Bronze Learning Partner before paying fees.",
    targetUrl: "https://www.nebosh.org.uk/where-to-study/",
    isSponsored: false,
    isActive: true,
    clicksCount: 0,
    isSample: true,
  },
  {
    id: "aff-2",
    slug: "iosh-official-training-provider-directory",
    title: "IOSH Approved Training Provider Directory",
    providerName: "IOSH Official Portal",
    accreditationInfo: "Official Awarding Body Verification Portal (Non-affiliate)",
    category: "Official Portal",
    description:
      "Search and confirm approved IOSH Managing Safely and Working Safely course providers across the Middle East.",
    targetUrl: "https://iosh.com/training-and-skills/find-a-training-provider/",
    isSponsored: false,
    isActive: true,
    clicksCount: 0,
    isSample: true,
  },
  {
    id: "aff-3",
    slug: "osha-outreach-training-official-guide",
    title: "OSHA Outreach Training Program (10 & 30-Hour) Official Guide",
    providerName: "U.S. Department of Labor — OSHA",
    accreditationInfo: "Official OSHA Outreach Provider Verification (Non-affiliate)",
    category: "Official Portal",
    description:
      "Check authorized OSHA Outreach Training Program providers and confirm valid DOL card issuance rules.",
    targetUrl: "https://www.osha.gov/training/outreach",
    isSponsored: false,
    isActive: true,
    clicksCount: 0,
    isSample: true,
  },
  {
    id: "aff-4",
    slug: "sample-accredited-nebosh-partner-slot",
    title: "Sample Accredited NEBOSH IGC Online Course (Partner Slot)",
    providerName: "Accredited Partner Placeholder (Replace in Admin)",
    accreditationInfo: "Sample Slot — Must Hold Verified NEBOSH Learning Partner ID",
    category: "NEBOSH",
    description:
      "Placeholder affiliate course slot demonstrating transparent rel=\"sponsored\" attribution and click tracking. Replace with a verified accredited partner URL in /admin.",
    targetUrl: "https://www.nebosh.org.uk/qualifications/nebosh-international-general-certificate/",
    isSponsored: true,
    isActive: true,
    clicksCount: 0,
    isSample: true,
  },
];

export const DEFAULT_AD_SLOTS: AdSlotConfig[] = [
  {
    slotKey: "home_mid",
    label: "Homepage Mid Banner",
    placement: "Between Jobs and Free Tools sections",
    enabled: false,
    slotCode: "",
  },
  {
    slotKey: "jobs_inline",
    label: "Jobs Board Inline Slot",
    placement: "Below filter bar, never covering buttons",
    enabled: false,
    slotCode: "",
  },
  {
    slotKey: "tool_below_result",
    label: "Tool Result Footer Slot",
    placement: "Below calculator output & formula card",
    enabled: false,
    slotCode: "",
  },
  {
    slotKey: "blog_inline",
    label: "Blog Article End Slot",
    placement: "After article content & FAQ section",
    enabled: false,
    slotCode: "",
  },
];
