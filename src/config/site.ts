export interface NavItem {
  label: string;
  href: string;
}

export type GccCountry =
  | "UAE"
  | "Saudi Arabia"
  | "Qatar"
  | "Oman"
  | "Kuwait"
  | "Bahrain";

export interface CountryInfo {
  code: string;
  name: GccCountry;
  currency: string;
  cities: string[];
}

export interface JobCategory {
  slug: string;
  label: string;
  subtitle: string;
  priority?: boolean;
  sampleRoles: string[];
  popularCredentials?: string[];
}

export interface ToolSummary {
  slug: string;
  href: string;
  title: string;
  eyebrow: string;
  description: string;
  highlights: string[];
  badge: string;
  phase: 1 | 2;
  lastUpdated: string;
  sourceLabel: string;
}

export const SITE_CONFIG = {
  name: "Gulf Opportunities",
  shortName: "GULF OPPORTUNITIES",
  tagline: "Find · Apply · Grow",
  seoTitle: "Gulf Opportunities — GCC Careers, HSE Certifications, Safety Tools & Salary Guides",
  description:
    "International recruitment, career development, HSE certifications directory, and practical safety toolkit for UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain.",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://gulf-opportunities.vercel.app",
  supportEmail: "hello@gulfopportunities.com",
  businessEmail: "partners@gulfopportunities.com",
  location: "Dubai, United Arab Emirates (GCC Regional Desk)",
  servicesUrl: "https://zibahub-studio.online/",
  announcement: {
    badge: "6 GCC MARKETS",
    text: "Explore 15 GCC career sectors, 10 official HSE certification guides, interactive safety calculators & salary benchmarks.",
    href: "/jobs",
  },
} as const;

export const GCC_COUNTRIES: CountryInfo[] = [
  {
    code: "AE",
    name: "UAE",
    currency: "AED",
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ruwais", "Jebel Ali", "Ajman"],
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    currency: "SAR",
    cities: ["Riyadh", "Jeddah", "Dammam", "Jubail", "NEOM / Tabuk", "Khobar"],
  },
  {
    code: "QA",
    name: "Qatar",
    currency: "QAR",
    cities: ["Doha", "Ras Laffan", "Mesaieed", "Lusail", "Al Wakrah"],
  },
  {
    code: "OM",
    name: "Oman",
    currency: "OMR",
    cities: ["Muscat", "Sohar", "Duqm", "Salalah"],
  },
  {
    code: "KW",
    name: "Kuwait",
    currency: "KWD",
    cities: ["Kuwait City", "Ahmadi", "Mina Al-Ahmadi", "Shuaiba"],
  },
  {
    code: "BH",
    name: "Bahrain",
    currency: "BHD",
    cities: ["Manama", "Sitra", "Hidd", "Muharraq"],
  },
];

/**
 * Certifications & Professional Licenses (Strictly search filters — NOT main job categories)
 */
export const CERTIFICATIONS_AND_LICENSES = [
  // HSE / Safety Certifications
  "NEBOSH IGC",
  "NEBOSH Diploma",
  "IOSH Managing Safely",
  "OSHA 30 Hours",
  "OSHA 10 Hours",
  "OSHA 510 / 511",
  "ASP / CSP",
  "ISO 45001",
  "First Aid Certification",
  "Fire Safety",
  "Risk Assessment",
  // Medical & Healthcare Licenses
  "DHA License",
  "DOH License",
  "MOH License",
  "SCFHS License",
  "QCHP / DHP License",
  // Technical / Industry Licenses
  "GCC Driving License",
  "SIRA / PSBD Security",
  "ASNT / NDT Level II",
] as const;

export const EXPERIENCE_LEVELS = [
  "Fresh / 0-1 year",
  "2-5 years",
  "5-10 years",
  "10+ years",
] as const;

export const QUALIFICATION_LEVELS = [
  "Matric / High School",
  "Diploma / Trade Certificate",
  "Bachelor's Degree",
  "Master's / Doctorate",
] as const;

export const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Rotation",
] as const;

/**
 * 15 Main Gulf Job Categories (Health & Safety prioritized #1)
 * Preserves legacy slugs so all existing bookmarks and deep links remain valid.
 */
