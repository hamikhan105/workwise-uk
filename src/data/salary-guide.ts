import type { GccCountry } from "@/config/site";

export type ExperienceBand = "Entry (0–2 yrs)" | "Mid (3–6 yrs)" | "Senior (7+ yrs)";

export interface SalaryBenchmark {
  id: string;
  country: GccCountry;
  currency: string;
  category: string;
  roleTitle: string;
  experience: ExperienceBand;
  monthlyMin: number;
  monthlyMax: number;
  usdApproxMin: number;
  usdApproxMax: number;
  notes: string;
}

export const SALARY_GUIDE_METADATA = {
  lastUpdated: "2026-12-23",
  sourceAndMethodology:
    "Ranges below are indicative monthly gross package estimates (base + typical allowances) compiled from publicly disclosed GCC recruitment briefs, labor ministry wage guidance, and international recruitment survey summaries. They are NOT guaranteed employer offers and vary substantially by employer tier (NOC/IOC vs EPC vs subcontractor), certifications (e.g. NEBOSH Diploma, CSP, DHA/SCFHS license), and whether housing/transport are provided in-kind.",
} as const;

export const GCC_SALARY_BENCHMARKS: SalaryBenchmark[] = [
  // UAE (AED)
  { id: "ae-hse-1", country: "UAE", currency: "AED", category: "HSE & Safety", roleTitle: "HSE Officer (NEBOSH IGC)", experience: "Entry (0–2 yrs)", monthlyMin: 4500, monthlyMax: 7500, usdApproxMin: 1225, usdApproxMax: 2040, notes: "Construction & facilities management contractors" },
  { id: "ae-hse-2", country: "UAE", currency: "AED", category: "HSE & Safety", roleTitle: "HSE Engineer / Senior Safety Officer", experience: "Mid (3–6 yrs)", monthlyMin: 9000, monthlyMax: 16000, usdApproxMin: 2450, usdApproxMax: 4355, notes: "Tier-1 EPC, OSHAD / ADNOC approved sites" },
  { id: "ae-hse-3", country: "UAE", currency: "AED", category: "HSE & Safety", roleTitle: "HSE Manager (NEBOSH Diploma / CSP)", experience: "Senior (7+ yrs)", monthlyMin: 20000, monthlyMax: 36000, usdApproxMin: 5445, usdApproxMax: 9800, notes: "Major infrastructure, oil & gas, corporate" },
  { id: "ae-eng-1", country: "UAE", currency: "AED", category: "Civil / Mechanical / Electrical Engineering", roleTitle: "Site / MEP Engineer", experience: "Mid (3–6 yrs)", monthlyMin: 8000, monthlyMax: 15000, usdApproxMin: 2180, usdApproxMax: 4085, notes: "DM / SOE / authority approvals increase upper range" },
  { id: "ae-nur-1", country: "UAE", currency: "AED", category: "Medical & Nursing", roleTitle: "Registered Nurse (DHA / DOH Licensed)", experience: "Mid (3–6 yrs)", monthlyMin: 7000, monthlyMax: 12500, usdApproxMin: 1905, usdApproxMax: 3405, notes: "Private & semi-government hospitals" },
  { id: "ae-it-1", country: "UAE", currency: "AED", category: "IT & Software", roleTitle: "Full-Stack / Cloud Engineer", experience: "Mid (3–6 yrs)", monthlyMin: 14000, monthlyMax: 26000, usdApproxMin: 3810, usdApproxMax: 7080, notes: "Dubai & Abu Dhabi tech hubs" },

  // Saudi Arabia (SAR)
  { id: "sa-hse-1", country: "Saudi Arabia", currency: "SAR", category: "HSE & Safety", roleTitle: "HSE Officer (NEBOSH IGC / Kawader)", experience: "Entry (0–2 yrs)", monthlyMin: 5000, monthlyMax: 8500, usdApproxMin: 1335, usdApproxMax: 2265, notes: "General contracting & industrial zones" },
  { id: "sa-hse-2", country: "Saudi Arabia", currency: "SAR", category: "HSE & Safety", roleTitle: "HSE Advisor / Aramco Approved Officer", experience: "Mid (3–6 yrs)", monthlyMin: 11000, monthlyMax: 19000, usdApproxMin: 2935, usdApproxMax: 5065, notes: "Vision 2030 & Eastern Province energy projects" },
  { id: "sa-hse-3", country: "Saudi Arabia", currency: "SAR", category: "HSE & Safety", roleTitle: "HSE Manager / Loss Prevention Lead", experience: "Senior (7+ yrs)", monthlyMin: 24000, monthlyMax: 42000, usdApproxMin: 6400, usdApproxMax: 11200, notes: "Giga-projects (Riyadh, NEOM, Jubail)" },
  { id: "sa-eng-1", country: "Saudi Arabia", currency: "SAR", category: "Civil / Mechanical / Electrical Engineering", roleTitle: "Project / Civil / Electrical Engineer", experience: "Mid (3–6 yrs)", monthlyMin: 10000, monthlyMax: 18000, usdApproxMin: 2665, usdApproxMax: 4800, notes: "SCE registration required" },
  { id: "sa-nur-1", country: "Saudi Arabia", currency: "SAR", category: "Medical & Nursing", roleTitle: "Staff Nurse (SCFHS Classified)", experience: "Mid (3–6 yrs)", monthlyMin: 6500, monthlyMax: 11500, usdApproxMin: 1735, usdApproxMax: 3065, notes: "Often includes employer housing & transport" },
  { id: "sa-it-1", country: "Saudi Arabia", currency: "SAR", category: "IT & Software", roleTitle: "Software / Cybersecurity Engineer", experience: "Mid (3–6 yrs)", monthlyMin: 15000, monthlyMax: 28000, usdApproxMin: 4000, usdApproxMax: 7465, notes: "Riyadh digital transformation sector" },

  // Qatar (QAR)
  { id: "qa-hse-1", country: "Qatar", currency: "QAR", category: "HSE & Safety", roleTitle: "Safety Officer (NEBOSH IGC)", experience: "Entry (0–2 yrs)", monthlyMin: 4500, monthlyMax: 7500, usdApproxMin: 1235, usdApproxMax: 2060, notes: "Civil & commercial building sites" },
  { id: "qa-hse-2", country: "Qatar", currency: "QAR", category: "HSE & Safety", roleTitle: "Senior HSE Engineer (QCS / Ras Laffan)", experience: "Mid (3–6 yrs)", monthlyMin: 10000, monthlyMax: 17500, usdApproxMin: 2745, usdApproxMax: 4805, notes: "LNG expansion & infrastructure" },
  { id: "qa-hse-3", country: "Qatar", currency: "QAR", category: "HSE & Safety", roleTitle: "HSE Manager (Oil & Gas / EPC)", experience: "Senior (7+ yrs)", monthlyMin: 22000, monthlyMax: 38000, usdApproxMin: 6045, usdApproxMax: 10440, notes: "Senior leadership roles" },
  { id: "qa-eng-1", country: "Qatar", currency: "QAR", category: "Oil & Gas", roleTitle: "Process / Pipeline / NDT Specialist", experience: "Mid (3–6 yrs)", monthlyMin: 11000, monthlyMax: 21000, usdApproxMin: 3020, usdApproxMax: 5770, notes: "Ras Laffan & Mesaieed industrial cities" },

  // Oman (OMR)
  { id: "om-hse-1", country: "Oman", currency: "OMR", category: "HSE & Safety", roleTitle: "HSE Officer (NEBOSH / OPAL)", experience: "Mid (3–6 yrs)", monthlyMin: 650, monthlyMax: 1300, usdApproxMin: 1690, usdApproxMax: 3380, notes: "Muscat, Sohar, Duqm & PDO interior contracts" },
  { id: "om-hse-2", country: "Oman", currency: "OMR", category: "HSE & Safety", roleTitle: "HSE Manager", experience: "Senior (7+ yrs)", monthlyMin: 1600, monthlyMax: 2800, usdApproxMin: 4160, usdApproxMax: 7275, notes: "Energy, port & refinery operators" },
  { id: "om-eng-1", country: "Oman", currency: "OMR", category: "Civil / Mechanical / Electrical Engineering", roleTitle: "Mechanical / Civil Engineer", experience: "Mid (3–6 yrs)", monthlyMin: 700, monthlyMax: 1450, usdApproxMin: 1820, usdApproxMax: 3770, notes: "Industrial & utilities contractors" },

  // Kuwait (KWD)
  { id: "kw-hse-1", country: "Kuwait", currency: "KWD", category: "HSE & Safety", roleTitle: "HSE Officer (KOC / KNPC Contractor)", experience: "Mid (3–6 yrs)", monthlyMin: 600, monthlyMax: 1150, usdApproxMin: 1950, usdApproxMax: 3740, notes: "Ahmadi & refinery maintenance contracts" },
  { id: "kw-hse-2", country: "Kuwait", currency: "KWD", category: "HSE & Safety", roleTitle: "HSE Manager / Senior Safety Advisor", experience: "Senior (7+ yrs)", monthlyMin: 1400, monthlyMax: 2400, usdApproxMin: 4550, usdApproxMax: 7800, notes: "Major EPC & upstream projects" },
  { id: "kw-eng-1", country: "Kuwait", currency: "KWD", category: "Oil & Gas", roleTitle: "Inspection / Rotating Equipment Engineer", experience: "Mid (3–6 yrs)", monthlyMin: 750, monthlyMax: 1400, usdApproxMin: 2440, usdApproxMax: 4550, notes: "Shuaiba & Mina Al-Ahmadi" },

  // Bahrain (BHD)
  { id: "bh-hse-1", country: "Bahrain", currency: "BHD", category: "HSE & Safety", roleTitle: "HSE Officer (NEBOSH IGC)", experience: "Mid (3–6 yrs)", monthlyMin: 550, monthlyMax: 1050, usdApproxMin: 1460, usdApproxMax: 2785, notes: "Manama, Sitra & Hidd industrial areas" },
  { id: "bh-hse-2", country: "Bahrain", currency: "BHD", category: "HSE & Safety", roleTitle: "HSE Manager", experience: "Senior (7+ yrs)", monthlyMin: 1400, monthlyMax: 2400, usdApproxMin: 3715, usdApproxMax: 6365, notes: "Petrochemical, aluminum & infrastructure" },
  { id: "bh-fin-1", country: "Bahrain", currency: "BHD", category: "Administration & Finance", roleTitle: "Accountant / Finance Officer", experience: "Mid (3–6 yrs)", monthlyMin: 600, monthlyMax: 1200, usdApproxMin: 1590, usdApproxMax: 3185, notes: "Commercial & financial services hub" },
];
