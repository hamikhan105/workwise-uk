export interface InterviewQA {
  id: string;
  category: "General HSE" | "Construction" | "Oil & Gas" | "Safety Officer Behavioral";
  question: string;
  answer: string;
  keyTerms: string[];
}

export interface HseAbbreviation {
  term: string;
  meaning: string;
  context: string;
}

export interface HseGuideSection {
  id: string;
  title: string;
  summary: string;
  steps: string[];
  gccNote: string;
  toolLink?: { label: string; href: string };
}

export interface GccRegulation {
  country: string;
  authority: string;
  keyFramework: string;
  highlights: string[];
}

export const HSE_INTERVIEW_QA: InterviewQA[] = [
  {
    id: "qa-1",
    category: "General HSE",
    question: "What is the difference between a Hazard and a Risk?",
    answer:
      "A hazard is anything with the potential to cause harm (e.g., an unguarded floor opening, H2S gas, live electrical cable). Risk is the combination of the likelihood that the hazard will cause harm and the severity of the consequence. Effective HSE management focuses on eliminating hazards or reducing risk to ALARP.",
    keyTerms: ["Hazard", "Likelihood × Severity", "ALARP"],
  },
  {
    id: "qa-2",
    category: "General HSE",
    question: "Explain the ISO 45001 Hierarchy of Controls in order of effectiveness.",
    answer:
      "From most effective to least effective: (1) Elimination — physically remove the hazard; (2) Substitution — replace with a less hazardous material/process; (3) Engineering Controls — isolate people from the hazard (guardrails, ventilation, interlocks); (4) Administrative Controls — change how people work (PTW, job rotation, signage, training); (5) Personal Protective Equipment (PPE) — last line of defense.",
    keyTerms: ["Elimination", "Substitution", "Engineering", "Administrative", "PPE"],
  },
  {
    id: "qa-3",
    category: "Construction",
    question: "What are the mandatory safety requirements for Working at Height in the GCC?",
    answer:
      "Under UAE OSHAD, Qatar QCS, and OSHA 1926 standards, fall protection is generally required at or above 1.8m–2.0m (1.8m/6ft in OSHA/Aramco). Controls include collective protection first (inspected green-tagged scaffolds with guardrails, mid-rails, toe-boards), full-body harnesses with 100% tie-off to certified anchor points (minimum 22.2 kN / 5,000 lbs), drop-object prevention (tool lanyards), and a documented rescue plan.",
    keyTerms: ["1.8m Threshold", "100% Tie-Off", "Scaffold Tagging", "Rescue Plan"],
  },
  {
    id: "qa-4",
    category: "Construction",
    question: "What checks must you verify before approving an Excavation Permit?",
    answer:
      "Verify underground utility scanning (CAT & Genny scan + as-built drawings + trial pits by hand), soil classification, shoring/benching/sloping for depths exceeding 1.2m–1.5m, safe access/egress ladders within 7.5m travel distance, spoil piles kept at least 1m back from edges, hard barricades, and atmospheric gas testing if deeper than 1.2m near pipelines or sewers.",
    keyTerms: ["CAT Scan", "Shoring/Sloping", "1m Spoil Setback", "Gas Testing"],
  },
  {
    id: "qa-5",
    category: "Oil & Gas",
    question: "What are the key controls for Confined Space Entry in Oil & Gas facilities?",
    answer:
      "Valid Confined Space Entry Permit + Isolation/LOTO certificates (blinding/spading), calibrated 4-gas atmospheric testing (O2 19.5%–23.5%, LEL < 10% or 0% for hot work, H2S < 10 ppm / operator limit, CO < 25 ppm), continuous mechanical ventilation, dedicated trained Standby Man with entry/exit log, low-voltage explosion-proof lighting (24V), communication system, and standby rescue team with SCBA/tripod.",
    keyTerms: ["4-Gas Test", "O2 19.5–23.5%", "LOTO / Blinding", "Standby Man"],
  },
  {
    id: "qa-6",
    category: "Oil & Gas",
    question: "How do you calculate TRIR vs LTIFR, and why can't you compare them directly?",
    answer:
      "OSHA TRIR = (Total Recordable Incidents × 200,000) / Total Man-Hours Worked. IOGP LTIFR = (Lost Time Injuries × 1,000,000) / Total Man-Hours Worked. They use different multipliers (200k vs 1M — a 5× difference) and different incident scopes (all recordables vs lost-time injuries only), so always verify the reporting base before benchmarking.",
    keyTerms: ["TRIR 200k", "LTIFR 1M", "OSHA 1904", "IOGP"],
  },
  {
    id: "qa-7",
    category: "Safety Officer Behavioral",
    question: "A senior site engineer refuses to stop an unsafe crane lift because of a tight schedule. How do you handle it?",
    answer:
      "Exercise Stop Work Authority calmly and professionally. Isolate the immediate danger zone first so no worker stands under a suspended load, cite the specific hazard and approved Lift Plan / regulatory requirement (e.g., wind speed limit, outrigger matting, or invalid third-party crane certificate), document the observation, and escalate immediately to the HSE Manager and Project Manager if unresolved.",
    keyTerms: ["Stop Work Authority", "Lift Plan", "De-escalation", "Escalation"],
  },
  {
    id: "qa-8",
    category: "Safety Officer Behavioral",
    question: "What are the GCC summer midday break rules and heat stress controls?",
    answer:
      "GCC labor ministries (such as UAE MOHRE and Saudi MHRSD) ban direct sunlight outdoor work during peak summer midday hours (typically 12:30 PM–3:00 PM from June 15 to September 15 in UAE/KSA). Controls include Heat Index / WBGT monitoring, shaded rest areas with cooling, electrolyte hydration stations, buddy system, acclimatization for new workers, and urine-color hydration awareness charts.",
    keyTerms: ["Midday Break Ban", "WBGT / Heat Index", "Acclimatization", "Hydration"],
  },
];