export const JOB_CATEGORIES: JobCategory[] = [
  {
    slug: "health-safety",
    label: "HSE & Safety",
    subtitle: "HSE Officer, Safety Manager, Fire & OSH",
    priority: true,
    sampleRoles: [
      "HSE Officer",
      "HSE Engineer",
      "Safety Officer",
      "Safety Supervisor",
      "HSE Manager",
      "Fire & Safety Officer",
      "Occupational Health & Safety Specialist",
    ],
    popularCredentials: [
      "NEBOSH IGC",
      "NEBOSH Diploma",
      "IOSH Managing Safely",
      "OSHA 30 Hours",
      "ISO 45001",
    ],
  },
  {
    slug: "civil-engineering",
    label: "Civil Engineering",
    subtitle: "Structural, Infrastructure, QA/QC, Site",
    sampleRoles: [
      "Civil Engineer",
      "Structural Engineer",
      "Site Engineer",
      "QA/QC Civil Engineer",
      "Planning Engineer",
      "Quantity Surveyor",
    ],
  },
  {
    slug: "mechanical-engineering",
    label: "Mechanical Engineering",
    subtitle: "MEP, Rotating Equipment, Piping, HVAC Design",
    sampleRoles: [
      "Mechanical Engineer",
      "MEP Engineer",
      "HVAC Engineer",
      "Piping Engineer",
      "Maintenance Engineer",
      "Rotating Equipment Engineer",
    ],
  },
  {
    slug: "electrical-engineering",
    label: "Electrical Engineering",
    subtitle: "Power Systems, HV/LV, Substations, ELV",
    sampleRoles: [
      "Electrical Engineer",
      "Substation Engineer",
      "ELV Engineer",
      "Instrumentation & Control Engineer",
      "Testing & Commissioning Engineer",
    ],
  },
  {
    slug: "oil-gas",
    label: "Oil & Gas",
    subtitle: "Upstream, Offshore, Rig, Pipeline, NDT",
    sampleRoles: [
      "Petroleum Engineer",
      "Drilling Engineer",
      "Process Operator",
      "Pipeline Engineer",
      "Welding Inspector",
      "NDT Technician",
    ],
    popularCredentials: ["ASNT / NDT Level II", "NEBOSH IGC", "ISO 45001"],
  },
  {
    slug: "construction",
    label: "Construction",
    subtitle: "Site Supervision, Scaffolding, Steel & Civil Trades",
    sampleRoles: [
      "Construction Manager",
      "Site Supervisor",
      "Scaffolder",
      "Steel Fixer",
      "Shuttering Carpenter",
      "Heavy Equipment Operator",
    ],
  },
  {
    slug: "medical-healthcare",
    label: "Medical & Healthcare",
    subtitle: "Doctors, Pharmacists, Lab & Allied Health",
    sampleRoles: [
      "General Physician",
      "Specialist Doctor",
      "Pharmacist",
      "Medical Laboratory Technician",
      "Radiology Technician",
      "Physiotherapist",
    ],
    popularCredentials: [
      "DHA License",
      "DOH License",
      "MOH License",
      "SCFHS License",
      "QCHP / DHP License",
    ],
  },
  {
    slug: "nursing",
    label: "Nursing",
    subtitle: "ICU, ER, Registered Staff & Occupational Health Nurses",
    sampleRoles: [
      "Registered Nurse (RN)",
      "ICU Nurse",
      "Emergency Room Nurse",
      "Occupational Health Nurse",
      "Pediatric Nurse",
      "Charge Nurse",
    ],
    popularCredentials: [
      "DHA License",
      "DOH License",
      "MOH License",
      "SCFHS License",
      "QCHP / DHP License",
    ],
  },
  {
    slug: "plumbing-technical",
    label: "Plumbing & HVAC",
    subtitle: "Plumber, Pipe Fitter, HVAC & MEP Technicians",
    sampleRoles: [
      "Plumber",
      "HVAC Technician",
      "Pipe Fitter",
      "AC & Chiller Technician",
      "Industrial Electrician",
      "BMS Technician",
    ],
  },
  {
    slug: "it-computer",
    label: "IT & Software",
    subtitle: "Full-Stack, Cloud, Cybersecurity, Networking",
    sampleRoles: [
      "Software Engineer",
      "IT Support Engineer",
      "Network Engineer",
      "Cybersecurity Analyst",
      "Cloud DevOps Engineer",
      "Data Analyst",
    ],
  },
  {
    slug: "driving-transport",
    label: "Logistics & Driving",
    subtitle: "Heavy/Light Drivers, Crane, Fleet & Supply Chain",
    sampleRoles: [
      "Heavy Truck Driver",
      "Light Vehicle Driver",
      "Crane Operator",
      "Forklift Operator",
      "Logistics Coordinator",
      "Warehouse Supervisor",
    ],
    popularCredentials: ["GCC Driving License"],
  },
  {
    slug: "security",
    label: "Security",
    subtitle: "SIRA/PSBD Guards, CCTV, Fire Watch & Loss Prevention",
    sampleRoles: [
      "Security Guard",
      "Security Supervisor",
      "CCTV Operator",
      "Fire Watcher",
      "Industrial Firefighter",
    ],
    popularCredentials: ["SIRA / PSBD Security", "Fire Safety", "First Aid Certification"],
  },
  {
    slug: "hotel-hospitality",
    label: "Hospitality",
    subtitle: "Culinary, Front Office, Food Safety & Operations",
    sampleRoles: [
      "Executive Chef",
      "Sous Chef",
      "Front Office Supervisor",
      "Food Safety Officer",
      "Housekeeping Supervisor",
      "Restaurant Manager",
    ],
  },
  {
    slug: "environmental-engineering",
    label: "Environmental Engineering",
    subtitle: "EIA, Sustainability, Waste, Water & ESG Compliance",
    sampleRoles: [
      "Environmental Engineer",
      "Environmental Compliance Officer",
      "ESG & Sustainability Specialist",
      "Waste Management Engineer",
      "Water Treatment Engineer",
    ],
    popularCredentials: ["ISO 45001", "NEBOSH Diploma"],
  },
  {
    slug: "office-administration",
    label: "Administration & Finance",
    subtitle: "Accounting, HR, Procurement & Document Control",
    sampleRoles: [
      "Accountant",
      "Finance Manager",
      "HR Officer",
      "Document Controller",
      "Procurement Officer",
      "Operations Administrator",
    ],
  },
];

