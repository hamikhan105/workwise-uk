export type AegisRoute =
  | "home"
  | "jobs"
  | "certifications"
  | "tools"
  | "dashboard"
  | "blog"
  | "resources";

export type CountrySlug =
  | "all"
  | "uae"
  | "saudi"
  | "qatar"
  | "oman"
  | "kuwait"
  | "bahrain";

export type HomeTab = "latest" | "featured" | "country";
export type CertTab = "OSHA" | "IOSH" | "NEBOSH" | "Compare";
export type ToolsTab = "All" | "Career" | "Safety" | "Calculators";
export type DashboardTab = "saved" | "applications" | "cvs" | "profile";
export type PreviewListState = "populated" | "loading" | "empty" | "error";
export type SortOption = "newest" | "salary" | "closing";
export type ImageKey = "hero" | "oilGas" | "construction" | "renewables" | "maritime";
export type BadgeTone = "success" | "warning" | "error" | "neutral";

export interface AegisJob {
  id: string;
  title: string;
  company: string;
  verified: boolean;
  sector: "Oil & Gas" | "Construction" | "Renewables" | "Maritime";
  imageKey: Exclude<ImageKey, "hero">;
  city: string;
  countrySlug: Exclude<CountrySlug, "all">;
  countryLabel: string;
  salaryDisplay: string;
  salaryUsdMonthly: number;
  cert: "NEBOSH IGC" | "NEBOSH Diploma" | "OSHA 30" | "IOSH Managing Safely" | "CSP";
  certGroup: "NEBOSH" | "OSHA" | "IOSH" | "CSP";
  experience: "Mid" | "Senior" | "Lead";
  experienceLabel: string;
  postedDaysAgo: number;
  postedLabel: string;
  closingDays: number;
  status: {
    type: BadgeTone;
    label: string;
  };
  featured: boolean;
  summary: string;
}

export interface GccCountryProfile {
  slug: Exclude<CountrySlug, "all">;
  name: string;
  short: string;
  code: string;
  hubs: string;
  avgPackage: string;
  regulator: string;
  openHighlight: string;
}

export interface SectorProfile {
  id: string;
  kicker: string;
  title: string;
  desc: string;
  imageKey: Exclude<ImageKey, "hero">;
  rolesCount: number;
  filterKeyword: string;
}

export interface CertificationItem {
  id: string;
  group: "NEBOSH" | "OSHA" | "IOSH";
  code: string;
  title: string;
  level: string;
  duration: string;
  costRange: string;
  gccDemand: string;
  recognition: string[];
  badge: {
    type: BadgeTone;
    label: string;
  };
}

export interface SafetyToolItem {
  id: string;
  category: "Career" | "Safety" | "Calculators";
  title: string;
  badge: string;
  desc: string;
  href?: string;
}

export interface EditorialPost {
  id: string;
  tag: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  imageKey: Exclude<ImageKey, "hero">;
}

export interface RegulatoryResource {
  code: string;
  title: string;
  scope: string;
  updated: string;
}

export interface SubmittedApplication {
  jobId: string;
  title: string;
  company: string;
  location: string;
  submittedAt: string;
  cert: string;
  status: string;
}

export interface AegisImageAsset {
  src: string;
  fallback: string;
  alt: string;
  caption: string;
}