export const HSE_CORE_GUIDES: HseGuideSection[] = [
  {
    id: "risk-assessment",
    title: "Risk Assessment (HIRA / JSA) Step-by-Step Guide",
    summary:
      "A practical 5-step methodology compliant with ISO 45001 and HSE HSG65 for identifying hazards and driving residual risk to ALARP.",
    steps: [
      "Step 1 — Break down the task or work area into distinct activities and identify physical, chemical, biological, ergonomic, and psychosocial hazards.",
      "Step 2 — Identify who might be harmed (workers, crane crew, subcontractors, visitors, nearby public) and how.",
      "Step 3 — Score Initial Risk = Likelihood (1–5) × Severity (1–5) before applying additional controls.",
      "Step 4 — Apply the Hierarchy of Controls (Elimination → Substitution → Engineering → Administrative → PPE) and calculate Residual Risk.",
      "Step 5 — Assign responsible action owners, communicate controls in Toolbox Talks, and review whenever site conditions or incidents occur.",
    ],
    gccNote:
      "GCC principal contractors require task-specific JSA/HIRA attachments signed by both the Construction Engineer and HSE Engineer before Permit to Work issuance.",
    toolLink: { label: "Open 5×5 Risk Assessment Calculator", href: "/tools/risk-assessment-calculator" },
  },
  {
    id: "ptw",
    title: "Permit to Work (PTW) System Guide",
    summary:
      "Formal documented control system authorizing high-risk non-routine work after verifying isolations, gas tests, and simultaneous operations (SIMOPS).",
    steps: [
      "Identify Permit Type: Hot Work, Cold Work, Confined Space Entry, Excavation, Working at Height, or Electrical Isolation / LOTO.",
      "Application & Hazard Review: Performing Authority submits PTW with JSA, Method Statement, and valid equipment/operator certificates.",
      "Site Verification & Gas Testing: Area Authority verifies LOTO isolations, fire watch, barricades, and calibrated atmospheric tests.",
      "Display & Toolbox Briefing: Active permit is displayed at the worksite and briefed to all crew members before work begins.",
      "Close-Out & Handback: Area inspected for housekeeping, smoldering embers (minimum 30–60 min fire watch after hot work), and isolations safely removed.",
    ],
    gccNote:
      "Oil & Gas operators (ADNOC, Saudi Aramco GI 2.100, QatarEnergy, PDO) enforce strict Issuer/Receiver certification tests before personnel may sign PTWs.",
    toolLink: { label: "Download / Print PTW Template", href: "/tools/hse-templates" },
  },
  {
    id: "method-statement",
    title: "Method Statement (RAMS) Preparation Guide",
    summary:
      "How to structure a Risk Assessment and Method Statement (RAMS) that passes GCC consultant and client HSE reviews on first submission.",
    steps: [
      "Scope of Work & Reference Drawings: Exact location, activity sequence, and applicable standards (QCS, OSHAD, BS/EN, OSHA).",
      "Roles & Competency Matrix: Name project manager, site engineer, lifting supervisor, rigger, fire watcher, and required third-party certificates.",
      "Plant, Tools & Materials: List inspected equipment, third-party calibration/load-test certificates, and COSHH/SDS chemical sheets.",
      "Step-by-Step Safe Work Sequence: Detail mobilization, access/egress, execution steps, inspection hold points, and demobilization.",
      "Emergency & Waste Plan: Nearest clinic, assembly point, spill kit location, rescue plan, and housekeeping disposal rules.",
    ],
    gccNote:
      "Never copy-paste generic RAMS documents; GCC consultants routinely reject submissions that lack site-specific emergency numbers and task-specific hazards.",
    toolLink: { label: "Open Method Statement Template", href: "/tools/hse-templates" },
  },
  {
    id: "toolbox-talk",
    title: "Toolbox Talk (TBT) Execution Guide",
    summary:
      "Deliver focused 5–10 minute pre-shift safety briefings that engage multilingual GCC crews instead of reading robotic scripts.",
    steps: [
      "Keep it task-specific: Match today's TBT topic directly to the shift's highest hazard (e.g., crane lifting, excavation, summer heat stress, abrasive wheels).",
      "Use visual aids & multilingual translation: Show actual damaged PPE, gas monitor alarms, or pictogram posters; translate key points into Arabic, Hindi, Urdu, Tagalog, or Nepali as needed.",
      "Ask 2 open-ended questions: Confirm workers can name the muster point, emergency number, and stop-work trigger.",
      "Record attendance accurately: Collect legible names, badge/ID numbers, signatures, date, and supervisor sign-off.",
    ],
    gccNote:
      "Daily documented TBTs are auditable deliverables during ADNOC, Ashghal, NEOM, and municipality HSE inspections.",
    toolLink: { label: "Open Printable Toolbox Talk Sheet", href: "/tools/hse-templates" },
  },
];