export const HEADER_NAV: NavItem[] = [
  { label: "Jobs", href: "/jobs" },
  { label: "Certifications", href: "/certifications" },
  { label: "Learning", href: "/learning" },
  { label: "Safety Tools", href: "/tools" },
  { label: "Salary Guide", href: "/salary-guide" },
  { label: "Blog", href: "/blog" },
];

export const FOOTER_COLUMNS = {
  platform: [
    { label: "Find GCC Jobs (15 Sectors)", href: "/jobs" },
    { label: "HSE & Safety Jobs", href: "/jobs?category=health-safety" },
    { label: "HSE Certifications Directory", href: "/certifications" },
    { label: "HSE Learning Center", href: "/learning" },
    { label: "GCC Salary Guide", href: "/salary-guide" },
    { label: "Post a Job", href: "/post-a-job" },
  ],
  toolsAndPortals: [
    { label: "All Safety & Career Tools", href: "/tools" },
    { label: "5×5 Risk Assessment Calculator", href: "/tools/risk-assessment-calculator" },
    { label: "TRIR & LTIFR Calculator", href: "/tools/trir-ltifr-calculator" },
    { label: "Safety Observation Tracker", href: "/tools/safety-observation-tracker" },
    { label: "Field Safety Checklists", href: "/tools/safety-checklists" },
    { label: "HSE Document Templates", href: "/tools/hse-templates" },
    { label: "Gulf CV Builder (PDF)", href: "/tools/cv-builder" },
    { label: "UAE Gratuity Calculator", href: "/tools/uae-gratuity-calculator" },
  ],
  accountsAndCompany: [
    { label: "Candidate Dashboard", href: "/candidate" },
    { label: "Employer Portal", href: "/employer" },
    { label: "Admin Panel", href: "/admin" },
    { label: "Official Training Directories", href: "/resources" },
    { label: "Career & Employer Services", href: "/services" },
    { label: "About Gulf Opportunities", href: "/about" },
    { label: "Contact & Scam Reports", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Disclaimer & Anti-Scam", href: "/disclaimer" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Newsletter Unsubscribe", href: "/newsletter/unsubscribe" },
  ],
} as const;