function makeEditorialSvg(
  label: string,
  subtitle: string,
  motif: ImageKey
): string {
  const accent = "#D8CBB3";
  const motifs: Record<ImageKey, string> = {
    hero: `
      <rect x="44" y="150" width="88" height="230" fill="#292926" stroke="${accent}" stroke-opacity="0.35"/>
      <rect x="150" y="90" width="76" height="290" fill="#292926" stroke="${accent}" stroke-opacity="0.48"/>
      <line x1="188" y1="42" x2="188" y2="90" stroke="${accent}" stroke-width="2"/>
      <circle cx="188" cy="36" r="6" fill="#2F6BFF"/>
      <path d="M262 380 L262 118 L382 118 L382 380" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.52"/>
      <line x1="262" y1="180" x2="382" y2="180" stroke="${accent}" stroke-opacity="0.32"/>
      <line x1="262" y1="242" x2="382" y2="242" stroke="${accent}" stroke-opacity="0.32"/>
      <line x1="262" y1="304" x2="382" y2="304" stroke="${accent}" stroke-opacity="0.32"/>
      <circle cx="520" cy="136" r="54" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-opacity="0.45"/>
      <path d="M442 380 L520 206 L598 380" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.45"/>
    `,
    oilGas: `
      <rect x="70" y="102" width="52" height="238" rx="26" fill="#292926" stroke="${accent}" stroke-opacity="0.55"/>
      <rect x="148" y="64" width="60" height="276" rx="30" fill="#292926" stroke="${accent}" stroke-opacity="0.65"/>
      <rect x="234" y="132" width="48" height="208" rx="24" fill="#292926" stroke="${accent}" stroke-opacity="0.45"/>
      <path d="M40 280 H560 M40 220 H340 M340 220 V340" stroke="${accent}" stroke-width="2" stroke-opacity="0.42"/>
      <circle cx="460" cy="144" r="44" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-opacity="0.5"/>
    `,
    construction: `
      <path d="M90 350 V90 H250 V350" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.55"/>
      <path d="M90 150 H250 M90 210 H250 M90 270 H250 M170 90 V350" stroke="${accent}" stroke-opacity="0.3"/>
      <path d="M290 350 V60 L352 60 V350" fill="#292926" stroke="${accent}" stroke-opacity="0.62"/>
      <line x1="215" y1="90" x2="545" y2="90" stroke="${accent}" stroke-width="2.5"/>
      <line x1="482" y1="90" x2="482" y2="210" stroke="${accent}" stroke-dasharray="5 5"/>
      <rect x="458" y="210" width="48" height="28" fill="#2F6BFF" fill-opacity="0.72"/>
    `,
    renewables: `
      <circle cx="485" cy="108" r="42" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-opacity="0.62"/>
      <polygon points="68,300 220,245 270,285 118,340" fill="#292926" stroke="${accent}" stroke-opacity="0.6"/>
      <polygon points="240,300 392,245 442,285 290,340" fill="#292926" stroke="${accent}" stroke-opacity="0.6"/>
      <line x1="490" y1="184" x2="490" y2="345" stroke="${accent}" stroke-width="2.5"/>
      <path d="M490 184 L445 144 M490 184 L540 164 M490 184 L475 240" stroke="${accent}" stroke-width="2"/>
    `,
    maritime: `
      <path d="M68 290 H542 L505 340 H104 Z" fill="#292926" stroke="${accent}" stroke-opacity="0.55"/>
      <path d="M160 290 V110 L322 110 M160 155 L256 110" fill="none" stroke="${accent}" stroke-width="2.5"/>
      <rect x="255" y="235" width="76" height="55" fill="#2F6BFF" fill-opacity="0.55" stroke="${accent}" stroke-opacity="0.5"/>
      <rect x="342" y="235" width="76" height="55" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-opacity="0.5"/>
      <rect x="342" y="176" width="76" height="55" fill="#292926" stroke="${accent}" stroke-opacity="0.5"/>
    `,
  };

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E1E1C"/>
          <stop offset="100%" stop-color="#292926"/>
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#bg)"/>
      <g opacity="0.16">
        <path d="M0 80 H640 M0 160 H640 M0 240 H640 M0 320 H640 M160 0 V400 M320 0 V400 M480 0 V400" stroke="#D8CBB3" stroke-width="1"/>
      </g>
      ${motifs[motif]}
      <rect x="28" y="26" width="228" height="28" rx="4" fill="#1E1E1C" fill-opacity="0.86" stroke="${accent}" stroke-opacity="0.45"/>
      <text x="42" y="44" fill="${accent}" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="1.1">${label.toUpperCase()}</text>
      <text x="28" y="372" fill="#F5F1E8" font-family="Inter, system-ui, sans-serif" font-size="13" opacity="0.78">${subtitle}</text>
    </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;
}

export const AEGIS_IMAGES: Record<ImageKey, AegisImageAsset> = {
  hero: {
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1400&q=85",
    fallback: makeEditorialSvg(
      "Offshore & Refinery HSE",
      "Arabian Gulf Inspection · Golden Hour",
      "hero"
    ),
    alt: "Senior HSE engineer in white hard hat and high-visibility vest inspecting an offshore refinery structure at golden hour",
    caption: "Offshore & Downstream Safety Audits · ADNOC / Aramco Aligned",
  },
  oilGas: {
    src: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=1200&q=85",
    fallback: makeEditorialSvg(
      "Oil, Gas & Petrochemical",
      "ADNOC / Aramco Style Facility Safety",
      "oilGas"
    ),
    alt: "Oil, gas, and petrochemical refinery safety inspection at a modern Gulf energy facility",
    caption: "Process Safety & Turnaround Governance",
  },
  construction: {
    src: "https://images.unsplash.com/photo-1793349367441-31fbc7ac2e16?auto=format&fit=crop&w=1200&q=85",
    fallback: makeEditorialSvg(
      "Mega-Project Infrastructure",
      "NEOM · Riyadh · Dubai High-Rise Audit",
      "construction"
    ),
    alt: "Mega-project infrastructure and high-rise construction safety audit overlooking a Gulf skyline",
    caption: "High-Rise & Giga-Project Structural Safety",
  },
  renewables: {
    src: "https://images.unsplash.com/photo-1641959165241-9ba4a661ecb5?auto=format&fit=crop&w=1200&q=85",
    fallback: makeEditorialSvg(
      "Renewables & Commissioning",
      "Utility Solar & Wind Safety Leadership",
      "renewables"
    ),
    alt: "Utility-scale desert solar farm and renewable energy commissioning HSE leadership",
    caption: "Solar PV, Wind & High-Voltage Commissioning",
  },
  maritime: {
    src: "https://images.unsplash.com/photo-1763689157641-a31dbc48584f?auto=format&fit=crop&w=1200&q=85",
    fallback: makeEditorialSvg(
      "Maritime & Heavy Lifting",
      "Gantry Crane & Exclusion Zone Compliance",
      "maritime"
    ),
    alt: "Maritime container port, logistics terminal, and heavy lifting gantry crane compliance operations",
    caption: "Port Operations, LOLER & Crane Compliance",
  },
};