export const HSE_ABBREVIATIONS: HseAbbreviation[] = [
  { term: "ALARP", meaning: "As Low As Reasonably Practicable", context: "Risk management principle balancing risk reduction against time, effort, and cost." },
  { term: "COSHH", meaning: "Control of Substances Hazardous to Health", context: "Assessment and safe handling of chemicals, dusts, fumes, and biological hazards." },
  { term: "DART", meaning: "Days Away, Restricted, or Transferred", context: "OSHA 29 CFR 1904 injury rate measuring severe recordable workplace incidents." },
  { term: "ERP", meaning: "Emergency Response Plan", context: "Site-specific procedure for fire, H2S release, medical evacuation, and muster drills." },
  { term: "FAC", meaning: "First Aid Case", context: "Minor injury treated with first aid only; excluded from OSHA recordable TRIR." },
  { term: "H2S", meaning: "Hydrogen Sulfide", context: "Highly toxic, flammable sour gas common in GCC upstream oil, gas, and sewage works." },
  { term: "HIRA", meaning: "Hazard Identification and Risk Assessment", context: "Systematic process to identify hazards and evaluate control effectiveness." },
  { term: "IOGP", meaning: "International Association of Oil & Gas Producers", context: "Publishes global oil & gas safety KPI standards using a 1,000,000 man-hour base." },
  { term: "JSA / JHA", meaning: "Job Safety Analysis / Job Hazard Analysis", context: "Task-level breakdown of steps, hazards, and specific controls before execution." },
  { term: "LEL", meaning: "Lower Explosive Limit", context: "Minimum concentration of flammable gas/vapor in air capable of igniting." },
  { term: "LOTO", meaning: "Lockout / Tagout", context: "Hazardous energy isolation procedure preventing accidental startup during maintenance." },
  { term: "LTI", meaning: "Lost Time Injury", context: "Work-related injury resulting in at least one full missed workday beyond the day of incident." },
  { term: "LTIFR", meaning: "Lost Time Injury Frequency Rate", context: "Number of LTIs per 1,000,000 (IOGP) or 200,000 (OSHA) man-hours worked." },
  { term: "MEWP", meaning: "Mobile Elevating Work Platform", context: "Scissor lifts and boom lifts requiring IPAF/third-party operator certification." },
  { term: "MTC", meaning: "Medical Treatment Case", context: "Work-related injury requiring professional medical care beyond first aid (OSHA recordable)." },
  { term: "NFPA", meaning: "National Fire Protection Association", context: "International fire protection codes widely referenced by GCC Civil Defence authorities." },
  { term: "OSHAD", meaning: "Abu Dhabi Occupational Safety and Health System Framework", context: "Mandatory EHS regulatory system (now administered under ADPHC) in Abu Dhabi, UAE." },
  { term: "PPE", meaning: "Personal Protective Equipment", context: "Hard hat, safety boots, high-vis vest, eyewear, gloves, harness — last line of defense." },
  { term: "PTW", meaning: "Permit to Work", context: "Formal written authorization controlling high-risk work and isolations." },
  { term: "RAMS", meaning: "Risk Assessment and Method Statement", context: "Combined technical work sequence and hazard control package for client approval." },
  { term: "SCBA", meaning: "Self-Contained Breathing Apparatus", context: "Positive-pressure breathing equipment for IDLH, H2S, and confined space rescue." },
  { term: "SDS / MSDS", meaning: "Safety Data Sheet", context: "16-section GHS chemical hazard, handling, PPE, and firefighting document." },
  { term: "SIMOPS", meaning: "Simultaneous Operations", context: "Coordinating overlapping activities (e.g., lifting above hot work) to prevent conflict hazards." },
  { term: "SWL / WLL", meaning: "Safe Working Load / Working Load Limit", context: "Maximum certified load lifting gear or cranes may safely handle." },
  { term: "TBT", meaning: "Toolbox Talk", context: "Short pre-task safety briefing conducted with site crews." },
  { term: "TRIR", meaning: "Total Recordable Incident Rate", context: "OSHA recordable injuries per 200,000 man-hours worked." },
  { term: "WBGT", meaning: "Wet Bulb Globe Temperature", context: "Composite heat stress index combining temperature, humidity, wind, and solar radiation." },
];

