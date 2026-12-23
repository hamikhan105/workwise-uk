export interface CertificationDetail {
  slug: string;
  code: string;
  title: string;
  awardingBody: string;
  level: "Foundation" | "Intermediate" | "Advanced" | "Management System" | "Specialist";
  typicalDuration: string;
  gccRecognition: string;
  jobFilterValue: string;
  overview: string;
  eligibility: string[];
  courseOutline: string[];
  examInfo: {
    format: string;
    assessmentMethod: string;
    validity: string;
  };
  careerOpportunities: string[];
  officialLinks: Array<{ label: string; url: string }>;
  preparationResources: Array<{ label: string; href: string; description: string }>;
  lastReviewed: string;
}

export const HSE_CERTIFICATIONS: CertificationDetail[] = [
  {
    slug: "nebosh-igc",
    code: "NEBOSH IGC",
    title: "NEBOSH International General Certificate in Occupational Health and Safety",
    awardingBody: "NEBOSH (National Examination Board in Occupational Safety and Health, UK)",
    level: "Intermediate",
    typicalDuration: "10–14 days full-time or 6–12 weeks part-time (~110 study hours)",
    gccRecognition: "Baseline standard for Safety Officer and HSE Engineer roles across UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain.",
    jobFilterValue: "NEBOSH IGC",
    overview:
      "The NEBOSH International General Certificate (IGC) is one of the most widely recognized international occupational health and safety qualifications in the Gulf Cooperation Council (GCC). Aligned with ILO codes of practice and ISO 45001 principles, it equips safety practitioners with practical risk assessment and safety management competence.",
    eligibility: [
      "No formal academic prerequisites are mandated by NEBOSH.",
      "Recommended English reading and writing proficiency (equivalent to IELTS 6.0 or higher) to complete scenario-based written assessments.",
      "Suitable for aspiring Safety Officers, Site Supervisors, Engineers, and Operations Managers.",
    ],
    courseOutline: [
      "Unit IG1: Management of Health and Safety — Foundations, policy, organizing, promoting safety culture, risk profiling, monitoring, auditing, and incident investigation.",
      "Unit IG2: Risk Assessment — Physical and psychological health hazards, musculoskeletal health, chemical and biological agents, work equipment, fire, electricity, and general workplace issues.",
    ],
    examInfo: {
      format: "Two assessments: IG1 Open Book Examination (24-hour digital scenario exam + closing interview) and IG2 Practical Risk Assessment.",
      assessmentMethod: "Evaluated externally by NEBOSH examiners; both IG1 and IG2 must be passed within 5 years.",
      validity: "Qualification does not expire, though employers expect ongoing CPD and refresher training.",
    },
    careerOpportunities: [
      "HSE Officer / Safety Officer (Construction, Infrastructure, Oil & Gas)",
      "Site Safety Coordinator / Junior HSE Engineer",
      "QHSE Inspector across UAE, Saudi Vision 2030 megaprojects, and Qatar industrial hubs",
    ],
    officialLinks: [
      { label: "NEBOSH Official IGC Qualification Page", url: "https://www.nebosh.org.uk/qualifications/international-general-certificate/" },
      { label: "NEBOSH Learning Partner Directory (Verify Providers)", url: "https://www.nebosh.org.uk/where-to-study/" },
      { label: "NEBOSH Certificate Verification Portal", url: "https://www.nebosh.org.uk/verifications/" },
    ],
    preparationResources: [
      { label: "5×5 Risk Assessment Calculator", href: "/tools/risk-assessment-calculator", description: "Practice IG2 risk rating and ISO 45001 control hierarchies." },
      { label: "HSE Learning Center — Interview & PTW Guides", href: "/learning", description: "Prepare for GCC HSE Officer technical interviews." },
      { label: "TRIR & LTIFR Safety Rate Calculator", href: "/tools/trir-ltifr-calculator", description: "Master lagging indicator formulas tested in IG1 scenarios." },
    ],
    lastReviewed: "2026-12-23",
  },
  {
    slug: "nebosh-diploma",
    code: "NEBOSH Diploma",
    title: "NEBOSH International Diploma for Occupational Health and Safety Management Professionals",
    awardingBody: "NEBOSH (UK)",
    level: "Advanced",
    typicalDuration: "6–18 months (~475 total qualification hours)",
    gccRecognition: "Preferred senior credential for HSE Managers, Corporate HSE Advisors, and ADNOC / Aramco / QatarEnergy senior safety posts.",
    jobFilterValue: "NEBOSH Diploma",
    overview:
      "The NEBOSH International Diploma (IDip) is a degree-level professional qualification designed for experienced safety practitioners aiming for senior HSE management, corporate advisory, and Chartered Membership pathways (such as IOSH Chartered Member).",
    eligibility: [
      "NEBOSH IGC or equivalent foundational safety knowledge is strongly recommended.",
      "Recommended 2+ years of practical workplace health and safety experience.",
      "Strong analytical writing skills (IELTS 7.0+ equivalent recommended).",
    ],
    courseOutline: [
      "Unit DI1: Know — Workplace health and safety principles (socio-political context, corporate governance, safety culture, human factors, competence).",
      "Unit DI2: Do — Controlling workplace health issues (occupational hygiene, toxicology, noise, vibration, radiation, ergonomics).",
      "Unit DI3: Do — Controlling workplace safety issues (safe systems of work, process safety, fire & explosion, plant & machinery, construction).",
    ],
    examInfo: {
      format: "Three scenario-based written assignments / case-study assessments (DI1, DI2, DI3) submitted via the NEBOSH digital portal.",
      assessmentMethod: "Externally marked by NEBOSH; graded Pass, Credit, or Distinction.",
      validity: "Lifetime qualification; supports academic eligibility for IOSH GradIOSH/CertIOSH/CMIOSH progression.",
    },
    careerOpportunities: [
      "HSE Manager / Project HSE Lead (EPC & Oil & Gas)",
      "Corporate HSE Advisor / Principal Safety Consultant",
      "Head of Health, Safety & Environment across GCC multi-site portfolios",
    ],
    officialLinks: [
      { label: "NEBOSH Official International Diploma Page", url: "https://www.nebosh.org.uk/qualifications/international-diploma-for-occupational-health-and-safety-management-professionals/" },
      { label: "Verify Official NEBOSH Learning Partners", url: "https://www.nebosh.org.uk/where-to-study/" },
    ],
    preparationResources: [
      { label: "HSE Document Templates Hub", href: "/tools/hse-templates", description: "Review PTW, JSA, Method Statement, and Incident Report structures." },
      { label: "GCC Salary Guide", href: "/salary-guide", description: "Compare senior HSE Manager salary bands across the 6 GCC nations." },
    ],
    lastReviewed: "2026-12-23",
  },
  {
    slug: "iosh-managing-safely",
    code: "IOSH Managing Safely",
    title: "IOSH Managing Safely",
    awardingBody: "IOSH (Institution of Occupational Safety and Health, UK)",
    level: "Foundation",
    typicalDuration: "3–4 days (approx. 24 guided hours)",
    gccRecognition: "Widely accepted across GCC construction, hospitality, facilities management, and logistics for line managers, site engineers, and supervisors.",
    jobFilterValue: "IOSH Managing Safely",
    overview:
      "IOSH Managing Safely is a practical foundation course designed for managers, team leaders, and supervisors in any sector. It delivers actionable risk assessment and incident investigation skills without heavy legal jargon.",
    eligibility: [
      "Open to managers, supervisors, engineers, and aspiring safety coordinators from any industry.",
      "No prior health and safety qualifications required.",
    ],
    courseOutline: [
      "Module 1: Introducing Managing Safely",
      "Module 2: Assessing Risks (5×5 matrix & hierarchy of controls)",
      "Module 3: Controlling Risks",
      "Module 4: Understanding Responsibilities",
      "Module 5: Understanding Hazards",
      "Module 6: Investigating Incidents",
      "Module 7: Measuring Performance",
    ],
    examInfo: {
      format: "30-question multi-format knowledge assessment (45 minutes) plus a practical workplace risk assessment project.",
      assessmentMethod: "Assessed by an IOSH-approved training provider under IOSH quality assurance.",
      validity: "Does not expire; IOSH recommends a Managing Safely Refresher every 3 years.",
    },
    careerOpportunities: [
      "Site Supervisor / Foreman with Safety Responsibility",
      "Facilities & Operations Manager",
      "Junior Safety Assistant / Stepping stone toward NEBOSH IGC",
    ],
    officialLinks: [
      { label: "IOSH Official Managing Safely Page", url: "https://iosh.com/training-and-skills/iosh-training-courses/managing-safely/" },
      { label: "IOSH Approved Training Provider Finder", url: "https://iosh.com/training-and-skills/find-a-training-provider/" },
    ],
    preparationResources: [
      { label: "5×5 Risk Assessment Calculator", href: "/tools/risk-assessment-calculator", description: "Interactive practice aligned with IOSH Module 2." },
      { label: "Field Safety Checklists", href: "/tools/safety-checklists", description: "Run PPE, Fire, Height, and Manual Handling inspections." },
    ],
    lastReviewed: "2026-12-23",
  },
  {
    slug: "osha-10-30",
    code: "OSHA 10 / 30",
    title: "OSHA 10-Hour & 30-Hour Outreach Training (Construction & General Industry)",
    awardingBody: "U.S. Department of Labor — OSHA Outreach Training Program",
    level: "Foundation",
    typicalDuration: "10 hours (workers) or 30 hours (supervisors/safety personnel)",
    gccRecognition: "Frequently requested alongside NEBOSH IGC on US-managed EPC, Saudi Aramco, and oilfield contractor sites. Note: Official DOL Outreach cards have strict U.S. geographic jurisdiction rules.",
    jobFilterValue: "OSHA 30 Hours",
    overview:
      "OSHA 10-Hour and 30-Hour Outreach courses teach hazard recognition, avoidance, abatement, and prevention based on U.S. 29 CFR 1926 (Construction) or 29 CFR 1910 (General Industry) standards. Important compliance note: OSHA officially restricts DOL Outreach card issuance to training conducted within U.S. jurisdiction; international learners should verify whether a course is an OSHA-standard awareness program versus an authorized U.S. DOL Outreach card.",
    eligibility: [
      "OSHA 10-Hour: Designed for entry-level construction or general industry workers.",
      "OSHA 30-Hour: Designed for supervisors, foremen, and workers with site safety duties.",
      "No formal prerequisites.",
    ],
    courseOutline: [
      "Introduction to OSHA & Worker Rights",
      "Focus Four Hazards (Falls, Electrocution, Struck-By, Caught-In/Between)",
      "Personal Protective Equipment (PPE) & Health Hazards in Construction",
      "Scaffolding, Excavations, Stairways & Ladders, Cranes & Rigging (30-Hr)",
      "Managing Safety & Health Programs and Job Hazard Analysis (30-Hr)",
    ],
    examInfo: {
      format: "Attendance-based contact hours + topic quizzes / final assessment (minimum 70% passing score on online authorized programs).",
      assessmentMethod: "Delivered only by OSHA-authorized Outreach trainers (verify authorization status on OSHA.gov).",
      validity: "DOL cards do not have a federal expiration date, though employers typically require refreshers every 3–5 years.",
    },
    careerOpportunities: [
      "Safety Inspector / Permit Receiver on US-standard GCC EPC projects",
      "Construction Site Supervisor / Rigging & Scaffolding Safety Coordinator",
      "Supplemental technical credential paired with NEBOSH IGC",
    ],
    officialLinks: [
      { label: "OSHA Official Outreach Training Program", url: "https://www.osha.gov/training/outreach" },
      { label: "OSHA Authorized Online Providers List", url: "https://www.osha.gov/training/outreach/training-providers" },
    ],
    preparationResources: [
      { label: "TRIR & OSHA 200,000-Hr Calculator", href: "/tools/trir-ltifr-calculator", description: "Calculate OSHA 29 CFR 1904 TRIR and DART rates." },
      { label: "Working at Height & PPE Checklists", href: "/tools/safety-checklists", description: "Verify Focus Four fall protection and PPE controls." },
    ],
    lastReviewed: "2026-12-23",
  },
  {
    slug: "osha-510-511",
    code: "OSHA 510 / 511",
    title: "OSHA #510 (Construction) & OSHA #511 (General Industry) Standards",
    awardingBody: "OSHA Training Institute Education Centers (OTIEC)",
    level: "Intermediate",
    typicalDuration: "4 days (~26 contact hours each)",
    gccRecognition: "Valued technical standards training for US-contractor safety engineers and trainers pursuing OSHA #500 / #501 trainer credentials.",
    jobFilterValue: "OSHA 510 / 511",
    overview:
      "OSHA #510 covers Occupational Safety and Health Standards for the Construction Industry (29 CFR 1926), while OSHA #511 covers General Industry standards (29 CFR 1910). Both are official prerequisite courses for becoming an authorized OSHA Outreach Trainer (#500 / #501).",
    eligibility: [
      "Open to safety professionals, engineers, and site managers seeking deep regulatory fluency in 29 CFR 1926 or 1910.",
      "Required prerequisite (plus 5 years of verified safety experience) if progressing to OSHA #500 or #501 Trainer courses.",
    ],
    courseOutline: [
      "OSHA #510: Scope & application of 29 CFR 1926, Focus Four, cranes, excavation, confined space in construction, scaffolding, and steel erection.",
      "OSHA #511: Scope & application of 29 CFR 1910, walking-working surfaces, LOTO, machine guarding, hazard communication, respiratory protection, and electrical safety.",
    ],
    examInfo: {
      format: "Instructor-led OTI Education Center course (in-person or authorized virtual) with written end-of-course examination.",
      assessmentMethod: "Minimum passing grade set by the OTI Education Center (typically 70%+).",
      validity: "Prerequisite credit toward OSHA #500/#501 must be completed within 7 years.",
    },
    careerOpportunities: [
      "HSE Compliance Engineer on USACE / international EPC contracts in the Gulf",
      "Corporate HSE Trainer & Standards Auditor",
      "Pathway to Authorized OSHA Outreach Trainer (#500 / #501)",
    ],
    officialLinks: [
      { label: "OSHA OTI Education Centers Course Catalog", url: "https://www.osha.gov/otiec/courses/title_description" },
      { label: "Find an Official OTI Education Center", url: "https://www.osha.gov/otiec" },
    ],
    preparationResources: [
      { label: "HSE Learning Center — Regulations & PTW", href: "/learning", description: "Review LOTO, confined space, and excavation safety controls." },
    ],
    lastReviewed: "2026-12-23",
  },
  {
    slug: "asp-csp",
    code: "ASP / CSP",
    title: "Associate Safety Professional (ASP) & Certified Safety Professional (CSP)",
    awardingBody: "BCSP (Board of Certified Safety Professionals, USA)",
    level: "Advanced",
    typicalDuration: "Self-paced exam prep (3–9 months typical study)",
    gccRecognition: "Gold-standard executive credential across Saudi Aramco, ADNOC, QatarEnergy, and multinational engineering consultancies.",
    jobFilterValue: "ASP / CSP",
    overview:
      "Awarded by the Board of Certified Safety Professionals (BCSP), the ASP and CSP are ANSI/ISO 17024 accredited certifications recognized worldwide as top benchmarks for safety engineering, risk management, and executive HSE leadership.",
    eligibility: [
      "ASP: Bachelor's degree in any field (or Associate degree in safety/health/environment) + 1 year of professional safety experience (50%+ preventative safety duties).",
      "CSP: Bachelor's degree in any field + 4 years of professional safety experience + holding a BCSP-qualified credential (such as ASP, GradIOSH/CMIOSH, or NEBOSH Diploma via BCSP qualified list).",
    ],
    courseOutline: [
      "Advanced Sciences & Math (Industrial hygiene calculations, physics, fire dynamics, engineering mechanics)",
      "Safety Management Systems, Risk Management & Business Continuity",
      "Ergonomics, Fire Prevention, Emergency Management & Environmental Protection",
      "Training, Law & Ethics, Occupational Health, and Process Safety Management",
    ],
    examInfo: {
      format: "Computer-based Pearson VUE exam — 200 multiple-choice questions (ASP: 5 hours; CSP: 5.5 hours).",
      assessmentMethod: "Directly administered and proctored by BCSP / Pearson VUE globally (including GCC test centers in Dubai, Riyadh, Doha, Muscat, Kuwait City, Manama).",
      validity: "Requires annual renewal fee + 25 Recertification Points every 5 years.",
    },
    careerOpportunities: [
      "Corporate HSE Director / VP of Health, Safety & Environment",
      "Principal Safety Engineer (Oil & Gas, Petrochemical, Megaprojects)",
      "Senior Loss Prevention Engineer (Saudi Aramco / GCC NOCs)",
    ],
    officialLinks: [
      { label: "BCSP Official CSP Certification Guide", url: "https://www.bcsp.org/certified-safety-professional-csp/" },
      { label: "BCSP Official ASP Certification Guide", url: "https://www.bcsp.org/associate-safety-professional-asp/" },
      { label: "BCSP Credential Holder Directory", url: "https://www.bcsp.org/credential-holder-directory/" },
    ],
    preparationResources: [
      { label: "TRIR, LTIFR & Severity Calculator", href: "/tools/trir-ltifr-calculator", description: "Practice safety performance KPI calculations." },
      { label: "GCC Salary Guide", href: "/salary-guide", description: "View senior HSE Director & Principal Engineer compensation benchmarks." },
    ],
    lastReviewed: "2026-12-23",
  },
  {
    slug: "iso-45001",
    code: "ISO 45001",
    title: "ISO 45001:2018 Lead Auditor / Internal Auditor (OH&S Management Systems)",
    awardingBody: "ISO Standard — Audited/Certified via CQI-IRCA or Exemplar Global Approved Providers",
    level: "Management System",
    typicalDuration: "2 days (Internal Auditor) or 5 days / 40 hours (Lead Auditor)",
    gccRecognition: "Essential for QHSE Managers, HSE Auditors, and contractors working under UAE OSHAD, Qatar QCS, and Saudi major project requirements.",
    jobFilterValue: "ISO 45001",
    overview:
      "ISO 45001:2018 is the international standard for Occupational Health and Safety Management Systems (OH&SMS). Lead Auditor training (accredited by bodies such as CQI-IRCA or Exemplar Global) qualifies professionals to plan, conduct, report, and follow up on first-, second-, and third-party OH&S audits.",
    eligibility: [
      "Prior knowledge of ISO 45001 clauses, PDCA cycle, and workplace hazard identification is recommended before taking a 5-day Lead Auditor course.",
    ],
    courseOutline: [
      "ISO 45001:2018 Clauses 4–10 (Context, Leadership & Worker Participation, Planning, Support, Operation, Performance Evaluation, Improvement)",
      "ISO 19011 Auditing Guidelines — Planning, Checklists, Opening/Closing Meetings",
      "Nonconformity Reporting (NCR), Root Cause Analysis & Corrective Action Verification",
    ],
    examInfo: {
      format: "Continuous course assessment + CQI-IRCA / Exemplar Global accredited written or online proctored examination.",
      assessmentMethod: "Evaluated by accredited certification training body (verify ATP status on CQI-IRCA or Exemplar Global).",
      validity: "Training certificate does not expire; auditor registration requires annual CPD & audit logs.",
    },
    careerOpportunities: [
      "QHSE Systems Manager / ISO 45001 Lead Auditor",
      "Compliance & HSE Audit Specialist",
      "Integrated Management System (IMS: ISO 9001/14001/45001) Coordinator",
    ],
    officialLinks: [
      { label: "ISO Official ISO 45001:2018 Standard Page", url: "https://www.iso.org/standard/63787.html" },
      { label: "CQI-IRCA Approved Training Partner Search", url: "https://www.quality.org/training" },
    ],
    preparationResources: [
      { label: "Safety Observation & NCR Tracker", href: "/tools/safety-observation-tracker", description: "Track nonconformities and corrective actions per Clause 10.2." },
    ],
    lastReviewed: "2026-12-23",
  },
  {
    slug: "first-aid",
    code: "First Aid",
    title: "Workplace & Emergency First Aid at Work (CPR / AED)",
    awardingBody: "Recognized Regional & International Bodies (AHA, Highfield, Red Crescent, DCAS/HABC)",
    level: "Specialist",
    typicalDuration: "1 day (Emergency First Aid) to 3 days (First Aid at Work)",
    gccRecognition: "Mandatory statutory ratio on GCC construction sites, factories, hotels, and offices (e.g., Dubai DCAS, Abu Dhabi OSHAD, Saudi Civil Defense).",
    jobFilterValue: "First Aid Certification",
    overview:
      "Workplace First Aid & Basic Life Support (CPR/AED) training enables designated first aiders and HSE officers to stabilize injured workers during the critical minutes before emergency medical services arrive.",
    eligibility: [
      "Open to all employees, safety officers, security personnel, and site supervisors.",
      "Physical ability to perform practical CPR demonstrations is typically required.",
    ],
    courseOutline: [
      "Primary Survey (DRABC) & Scene Safety Management",
      "Cardiopulmonary Resuscitation (CPR) & Automated External Defibrillator (AED)",
      "Severe Bleeding Control, Shock, Burns, Fractures, and Heat Exhaustion / Heatstroke (critical for GCC summer work)",
      "Choking, Unresponsive Casualty Recovery Position, and Incident Handover",
    ],
    examInfo: {
      format: "Practical skills demonstration + short multiple-choice knowledge check.",
      assessmentMethod: "Assessed in-person by an accredited instructor approved by local municipal/health authorities (e.g., DCAS in Dubai, AHA, Highfield).",
      validity: "Typically valid for 2 to 3 years (renewal required).",
    },
    careerOpportunities: [
      "Designated Site First Aider (Mandatory across GCC worksites)",
      "Essential supplemental credential for Safety Officers, Security Guards & Camp Bosses",
    ],
    officialLinks: [
      { label: "HSE UK First Aid at Work Guidance", url: "https://www.hse.gov.uk/firstaid/" },
      { label: "American Heart Association (AHA) Training Locator", url: "https://atlas.heart.org/" },
    ],
    preparationResources: [
      { label: "HSE Learning Center — Emergency & Heat Stress Guides", href: "/learning", description: "Review GCC emergency response and heat stress prevention practices." },
    ],
    lastReviewed: "2026-12-23",
  },
  {
    slug: "fire-safety",
    code: "Fire Safety",
    title: "Fire Safety, Fire Warden & Fire Protection Standards (NFPA / Civil Defence)",
    awardingBody: "NFPA, NEBOSH Fire Certificate, Highfield, and GCC National Civil Defence Authorities",
    level: "Specialist",
    typicalDuration: "0.5–1 day (Fire Warden) to 5+ days (NEBOSH Certificate in Fire Safety / NFPA)",
    gccRecognition: "Mandated across UAE Civil Defence, Saudi Civil Defense, and Qatar QCDD for commercial towers, warehouses, refineries, and construction hot-work operations.",
    jobFilterValue: "Fire Safety",
    overview:
      "Fire Safety qualifications range from practical Fire Marshal / Fire Warden courses (evacuation, PASS extinguisher use, fire watch) to advanced fire risk assessment credentials (NEBOSH Fire Certificate, NFPA Certified Fire Protection Specialist).",
    eligibility: [
      "Fire Warden / Fire Watch: No prerequisites.",
      "NEBOSH Fire Safety / NFPA CFPS: Recommended baseline HSE or engineering experience.",
    ],
    courseOutline: [
      "Fire Triangle / Tetrahedron, Classes of Fire (A, B, C, D, F/K) & Extinguishing Media",
      "Active & Passive Fire Protection Systems (Sprinklers, Alarms, Compartmentation, Fire Doors)",
      "Hot Work Permit Controls & Fire Watch Duties",
      "Emergency Evacuation Drills, Assembly Point Roll Call & Fire Risk Assessment",
    ],
    examInfo: {
      format: "Practical fire drill/extinguisher demo for Warden courses; scenario-based open-book/written exam for NEBOSH Fire or NFPA credentials.",
      assessmentMethod: "Verify provider approval with local Civil Defence or official awarding body (NEBOSH / NFPA).",
      validity: "Fire Warden refreshers typically every 1–2 years; NEBOSH/NFPA per awarding body rules.",
    },
    careerOpportunities: [
      "Fire & Safety Officer / Industrial Firefighter",
      "Hot Work Fire Watcher (Oil & Gas Turnarounds & Construction)",
      "Fire Risk Assessor / Life Safety Inspector",
    ],
    officialLinks: [
      { label: "NFPA Official Codes, Standards & Certifications", url: "https://www.nfpa.org/" },
      { label: "NEBOSH Certificate in Fire Safety", url: "https://www.nebosh.org.uk/qualifications/nebosh-certificate-in-fire-safety/" },
    ],
    preparationResources: [
      { label: "Interactive Fire Safety Inspection Checklist", href: "/tools/safety-checklists", description: "Audit extinguishers, exits, alarms, and hot-work controls." },
    ],
    lastReviewed: "2026-12-23",
  },
  {
    slug: "risk-assessment",
    code: "Risk Assessment",
    title: "Hazard Identification & Risk Assessment (HIRA / ISO 31000 / CIEH / Highfield)",
    awardingBody: "ISO 31000 Framework — Accredited courses via Highfield, CIEH, NEBOSH, or IOSH",
    level: "Specialist",
    typicalDuration: "1–3 days",
    gccRecognition: "Core daily competency required on every GCC construction, manufacturing, and energy project for JSA, RAMS, and Permit-to-Work sign-off.",
    jobFilterValue: "Risk Assessment",
    overview:
      "Structured Risk Assessment training equips supervisors, engineers, and safety officers to systematically identify hazards, evaluate likelihood and severity using 5×5 matrices, apply the ISO 45001 Hierarchy of Controls, and reduce residual risk to ALARP (As Low As Reasonably Practicable).",
    eligibility: [
      "Suitable for HSE practitioners, site engineers, project managers, and permit issuers.",
    ],
    courseOutline: [
      "5-Step Risk Assessment Process (Identify hazards, decide who might be harmed, evaluate risks, record findings, review)",
      "Qualitative 5×5 Likelihood × Severity Scoring & ALARP Principles",
      "Hierarchy of Controls: Elimination, Substitution, Engineering, Administrative, PPE",
      "Job Safety Analysis (JSA) & Dynamic / Task-Specific Risk Assessments",
    ],
    examInfo: {
      format: "Multiple-choice assessment plus practical workplace risk assessment submission.",
      assessmentMethod: "Delivered by accredited centers (verify with Highfield / IOSH / NEBOSH).",
      validity: "Ongoing competency; refresh when workplace standards or regulations change.",
    },
    careerOpportunities: [
      "HSE Risk Assessment Specialist / Permit-to-Work Coordinator",
      "Site Engineer & Construction Supervisor preparing RAMS & JSA packages",
    ],
    officialLinks: [
      { label: "ISO 31000 Risk Management Standard", url: "https://www.iso.org/iso-31000-risk-management.html" },
      { label: "HSE UK Managing Risks & Risk Assessment at Work", url: "https://www.hse.gov.uk/simple-health-safety/risk/index.htm" },
    ],
    preparationResources: [
      { label: "5×5 Risk Assessment Calculator", href: "/tools/risk-assessment-calculator", description: "Score initial & residual risks and print a JSA sheet." },
      { label: "HSE Learning Center — Risk Assessment & RAMS Guide", href: "/learning", description: "Step-by-step HIRA and Method Statement walkthrough." },
    ],
    lastReviewed: "2026-12-23",
  },
];

export function getCertificationBySlug(slug: string): CertificationDetail | undefined {
  return HSE_CERTIFICATIONS.find((c) => c.slug === slug);
}