export const AEGIS_COUNTRIES: GccCountryProfile[] = [
  {
    slug: "uae",
    name: "United Arab Emirates",
    short: "UAE",
    code: "AE",
    hubs: "Abu Dhabi · Dubai · Ruwais · Jebel Ali",
    avgPackage: "AED 24,500 / mo",
    regulator: "OSHAD-SF & DM HSE",
    openHighlight: "Offshore ADNOC & Metro Infrastructure",
  },
  {
    slug: "saudi",
    name: "Saudi Arabia",
    short: "Saudi",
    code: "SA",
    hubs: "Riyadh · NEOM · Jubail · Dhahran",
    avgPackage: "SAR 29,000 / mo",
    regulator: "Aramco GI & Vision 2030 Standards",
    openHighlight: "Giga-Projects & Petrochemical Plants",
  },
  {
    slug: "qatar",
    name: "Qatar",
    short: "Qatar",
    code: "QA",
    hubs: "Doha · Ras Laffan · Mesaieed",
    avgPackage: "QAR 25,000 / mo",
    regulator: "QCS 2014 & QatarEnergy HSE",
    openHighlight: "LNG Expansion & North Field East",
  },
  {
    slug: "oman",
    name: "Oman",
    short: "Oman",
    code: "OM",
    hubs: "Muscat · Duqm · Sohar · Fahud",
    avgPackage: "OMR 2,400 / mo",
    regulator: "PDO SP-1231 & OPAL HSE",
    openHighlight: "Green Hydrogen & Refinery Operations",
  },
  {
    slug: "kuwait",
    name: "Kuwait",
    short: "Kuwait",
    code: "KW",
    hubs: "Al Ahmadi · Kuwait City · Al-Zour",
    avgPackage: "KWD 1,950 / mo",
    regulator: "KOC & KNPC HSEMS",
    openHighlight: "Al-Zour Refinery & Port Logistics",
  },
  {
    slug: "bahrain",
    name: "Bahrain",
    short: "Bahrain",
    code: "BH",
    hubs: "Manama · Sitra · Hidd",
    avgPackage: "BHD 2,150 / mo",
    regulator: "Bapco Energies & LMRA Safety",
    openHighlight: "Refinery Modernization & Maritime",
  },
];

export const AEGIS_SECTORS: SectorProfile[] = [
  {
    id: "oil-gas",
    kicker: "Energy & Downstream",
    title: "Oil, Gas & Petrochemical",
    desc: "Process safety, H2S readiness, turnaround governance, and permit-to-work audits across ADNOC & Aramco style facilities.",
    imageKey: "oilGas",
    rolesCount: 6,
    filterKeyword: "Oil & Gas",
  },
  {
    id: "construction",
    kicker: "Giga-Projects",
    title: "Mega-Project Infrastructure",
    desc: "High-rise structural safety audits, excavation controls, heat-stress compliance, and multi-contractor CDM oversight.",
    imageKey: "construction",
    rolesCount: 5,
    filterKeyword: "Construction",
  },
  {
    id: "renewables",
    kicker: "Clean Transition",
    title: "Renewables & Commissioning",
    desc: "Utility-scale desert solar PV, wind turbine commissioning, high-voltage LOTO protocols, and environmental impact leadership.",
    imageKey: "renewables",
    rolesCount: 4,
    filterKeyword: "Renewables",
  },
  {
    id: "maritime",
    kicker: "Ports & Logistics",
    title: "Maritime & Heavy Lifting",
    desc: "Ship-to-shore gantry crane lift plans, LOLER rigging inspections, IMDG dangerous goods compliance, and terminal safety.",
    imageKey: "maritime",
    rolesCount: 3,
    filterKeyword: "Maritime",
  },
];

