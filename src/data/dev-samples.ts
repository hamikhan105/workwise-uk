/**
 * DEVELOPMENT-ONLY PREVIEW SAMPLES
 * ---------------------------------------------------------------------------
 * Per SPEC.md §0:
 * "No fake reviews, statistics, logos, jobs or listings.
 *  Sample data only in development, clearly marked."
 *
 * These entries are NEVER displayed in production and are always rendered
 * alongside an explicit `DEV SAMPLE` badge and notice during Phase 1 layout
 * development. Real employer-submitted jobs and published editorial articles
 * replace these in Phases 3 and 4 via Supabase.
 */

export interface DevSampleJob {
  id: string;
  title: string;
  company: string;
  city: string;
  category: string;
  contractType: "Full-time" | "Contract" | "Part-time";
  salaryRange: string;
  postedLabel: string;
  isDevSample: true;
}

export interface DevSampleArticle {
  slug: string;
  section: "money" | "guides";
  categoryLabel: string;
  title: string;
  excerpt: string;
  author: string;
  dateLabel: string;
  readTime: string;
  disclaimer: string;
  isDevSample: true;
}

export const DEV_SAMPLE_JOBS: DevSampleJob[] = [
  {
    id: "dev-sample-1",
    title: "Qualified Commercial Electrician (18th Edition)",
    company: "Sample Employer — Placeholder Listing",
    city: "Manchester",
    category: "electrician",
    contractType: "Full-time",
    salaryRange: "£42,000 – £48,000 / yr",
    postedLabel: "Dev sample",
    isDevSample: true,
  },
  {
    id: "dev-sample-2",
    title: "HGV Class 1 Regional Delivery Driver",
    company: "Sample Employer — Placeholder Listing",
    city: "Birmingham",
    category: "driver",
    contractType: "Full-time",
    salaryRange: "£38,500 – £44,000 / yr",
    postedLabel: "Dev sample",
    isDevSample: true,
  },
  {
    id: "dev-sample-3",
    title: "Full-Stack TypeScript Engineer (Hybrid)",
    company: "Sample Employer — Placeholder Listing",
    city: "Leeds",
    category: "it",
    contractType: "Full-time",
    salaryRange: "£50,000 – £60,000 / yr",
    postedLabel: "Dev sample",
    isDevSample: true,
  },
  {
    id: "dev-sample-4",
    title: "Senior Support & Care Worker (NVQ Level 3)",
    company: "Sample Employer — Placeholder Listing",
    city: "Bristol",
    category: "care",
    contractType: "Full-time",
    salaryRange: "£27,500 – £31,000 / yr",
    postedLabel: "Dev sample",
    isDevSample: true,
  },
];

export const DEV_SAMPLE_ARTICLES: DevSampleArticle[] = [
  {
    slug: "understanding-uk-tax-codes-and-payslips",
    section: "money",
    categoryLabel: "Tax",
    title: "Understanding Your UK Tax Code & Payslip Deductions",
    excerpt:
      "A clear breakdown of 1257L, emergency tax codes, Class 1 National Insurance, and workplace pension contributions with direct gov.uk references.",
    author: "WorkWise Editorial (Dev Sample)",
    dateLabel: "Draft Preview",
    readTime: "6 min read",
    disclaimer: "General information, not financial advice.",
    isDevSample: true,
  },
  {
    slug: "uk-budgeting-and-emergency-savings-basics",
    section: "money",
    categoryLabel: "Savings & Budgeting",
    title: "Building an Emergency Buffer on a UK Monthly Salary",
    excerpt:
      "Practical ways to compare FSCS-protected easy-access savings accounts, map council tax and energy bills, and plan recurring costs.",
    author: "WorkWise Editorial (Dev Sample)",
    dateLabel: "Draft Preview",
    readTime: "5 min read",
    disclaimer: "General information, not financial advice.",
    isDevSample: true,
  },
  {
    slug: "uk-skilled-worker-visa-official-checklist",
    section: "guides",
    categoryLabel: "Visa Guide",
    title: "Where to Check Official UK Skilled Worker Visa Rules",
    excerpt:
      "Step-by-step orientation to the official gov.uk sponsorship register, salary thresholds, and right-to-work share codes.",
    author: "WorkWise Editorial (Dev Sample)",
    dateLabel: "Draft Preview",
    readTime: "7 min read",
    disclaimer: "Links to gov.uk. General information, not personal immigration advice.",
    isDevSample: true,
  },
  {
    slug: "structured-interview-prep-for-uk-trades-and-tech",
    section: "guides",
    categoryLabel: "Interview",
    title: "Preparing for Competency & Trade Interviews in the UK",
    excerpt:
      "How to structure STAR answers, bring the right CSCS or trade certificates, and ask practical questions about shifts, overtime, and progression.",
    author: "WorkWise Editorial (Dev Sample)",
    dateLabel: "Draft Preview",
    readTime: "5 min read",
    disclaimer: "Editorial career guidance.",
    isDevSample: true,
  },
];
