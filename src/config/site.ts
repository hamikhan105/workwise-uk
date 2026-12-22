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
  seoTitle: "Gulf Opportunities — GCC Careers, HSE Safety Jobs, Free Tools & Courses",
  description:
    "International job and safety career platform for UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain. Browse 12 verified GCC job sectors led by Health & Safety (OSHA, IOSH, NEBOSH), Engineering, Medical, Oil & Gas, Trades, and IT — plus free career & gratuity tools.",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://gulfopportunities.com",
  supportEmail: "hello@gulfopportunities.com",
  businessEmail: "partners@gulfopportunities.com",
  location: "Dubai, United Arab Emirates (GCC Regional Desk)",
  servicesUrl: "https://zibahub-studio.online/",
  announcement: {
    badge: "12 GCC SECTORS",
    text: "Gulf Opportunities now covers 12 GCC job sectors (HSE, Engineering, Medical, Oil & Gas, Trades & IT) + free CV & UAE Gratuity tools.",
    href: "/jobs",
  },
} as const;

export const GCC_COUNTRIES: CountryInfo[] = [
  {
    code: "AE",
    name: "UAE",
    currency: "AED",
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ruwais", "Jebel Ali"],
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    currency: "SAR",
    cities: ["Riyadh", "Jeddah", "Dammam", "Jubail", "NEOM / Tabuk"],
  },
  {
    code: "QA",
    name: "Qatar",
    currency: "QAR",
    cities: ["Doha", "Ras Laffan", "Mesaieed", "Lusail"],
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
  "ISO 45001",
  "First Aid Certification",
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
 * 12 Main Gulf Job Categories (Health & Safety prioritized #1)
 */
export const JOB_CATEGORIES: JobCategory[] = [
  {
    slug: "health-safety",
    label: "Health & Safety",
    subtitle: "HSE, OSH, Fire & Environmental",
    priority: true,
    sampleRoles: [
      "HSE Officer",
      "HSE Engineer",
      "Safety Officer",
      "Safety Supervisor",
      "Safety Inspector",
      "HSE Manager",
      "Fire & Safety Officer",
      "Environmental Officer",
      "Occupational Health & Safety Officer",
    ],
    popularCredentials: ["NEBOSH IGC", "IOSH Managing Safely", "OSHA 30 Hours", "ISO 45001", "First Aid Certification"],
  },
  {
    slug: "engineering",
    label: "Engineering",
    subtitle: "Civil, Electrical, Mechanical, MEP",
    sampleRoles: [
      "Civil Engineer",
      "Mechanical Engineer",
      "Electrical Engineer",
      "HVAC Engineer",
      "Structural Engineer",
      "Site Engineer",
      "Project Engineer",
      "QA/QC Engineer",
      "Planning Engineer",
      "MEP Engineer",
      "Chemical Engineer",
      "Petroleum Engineer",
    ],
  },
  {
    slug: "medical-healthcare",
    label: "Medical & Healthcare",
    subtitle: "Doctors, Nurses, Pharmacists",
    sampleRoles: [
      "General Physician",
      "Specialist Doctor",
      "Registered Nurse",
      "Staff Nurse",
      "Pharmacist",
      "Medical Laboratory Technician",
      "Radiology Technician",
      "Dental Assistant",
      "Medical Receptionist",
      "Physiotherapist",
      "Medical Coding Specialist",
      "Healthcare Assistant",
    ],
    popularCredentials: ["DHA License", "DOH License", "MOH License", "SCFHS License", "QCHP / DHP License"],
  },
  {
    slug: "construction",
    label: "Construction",
    subtitle: "Mason, Scaffolder, Carpenter",
    sampleRoles: [
      "Construction Manager",
      "Civil Supervisor",
      "Site Supervisor",
      "Mason",
      "Steel Fixer",
      "Shuttering Carpenter",
      "Scaffolder",
      "Tile Mason",
      "Painter",
      "Gypsum Carpenter",
      "Heavy Equipment Operator",
      "Surveyor",
    ],
  },
  {
    slug: "plumbing-technical",
    label: "Plumbing & Technical",
    subtitle: "Plumber, Electrician, HVAC",
    sampleRoles: [
      "Plumber",
      "Plumbing Technician",
      "Plumbing Supervisor",
      "Pipe Fitter",
      "Pipe Fabricator",
      "Welder",
      "Electrician",
      "HVAC Technician",
      "AC Technician",
      "Refrigeration Technician",
      "Mechanical Technician",
      "Maintenance Technician",
    ],
  },
  {
    slug: "oil-gas",
    label: "Oil & Gas",
    subtitle: "Rig, Pipeline, NDT, Welding",
    sampleRoles: [
      "Oil & Gas Engineer",
      "Drilling Engineer",
      "Rig Operator",
      "Instrument Technician",
      "Pipeline Engineer",
      "Welding Inspector",
      "NDT Technician",
      "Mechanical Supervisor",
      "Electrical Technician",
      "Process Operator",
    ],
  },
  {
    slug: "it-computer",
    label: "IT & Computer",
    subtitle: "Developer, Networking, Cybersecurity",
    sampleRoles: [
      "IT Support Engineer",
      "Software Developer",
      "Web Developer",
      "Frontend Developer",
      "Backend Developer",
      "Network Engineer",
      "Cybersecurity Analyst",
      "System Administrator",
      "Data Analyst",
      "Database Administrator",
      "Graphic Designer",
      "Digital Marketing Specialist",
    ],
  },
  {
    slug: "driving-transport",
    label: "Driving & Transport",
    subtitle: "Driver, Operator, Logistics",
    sampleRoles: [
      "Light Vehicle Driver",
      "Heavy Truck Driver",
      "Bus Driver",
      "Trailer Driver",
      "Delivery Driver",
      "Forklift Operator",
      "Crane Operator",
      "Logistics Coordinator",
      "Transport Supervisor",
    ],
  },
  {
    slug: "hotel-hospitality",
    label: "Hotel & Hospitality",
    subtitle: "Chef, Waiter, Housekeeping",
    sampleRoles: [
      "Chef",
      "Head Chef",
      "Cook",
      "Waiter",
      "Waitress",
      "Barista",
      "Restaurant Manager",
      "Kitchen Helper",
      "Housekeeping Supervisor",
      "Room Attendant",
      "Hotel Receptionist",
    ],
  },
  {
    slug: "security",
    label: "Security",
    subtitle: "Security Guard, CCTV, Fire Safety",
    sampleRoles: [
      "Security Guard",
      "Security Supervisor",
      "CCTV Operator",
      "Fire Watcher",
      "Firefighter",
      "Loss Prevention Officer",
      "Security Manager",
    ],
  },
  {
    slug: "office-administration",
    label: "Office & Administration",
    subtitle: "Accountant, HR, Data Entry",
    sampleRoles: [
      "Accountant",
      "Assistant Accountant",
      "HR Officer",
      "HR Manager",
      "Office Assistant",
      "Data Entry Operator",
      "Admin Officer",
      "Receptionist",
      "Document Controller",
      "Secretary",
      "Procurement Officer",
      "Storekeeper",
    ],
  },
  {
    slug: "sales-marketing",
    label: "Sales & Marketing",
    subtitle: "Sales, Marketing, Customer Service",
    sampleRoles: [
      "Sales Executive",
      "Sales Manager",
      "Marketing Executive",
      "Digital Marketer",
      "Business Development Manager",
      "Retail Sales Associate",
      "Customer Service Representative",
      "Call Center Agent",
    ],
  },
];

export const HEADER_NAV: NavItem[] = [
  { label: "Jobs", href: "/jobs" },
  { label: "Tools", href: "/tools" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  { label: "Services", href: "/services" },
];

export const FOOTER_COLUMNS = {
  platform: [
    { label: "Find Gulf Jobs (12 Sectors)", href: "/jobs" },
    { label: "Health & Safety (HSE) Jobs", href: "/jobs?category=health-safety" },
    { label: "Free Safety & Career Tools", href: "/tools" },
    { label: "Gulf CV Builder (PDF)", href: "/tools/cv-builder" },
    { label: "UAE Gratuity Calculator", href: "/tools/uae-gratuity-calculator" },
    { label: "TRIR / LTIFR Calculator", href: "/tools/trir-ltifr-calculator" },
    { label: "Post a Job", href: "/post-a-job" },
  ],
  resources: [
    { label: "GCC Career & HSE Blog", href: "/blog" },
    { label: "Accredited Courses & Licenses", href: "/resources" },
    { label: "Our Services", href: "/services" },
    { label: "About Gulf Opportunities", href: "/about" },
    { label: "Contact & Scam Reports", href: "/contact" },
    { label: "Admin Moderation", href: "/admin" },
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
    slug: "cv-builder",
    href: "/tools/cv-builder",
    eyebrow: "CAREER · PHASE 1",
    title: "Gulf CV Builder (PDF)",
    description:
      "Build an ATS-friendly GCC CV with NEBOSH/IOSH/OSHA or DHA/MOH credential blocks, visa status, and instant print-ready PDF export. Runs 100% locally in your browser.",
    highlights: ["2 ATS templates", "Instant PDF export", "Zero server storage"],
    badge: "Live · Free",
    phase: 1,
    lastUpdated: "2026-12-20",
    sourceLabel: "GCC Employer ATS Formatting Standards",
  },
  {
    slug: "uae-gratuity-calculator",
    href: "/tools/uae-gratuity-calculator",
    eyebrow: "GCC LABOR LAW · PHASE 1",
    title: "UAE Gratuity Calculator",
    description:
      "Calculate UAE end-of-service benefits under Federal Decree-Law No. 33 of 2021 (Article 51) with pro-rata partial years, unpaid leave deduction, and the 2-year cap.",
    highlights: ["21 & 30-day tiers", "2-year statutory cap", "Step-by-step formula"],
    badge: "Live · MOHRE Aligned",
    phase: 1,
    lastUpdated: "2026-12-20",
    sourceLabel: "UAE Federal Decree-Law No. 33 of 2021 (Art. 51)",
  },
  {
    slug: "trir-ltifr-calculator",
    href: "/tools/trir-ltifr-calculator",
    eyebrow: "SAFETY KPI · PHASE 1",
    title: "TRIR & LTIFR Calculator",
    description:
      "Compute Total Recordable Incident Rate (OSHA 200,000-hr base), Lost Time Injury Frequency Rate (IOGP 1,000,000-hr base), DART Rate, and Severity Rate with formulas.",
    highlights: ["OSHA 200k base", "IOGP 1M base", "DART & Severity"],
    badge: "Live · OSHA / IOGP",
    phase: 1,
    lastUpdated: "2026-12-20",
    sourceLabel: "OSHA 29 CFR 1904 & IOGP Safety Data Method",
  },
  {
    slug: "ats-checker",
    href: "/tools#roadmap",
    eyebrow: "CAREER · PHASE 2",
    title: "GCC ATS Keyword Checker",
    description:
      "Compare your CV against Gulf job descriptions to highlight missing NEBOSH, DHA, MEP, ISO 45001, and sector keywords.",
    highlights: ["Keyword gap score", "12-sector lexicon", "Formatting audit"],
    badge: "Phase 2",
    phase: 2,
    lastUpdated: "Planned",
    sourceLabel: "Gulf Employer Hiring Standards",
  },
  {
    slug: "risk-assessment-matrix",
    href: "/tools#roadmap",
    eyebrow: "FIELD SAFETY · PHASE 2",
    title: "5×5 Risk Assessment Matrix & JSA",
    description:
      "Interactive likelihood-severity scoring matrix and Job Safety Analysis (JSA) builder using the ISO 45001 hierarchy of controls.",
    highlights: ["5×5 scoring", "Control hierarchy", "Printable sheet"],
    badge: "Phase 2",
    phase: 2,
    lastUpdated: "Planned",
    sourceLabel: "ISO 45001 / HSE HSG65",
  },
  {
    slug: "heat-stress",
    href: "/tools#roadmap",
    eyebrow: "GCC COMPLIANCE · PHASE 2",
    title: "Gulf Heat Stress & Noise Exposure",
    description:
      "Heat index / WBGT work-rest ratios aligned with GCC midday break mandates, plus OSHA/NIOSH TWA noise exposure limits.",
    highlights: ["WBGT / Heat Index", "Midday break rules", "NIOSH / OSHA TWA"],
    badge: "Phase 2",
    phase: 2,
    lastUpdated: "Planned",
    sourceLabel: "GCC Ministry Labor & NIOSH / OSHA",
  },
];