export const AEGIS_JOBS: AegisJob[] = [
  {
    id: "job-uae-01",
    title: "Senior Process Safety & HSE Engineer",
    company: "Al-Dhafra Energy Operations",
    verified: true,
    sector: "Oil & Gas",
    imageKey: "oilGas",
    city: "Abu Dhabi (Ruwais)",
    countrySlug: "uae",
    countryLabel: "UAE",
    salaryDisplay: "AED 26,000 – 32,000 / mo",
    salaryUsdMonthly: 7900,
    cert: "NEBOSH Diploma",
    certGroup: "NEBOSH",
    experience: "Senior",
    experienceLabel: "6–10 yrs",
    postedDaysAgo: 1,
    postedLabel: "Posted 18h ago",
    closingDays: 5,
    status: { type: "success", label: "Verified Employer" },
    featured: true,
    summary:
      "Lead HAZOP studies, BowTie barrier verification, and ADNOC-aligned HSEMS audits across sour gas processing trains.",
  },
  {
    id: "job-ksa-01",
    title: "Principal HSE Manager — Urban Giga-Project",
    company: "Red Sea & Riyadh Infrastructure Consortium",
    verified: true,
    sector: "Construction",
    imageKey: "construction",
    city: "Riyadh",
    countrySlug: "saudi",
    countryLabel: "Saudi Arabia",
    salaryDisplay: "SAR 34,000 – 42,000 / mo",
    salaryUsdMonthly: 10100,
    cert: "CSP",
    certGroup: "CSP",
    experience: "Lead",
    experienceLabel: "10+ yrs",
    postedDaysAgo: 1,
    postedLabel: "Posted 1d ago",
    closingDays: 3,
    status: { type: "warning", label: "Closing in 3d" },
    featured: true,
    summary:
      "Direct a 22-person site safety team across high-rise towers, deep foundations, and tower crane corridors with ISO 45001 KPIs.",
  },
  {
    id: "job-qa-01",
    title: "Offshore LNG Commissioning HSE Lead",
    company: "North Field Marine Services",
    verified: true,
    sector: "Oil & Gas",
    imageKey: "oilGas",
    city: "Ras Laffan",
    countrySlug: "qatar",
    countryLabel: "Qatar",
    salaryDisplay: "QAR 28,000 – 35,000 / mo",
    salaryUsdMonthly: 8650,
    cert: "NEBOSH Diploma",
    certGroup: "NEBOSH",
    experience: "Lead",
    experienceLabel: "10+ yrs",
    postedDaysAgo: 2,
    postedLabel: "Posted 2d ago",
    closingDays: 8,
    status: { type: "success", label: "Rotation 28/28" },
    featured: true,
    summary:
      "Oversee simultaneous operations (SIMOPS), energized system handovers, and gas-testing protocols for LNG train expansion.",
  },
  {
    id: "job-uae-02",
    title: "Solar PV & HV Commissioning Safety Advisor",
    company: "Masdar Corridor Clean Power",
    verified: true,
    sector: "Renewables",
    imageKey: "renewables",
    city: "Dubai (Al Marmoom)",
    countrySlug: "uae",
    countryLabel: "UAE",
    salaryDisplay: "AED 20,000 – 25,000 / mo",
    salaryUsdMonthly: 6120,
    cert: "NEBOSH IGC",
    certGroup: "NEBOSH",
    experience: "Senior",
    experienceLabel: "6–10 yrs",
    postedDaysAgo: 2,
    postedLabel: "Posted 2d ago",
    closingDays: 11,
    status: { type: "success", label: "Tax-Free + Housing" },
    featured: true,
    summary:
      "Manage electrical LOTO compliance, summer midday heat-stress protocols, and substation commissioning across 1.2 GW solar blocks.",
  },
  {
    id: "job-ksa-02",
    title: "Heavy Lifting & Crane Compliance Specialist",
    company: "NEOM Oxagon Port Logistics",
    verified: true,
    sector: "Maritime",
    imageKey: "maritime",
    city: "NEOM (Tabuk)",
    countrySlug: "saudi",
    countryLabel: "Saudi Arabia",
    salaryDisplay: "SAR 26,000 – 32,000 / mo",
    salaryUsdMonthly: 7730,
    cert: "OSHA 30",
    certGroup: "OSHA",
    experience: "Senior",
    experienceLabel: "6–10 yrs",
    postedDaysAgo: 3,
    postedLabel: "Posted 3d ago",
    closingDays: 4,
    status: { type: "warning", label: "Closing in 4d" },
    featured: true,
    summary:
      "Audit critical tandem crane lifts, LEEA rigging registers, and automated gantry exclusion zones across deep-water berths.",
  },
  {
    id: "job-om-01",
    title: "Green Hydrogen Plant HSE Superintendent",
    company: "Duqm Renewable Fuels Alliance",
    verified: true,
    sector: "Renewables",
    imageKey: "renewables",
    city: "Duqm",
    countrySlug: "oman",
    countryLabel: "Oman",
    salaryDisplay: "OMR 2,400 – 3,000 / mo",
    salaryUsdMonthly: 7000,
    cert: "NEBOSH Diploma",
    certGroup: "NEBOSH",
    experience: "Senior",
    experienceLabel: "6–10 yrs",
    postedDaysAgo: 3,
    postedLabel: "Posted 3d ago",
    closingDays: 14,
    status: { type: "success", label: "Verified Employer" },
    featured: false,
    summary:
      "Establish electrolyzer safety case controls, emergency response drills, and PDO SP-1231 aligned contractor pre-qualification.",
  },
  {
    id: "job-kw-01",
    title: "Turnaround & Shutdown Safety Coordinator",
    company: "Al-Zour Petrochemical Ventures",
    verified: true,
    sector: "Oil & Gas",
    imageKey: "oilGas",
    city: "Al Ahmadi",
    countrySlug: "kuwait",
    countryLabel: "Kuwait",
    salaryDisplay: "KWD 1,850 – 2,300 / mo",
    salaryUsdMonthly: 6750,
    cert: "NEBOSH IGC",
    certGroup: "NEBOSH",
    experience: "Mid",
    experienceLabel: "3–5 yrs",
    postedDaysAgo: 4,
    postedLabel: "Posted 4d ago",
    closingDays: 2,
    status: { type: "error", label: "Urgent · 48h left" },
    featured: false,
    summary:
      "Coordinate confined-space entry monitoring, hot-work permitting, and 24/7 safety watch rosters for 3,500 turnaround technicians.",
  },
  {
    id: "job-bh-01",
    title: "Terminal HSE & Environmental Compliance Officer",
    company: "Khalifa Bin Salman Port Authority",
    verified: true,
    sector: "Maritime",
    imageKey: "maritime",
    city: "Hidd (Manama)",
    countrySlug: "bahrain",
    countryLabel: "Bahrain",
    salaryDisplay: "BHD 1,900 – 2,400 / mo",
    salaryUsdMonthly: 5700,
    cert: "IOSH Managing Safely",
    certGroup: "IOSH",
    experience: "Mid",
    experienceLabel: "3–5 yrs",
    postedDaysAgo: 4,
    postedLabel: "Posted 4d ago",
    closingDays: 10,
    status: { type: "success", label: "Verified Employer" },
    featured: false,
    summary:
      "Lead IMDG hazardous cargo inspections, oil-spill tier-1 drills, and traffic segregation audits across container quays.",
  },
  {
    id: "job-uae-03",
    title: "High-Rise Structural Safety Auditor",
    company: "Emaar Horizon Contracting",
    verified: true,
    sector: "Construction",
    imageKey: "construction",
    city: "Dubai",
    countrySlug: "uae",
    countryLabel: "UAE",
    salaryDisplay: "AED 17,500 – 22,000 / mo",
    salaryUsdMonthly: 5380,
    cert: "NEBOSH IGC",
    certGroup: "NEBOSH",
    experience: "Mid",
    experienceLabel: "3–5 yrs",
    postedDaysAgo: 5,
    postedLabel: "Posted 5d ago",
    closingDays: 9,
    status: { type: "success", label: "OSHAD Practitioner" },
    featured: false,
    summary:
      "Inspect perimeter protection screens, climbing formwork, tower crane anti-collision logs, and Dubai Municipality safety submissions.",
  },
  {
    id: "job-ksa-03",
    title: "Aramco-Approved HSE Officer (Petrochemicals)",
    company: "Jubail Gulf Industrial EPC",
    verified: true,
    sector: "Oil & Gas",
    imageKey: "oilGas",
    city: "Jubail",
    countrySlug: "saudi",
    countryLabel: "Saudi Arabia",
    salaryDisplay: "SAR 19,000 – 24,000 / mo",
    salaryUsdMonthly: 5730,
    cert: "OSHA 30",
    certGroup: "OSHA",
    experience: "Mid",
    experienceLabel: "3–5 yrs",
    postedDaysAgo: 5,
    postedLabel: "Posted 5d ago",
    closingDays: 6,
    status: { type: "success", label: "Verified Employer" },
    featured: false,
    summary:
      "Enforce Aramco GI standards, conduct daily toolbox talks, audit hydrotesting barricades, and verify scaffold tagging compliance.",
  },
  {
    id: "job-qa-02",
    title: "HSE Systems & ISO 45001 Lead Auditor",
    company: "Lusail Civic Infrastructure Group",
    verified: true,
    sector: "Construction",
    imageKey: "construction",
    city: "Doha",
    countrySlug: "qatar",
    countryLabel: "Qatar",
    salaryDisplay: "QAR 22,000 – 27,000 / mo",
    salaryUsdMonthly: 6730,
    cert: "CSP",
    certGroup: "CSP",
    experience: "Senior",
    experienceLabel: "6–10 yrs",
    postedDaysAgo: 6,
    postedLabel: "Posted 6d ago",
    closingDays: 12,
    status: { type: "success", label: "Family Package" },
    featured: false,
    summary:
      "Own integrated HSE management system reviews, root-cause ICAM investigations, and quarterly QCS compliance reporting.",
  },
  {
    id: "job-om-02",
    title: "Upstream Drilling Rig HSE Advisor",
    company: "Interior Energy Oman",
    verified: true,
    sector: "Oil & Gas",
    imageKey: "oilGas",
    city: "Fahud",
    countrySlug: "oman",
    countryLabel: "Oman",
    salaryDisplay: "OMR 2,100 – 2,650 / mo",
    salaryUsdMonthly: 6160,
    cert: "NEBOSH IGC",
    certGroup: "NEBOSH",
    experience: "Senior",
    experienceLabel: "6–10 yrs",
    postedDaysAgo: 7,
    postedLabel: "Posted 7d ago",
    closingDays: 7,
    status: { type: "warning", label: "Closing Soon" },
    featured: false,
    summary:
      "Coach rig crews on dropped-object prevention (DROPS), well-control muster drills, and desert defensive driving telemetry.",
  },
  {
    id: "job-uae-04",
    title: "Maritime Drydock Safety Superintendent",
    company: "Jebel Ali Marine Engineering",
    verified: true,
    sector: "Maritime",
    imageKey: "maritime",
    city: "Dubai (Jebel Ali)",
    countrySlug: "uae",
    countryLabel: "UAE",
    salaryDisplay: "AED 24,000 – 30,000 / mo",
    salaryUsdMonthly: 7350,
    cert: "NEBOSH Diploma",
    certGroup: "NEBOSH",
    experience: "Lead",
    experienceLabel: "10+ yrs",
    postedDaysAgo: 8,
    postedLabel: "Posted 8d ago",
    closingDays: 15,
    status: { type: "success", label: "Verified Employer" },
    featured: false,
    summary:
      "Direct shipyard gas-free chemist coordination, abrasive blasting containment, and drydock heavy-lift governance.",
  },
  {
    id: "job-ksa-04",
    title: "Wind & Utility Grid Environmental HSE Lead",
    company: "Dumat Al-Jandal Clean Grid",
    verified: true,
    sector: "Renewables",
    imageKey: "renewables",
    city: "Al-Jouf / Riyadh",
    countrySlug: "saudi",
    countryLabel: "Saudi Arabia",
    salaryDisplay: "SAR 27,000 – 33,000 / mo",
    salaryUsdMonthly: 8000,
    cert: "CSP",
    certGroup: "CSP",
    experience: "Senior",
    experienceLabel: "6–10 yrs",
    postedDaysAgo: 9,
    postedLabel: "Posted 9d ago",
    closingDays: 13,
    status: { type: "success", label: "Verified Employer" },
    featured: false,
    summary:
      "Supervise GWO working-at-height rescue readiness, 380kV energization safety, and desert ecological mitigation plans.",
  },
  {
    id: "job-kw-02",
    title: "Infrastructure Tunneling Safety Advisor",
    company: "Kuwait Metro & Bridges JV",
    verified: true,
    sector: "Construction",
    imageKey: "construction",
    city: "Kuwait City",
    countrySlug: "kuwait",
    countryLabel: "Kuwait",
    salaryDisplay: "KWD 1,650 – 2,050 / mo",
    salaryUsdMonthly: 6020,
    cert: "IOSH Managing Safely",
    certGroup: "IOSH",
    experience: "Mid",
    experienceLabel: "3–5 yrs",
    postedDaysAgo: 10,
    postedLabel: "Posted 10d ago",
    closingDays: 9,
    status: { type: "success", label: "Verified Employer" },
    featured: false,
    summary:
      "Monitor underground ventilation air quality, shoring inspections, and heavy earthmoving proximity detection systems.",
  },
  {
    id: "job-bh-02",
    title: "Refinery Modernization Process Safety Engineer",
    company: "Sitra Refining Partners",
    verified: true,
    sector: "Oil & Gas",
    imageKey: "oilGas",
    city: "Sitra",
    countrySlug: "bahrain",
    countryLabel: "Bahrain",
    salaryDisplay: "BHD 2,200 – 2,750 / mo",
    salaryUsdMonthly: 6560,
    cert: "NEBOSH Diploma",
    certGroup: "NEBOSH",
    experience: "Lead",
    experienceLabel: "10+ yrs",
    postedDaysAgo: 11,
    postedLabel: "Posted 11d ago",
    closingDays: 16,
    status: { type: "success", label: "Relocation Included" },
    featured: false,
    summary:
      "Facilitate LOPA and SIL assessments, pre-startup safety reviews (PSSR), and flare-header tie-in risk workshops.",
  },
  {
    id: "job-qa-03",
    title: "Utility Solar Farm HSE Supervisor",
    company: "Al-Kharsaah Energy Operations",
    verified: true,
    sector: "Renewables",
    imageKey: "renewables",
    city: "Doha West",
    countrySlug: "qatar",
    countryLabel: "Qatar",
    salaryDisplay: "QAR 17,000 – 21,500 / mo",
    salaryUsdMonthly: 5280,
    cert: "OSHA 30",
    certGroup: "OSHA",
    experience: "Mid",
    experienceLabel: "3–5 yrs",
    postedDaysAgo: 12,
    postedLabel: "Posted 12d ago",
    closingDays: 10,
    status: { type: "success", label: "Verified Employer" },
    featured: false,
    summary:
      "Supervise DC string testing safety, automated panel-cleaning robotics exclusion zones, and daily hydration monitoring.",
  },
  {
    id: "job-uae-05",
    title: "Corporate HSE Director — GCC Industrial Portfolio",
    company: "Emirates Industrial Holdings",
    verified: true,
    sector: "Construction",
    imageKey: "construction",
    city: "Abu Dhabi",
    countrySlug: "uae",
    countryLabel: "UAE",
    salaryDisplay: "AED 42,000 – 52,000 / mo",
    salaryUsdMonthly: 12800,
    cert: "CSP",
    certGroup: "CSP",
    experience: "Lead",
    experienceLabel: "10+ yrs",
    postedDaysAgo: 13,
    postedLabel: "Posted 13d ago",
    closingDays: 4,
    status: { type: "warning", label: "Closing in 4d" },
    featured: true,
    summary:
      "Set board-level HSE governance, fatality prevention standards, and ESG safety metrics across 14 Gulf manufacturing & civil assets.",
  },
];