export const PLATFORM_TOOLS: ToolSummary[] = [
  {
    slug: "risk-assessment-calculator",
    href: "/tools/risk-assessment-calculator",
    eyebrow: "FIELD SAFETY · INTERACTIVE",
    title: "5×5 Risk Assessment Calculator",
    description:
      "Calculate initial and residual risk ratings (Likelihood × Severity) using the ISO 45001 Hierarchy of Controls, with printable JSA summary.",
    highlights: ["5×5 matrix", "Residual risk score", "ISO 45001 controls"],
    badge: "Live · Free",
    phase: 1,
    lastUpdated: "2026-12-23",
    sourceLabel: "ISO 45001:2018 & HSE HSG65",
  },
  {
    slug: "trir-ltifr-calculator",
    href: "/tools/trir-ltifr-calculator",
    eyebrow: "SAFETY KPI · INTERACTIVE",
    title: "Incident Rate (TRIR) & LTIFR Calculator",
    description:
      "Compute Total Recordable Incident Rate (OSHA 200,000-hr base), Lost Time Injury Frequency Rate (IOGP 1,000,000-hr base), DART, and Severity Rate.",
    highlights: ["OSHA 200k base", "IOGP 1M base", "DART & Severity"],
    badge: "Live · OSHA / IOGP",
    phase: 1,
    lastUpdated: "2026-12-23",
    sourceLabel: "OSHA 29 CFR 1904 & IOGP Safety Data Method",
  },
  {
    slug: "safety-observation-tracker",
    href: "/tools/safety-observation-tracker",
    eyebrow: "SITE HSE · INTERACTIVE",
    title: "Safety Observation Tracker",
    description:
      "Log unsafe acts, unsafe conditions, near misses, and positive safety interventions with priority tracking, CSV export, and browser storage.",
    highlights: ["Near-miss log", "Corrective actions", "CSV & print export"],
    badge: "Live · Free",
    phase: 1,
    lastUpdated: "2026-12-23",
    sourceLabel: "ISO 45001 Clause 10.2 Incident & Nonconformity",
  },
  {
    slug: "safety-checklists",
    href: "/tools/safety-checklists",
    eyebrow: "INSPECTIONS · 4 CHECKLISTS",
    title: "PPE, Fire, Height & Manual Handling Checklists",
    description:
      "Run interactive site inspection checklists for PPE, Fire Safety, Working at Height, and Manual Handling with live compliance scoring and PDF print.",
    highlights: ["4 full checklists", "Compliance % score", "Print-to-PDF"],
    badge: "Live · Free",
    phase: 1,
    lastUpdated: "2026-12-23",
    sourceLabel: "OSHA 1926 / NFPA / UAE & GCC Civil Defence",
  },
  {
    slug: "hse-templates",
    href: "/tools/hse-templates",
    eyebrow: "DOCUMENTATION · TEMPLATES",
    title: "HSE Document Templates Hub",
    description:
      "Ready-to-use, customizable printable templates for Toolbox Talks, Job Safety Analysis (JSA), Permit to Work (PTW), Method Statements, and Incident Reports.",
    highlights: ["PTW & JSA forms", "Toolbox Talk sheet", "Print / download"],
    badge: "Live · Free",
    phase: 1,
    lastUpdated: "2026-12-23",
    sourceLabel: "GCC Contractor HSE Management Best Practices",
  },
  {
    slug: "cv-builder",
    href: "/tools/cv-builder",
    eyebrow: "CAREER · ATS READY",
    title: "Gulf CV Builder (PDF)",
    description:
      "Build an ATS-friendly GCC CV with NEBOSH/IOSH/OSHA or DHA/MOH credential blocks, visa status, and instant print-ready PDF export. 100% browser-local.",
    highlights: ["2 ATS templates", "Instant PDF export", "Zero server storage"],
    badge: "Live · Free",
    phase: 1,
    lastUpdated: "2026-12-23",
    sourceLabel: "GCC Employer ATS Formatting Standards",
  },
  {
    slug: "uae-gratuity-calculator",
    href: "/tools/uae-gratuity-calculator",
    eyebrow: "GCC LABOR LAW · MOHRE",
    title: "UAE Gratuity Calculator",
    description:
      "Calculate UAE end-of-service benefits under Federal Decree-Law No. 33 of 2021 (Article 51) with pro-rata partial years, unpaid leave deduction, and 2-year cap.",
    highlights: ["21 & 30-day tiers", "2-year statutory cap", "Step-by-step formula"],
    badge: "Live · MOHRE Aligned",
    phase: 1,
    lastUpdated: "2026-12-23",
    sourceLabel: "UAE Federal Decree-Law No. 33 of 2021 (Art. 51)",
  },
];