export const GCC_SAFETY_REGULATIONS: GccRegulation[] = [
  {
    country: "United Arab Emirates (UAE)",
    authority: "MOHRE, Abu Dhabi Public Health Centre (OSHAD-SF), Dubai Municipality & Trakhees",
    keyFramework: "UAE Federal Decree-Law No. 33 of 2021 & Ministerial Resolution No. 32 of 1982",
    highlights: [
      "Mandatory midday outdoor work ban (June 15 – September 15, 12:30 PM – 3:00 PM).",
      "OSHAD-SF Codes of Practice apply across Abu Dhabi construction, energy, and industrial entities.",
      "Dubai Municipality Technical Guidelines & Civil Defence Life Safety Code govern Dubai worksites.",
    ],
  },
  {
    country: "Saudi Arabia (KSA)",
    authority: "MHRSD (National OSH Policy), GOSI, Saudi Civil Defense, Saudi Aramco / SABIC / NEOM",
    keyFramework: "Saudi Labor Law (Part VIII — Protection Against Occupational Hazards)",
    highlights: [
      "Midday outdoor sunlight work ban from June 15 to September 15 (12:00 PM – 3:00 PM).",
      "Mandatory OSH professional licensing (Kawader / National OSH Program) for Saudi-based safety roles.",
      "Major energy & Vision 2030 projects enforce Saudi Aramco Construction Safety Manual (CSM) & GI standards.",
    ],
  },
  {
    country: "Qatar",
    authority: "Ministry of Labour (MoL), Ashghal, QatarEnergy, Qatar Civil Defence (QCDD)",
    keyFramework: "Qatar Labor Law No. 14 of 2004 & Qatar Construction Specifications (QCS 2014)",
    highlights: [
      "Strict summer heat stress regulation banning outdoor work from 10:00 AM to 3:30 PM (June 1 – September 15) and whenever WBGT exceeds 32.1°C.",
      "QCS Section 1 Part 10 specifies detailed construction safety, scaffolding, and lifting rules.",
    ],
  },
  {
    country: "Oman",
    authority: "Ministry of Labour (MoL), Petroleum Development Oman (PDO), OPAL",
    keyFramework: "Oman Labor Law & Ministerial Decision 286/2008 (OSH Regulation)",
    highlights: [
      "Midday break ban during June, July, and August (12:30 PM – 3:30 PM).",
      "Oil & gas contractors follow PDO SP-1231 / HSE Specification and OPAL Unified Safety Standards.",
    ],
  },
  {
    country: "Kuwait",
    authority: "Public Authority of Manpower (PAM), KOC / KNPC, Kuwait Fire Force",
    keyFramework: "Kuwait Labor Law No. 6 of 2010 & PAM OSH Decisions",
    highlights: [
      "Summer outdoor work ban from June 1 to August 31 (11:00 AM – 4:00 PM).",
      "KOC HSEMS procedures govern upstream oil & gas contractor permits, H2S, and lifting operations.",
    ],
  },
  {
    country: "Bahrain",
    authority: "Ministry of Labour (MoL), Bapco Energies, General Directorate of Civil Defence",
    keyFramework: "Bahrain Labor Law No. 36 of 2012 & Ministerial Order on OSH",
    highlights: [
      "Midday outdoor work ban across July and August (12:00 PM – 4:00 PM).",
      "Mandatory OSH committee & risk assessments for industrial and construction employers.",
    ],
  },
];