export const AEGIS_CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nebosh-igc",
    group: "NEBOSH",
    code: "NEBOSH IGC",
    title: "NEBOSH International General Certificate",
    level: "Foundation / Practitioner",
    duration: "10–14 days (or 6 weeks online)",
    costRange: "USD 950 – 1,450",
    gccDemand: "Mandatory baseline across 78% of UAE, Qatar & Oman HSE roles.",
    recognition: ["OSHAD-SF", "ADNOC", "QatarEnergy", "PDO"],
    badge: { type: "success", label: "Highest GCC Demand" },
  },
  {
    id: "nebosh-idip",
    group: "NEBOSH",
    code: "NEBOSH Diploma",
    title: "NEBOSH International Diploma (IDip)",
    level: "Degree-Equivalent / Lead",
    duration: "6–12 months structured study",
    costRange: "USD 3,200 – 4,800",
    gccDemand: "Required for Senior Manager, Principal & CertIOSH chartership tracks.",
    recognition: ["CertIOSH Track", "ADNOC Lead", "Aramco Senior"],
    badge: { type: "success", label: "Leadership Benchmark" },
  },
  {
    id: "osha-30",
    group: "OSHA",
    code: "OSHA 30",
    title: "OSHA 30-Hour Construction / General Industry",
    level: "Supervisory / Site Field",
    duration: "4–5 days (30 contact hours)",
    costRange: "USD 180 – 450",
    gccDemand: "Widely requested on Saudi Aramco EPC & US-contractor mega-projects.",
    recognition: ["Saudi Aramco EPC", "Bechtel", "Jacobs"],
    badge: { type: "warning", label: "Strong in KSA EPC" },
  },
  {
    id: "osha-510",
    group: "OSHA",
    code: "OSHA 510",
    title: "OSHA 510 Occupational Safety & Health Standards",
    level: "Technical Specialist",
    duration: "4 days instructor-led",
    costRange: "USD 795 – 1,100",
    gccDemand: "Key stepping stone toward OSHA Authorized Outreach Trainer credentials.",
    recognition: ["USACE Gulf Projects", "KSA Defense & Civil"],
    badge: { type: "neutral", label: "Technical Track" },
  },
  {
    id: "iosh-ms",
    group: "IOSH",
    code: "IOSH Managing Safely",
    title: "IOSH Managing Safely (v5.0)",
    level: "Line Manager / Supervisor",
    duration: "3 days + practical risk project",
    costRange: "USD 320 – 650",
    gccDemand: "Ideal for site engineers, port supervisors, and operations managers.",
    recognition: ["DP World", "Bapco", "UAE Free Zones"],
    badge: { type: "success", label: "Fastest ROI" },
  },
  {
    id: "iosh-cert",
    group: "IOSH",
    code: "CertIOSH / CMIOSH",
    title: "Chartered Member of IOSH Pathway",
    level: "Executive / Chartered",
    duration: "Peer review & IPD portfolio",
    costRange: "GBP 240 annual + assessment",
    gccDemand: "Gold standard for HSE Director & OSHAD Grade-A Qudorat registration.",
    recognition: ["OSHAD Grade A", "GCC Sovereign Developers"],
    badge: { type: "success", label: "Chartered Status" },
  },
];

export const AEGIS_TOOLS: SafetyToolItem[] = [
  {
    id: "trir-calc",
    category: "Calculators",
    title: "TRIR & LTIFR Safety Rate Calculator",
    badge: "Interactive Above",
    desc: "Compute OSHA Total Recordable Incident Rate (200k hrs), IOGP LTIFR (1M hrs), DART, and Severity Rates instantly.",
    href: "/tools/trir-ltifr-calculator",
  },
  {
    id: "uae-gratuity",
    category: "Calculators",
    title: "UAE End-of-Service Gratuity Calculator",
    badge: "MOHRE Aligned",
    desc: "Calculate statutory end-of-service indemnity under UAE Federal Decree-Law No. 33 of 2021 with pro-rata precision.",
    href: "/tools/uae-gratuity-calculator",
  },
  {
    id: "cv-builder",
    category: "Career",
    title: "GCC HSE ATS CV Builder (PDF)",
    badge: "Zero-Storage",
    desc: "Format NEBOSH/CSP registration IDs, permit-to-work authority, and LTI-free man-hours into Gulf employer ATS templates.",
    href: "/tools/cv-builder",
  },
  {
    id: "heat-stress",
    category: "Safety",
    title: "Gulf Wet-Bulb Heat Stress Index",
    badge: "Field Reference",
    desc: "Determine mandatory work/rest cycles and midday outdoor work ban compliance across UAE, KSA, and Qatar summer thresholds.",
  },
  {
    id: "jha-matrix",
    category: "Safety",
    title: "5×5 Risk & ALARP Matrix Builder",
    badge: "ISO 45001",
    desc: "Standardize likelihood-severity scoring and hierarchy of controls documentation for client method statements.",
  },
  {
    id: "gcc-package",
    category: "Career",
    title: "GCC Tax-Free Package Benchmark",
    badge: "2026 Survey",
    desc: "Compare base pay, housing allowance, schooling, and rotation uplifts across Abu Dhabi, Riyadh, Doha, Muscat, Kuwait & Manama.",
  },
];

export const AEGIS_BLOG_POSTS: EditorialPost[] = [
  {
    id: "blog-1",
    tag: "Regulatory Briefing",
    readTime: "6 min read",
    date: "Dec 2026",
    title:
      "OSHAD-SF to Abu Dhabi Public Health Centre: What HSE Practitioners Must Update for 2027 Audits",
    excerpt:
      "A field breakdown of incident-reporting windows, practitioner registration renewals, and heat-stress audit evidence across Emirate contractors.",
    imageKey: "construction",
  },
  {
    id: "blog-2",
    tag: "Compensation Report",
    readTime: "8 min read",
    date: "Dec 2026",
    title:
      "GCC HSE Salary Survey: Where NEBOSH Diploma & CSP Credentials Command a 28% Uplift",
    excerpt:
      "Analysis of 1,400 verified tax-free offers across Saudi giga-projects, Qatar LNG expansions, and Abu Dhabi offshore fields.",
    imageKey: "oilGas",
  },
  {
    id: "blog-3",
    tag: "Technical Safety",
    readTime: "5 min read",
    date: "Nov 2026",
    title:
      "Commissioning Utility-Scale Solar & Battery Storage in 48°C Desert Ambient Conditions",
    excerpt:
      "Arc-flash boundaries, DC isolation verification, and thermal runaway response protocols for Gulf clean-energy HSE leads.",
    imageKey: "renewables",
  },
];

export const AEGIS_RESOURCES: RegulatoryResource[] = [
  {
    code: "UAE · OSHAD-SF v3.1",
    title: "Abu Dhabi Occupational Safety & Health System Framework",
    scope:
      "Mandatory elements, CoP 11.0 (Safety in the Heat), CoP 21.0 (Permit to Work), and Grade A–C practitioner requirements.",
    updated: "Q4 2026",
  },
  {
    code: "KSA · Aramco GI Series",
    title: "Saudi Aramco General Instructions Field Index",
    scope:
      "Quick reference to GI 2.100 (Work Permit System), GI 7.028 (Crane Lifts), and GI 6.012 (Isolation, Lockout & Hold Tags).",
    updated: "Q4 2026",
  },
  {
    code: "QA · QCS 2014 Sec. 11",
    title: "Qatar Construction Specifications — Health & Safety",
    scope:
      "Welfare facilities, scaffolding competence, lifting equipment third-party inspection intervals, and incident notification.",
    updated: "Q3 2026",
  },
  {
    code: "OM · PDO SP-1231",
    title: "Petroleum Development Oman HSE Specification Pack",
    scope:
      "Road safety IVMS standards, H2S personal monitor calibration, and Golden Rules of Safety audit checklists.",
    updated: "Q3 2026",
  },
];
