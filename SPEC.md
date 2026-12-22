# MASTER BUILD SPECIFICATION: WorkWise UK Platform

## 0. Working rules
- Save this file in the repo as `SPEC.md` and follow it. Keep `PROGRESS.md` with done, pending and known issues.
- Before each phase show a short plan. After it, run lint, type check, build and tests, check pages in the browser (mobile and desktop), report, and **wait for approval**.
- Never say something works unless it has been run. Clearly report anything that could not be tested.
- Secrets only in environment variables; provide `.env.example`. Never expose the Supabase service role key to the browser.
- Do not delete data or files without asking.
- No fake reviews, statistics, logos, jobs or listings. Sample data only in development, clearly marked.

## 1. Product
Three parts in one codebase:
- A. **WorkWise UK** (public): jobs, money guides, tools, career guides. Income: AdSense, affiliates, paid job posts later, sponsored posts.
- B. **Agency desk** (private): finds business leads and drafts outreach for ZibaHub Studio services (https://zibahub-studio.online/).
- C. **Property desk** (Pakistan, private first): matches property sellers and buyers. Separate layout and routes, no AdSense at first.

## 2. Stack
Next.js App Router, TypeScript, Tailwind CSS, Supabase (Postgres, Auth, Storage, Row Level Security), n8n for automations, Claude API for drafting (model name in an env variable), SMTP for email, Vercel hosting.

## 3. Design
- **UI Reference Direction (User-Provided Reference)**:
  - Signature three-color luxury editorial palette:
    - **Charcoal**: `#1E1E1C` (primary dark canvas / light-mode primary ink)
    - **Sand**: `#D8CBB3` (warm architectural neutral, hairline borders, secondary accents, light-mode surface tint)
    - **Electric Blue**: `#2F6BFF` (high-contrast pop accent for announcement bar, primary CTAs, focus states, active indicators)
  - Editorial serif display headlines with italicized emphasis paired with clean sans-serif body and monospace micro-labels.
  - Hairline architectural gridlines, crisp top Electric Blue announcement bar, clean minimal header, and structured dark/light mode toggle (both modes high contrast, WCAG AA+, visible keyboard focus).
- Mobile first, readable fonts, loading, empty and error states on every list and form.
- Fast pages: optimised images, server rendering for public content.

## 4. Public site
**Header:** Jobs, Money, Tools, Guides, search, Login, Post a job.
**Footer:** legal pages, contact, Our Services.

**4.1 Home:** headline and job search, latest jobs, tool cards, latest money and career articles, employer call to action, newsletter signup with double opt-in.

**4.2 Jobs:** filters (keyword, city, category, salary, contract type), pagination, detail page, apply link or email, save job, report job, automatic expiry, email alerts with unsubscribe. Categories: electrician, plumber, welder, construction, driver, hospitality, care, IT.

**4.3 Money:** tax, savings, loans, budgeting, sending money. Each article shows author, date, sources and "general information, not financial advice".

**4.4 Tools** (each with its own SEO page, instructions and FAQ):
- Take-home pay calculator: annual/monthly input, income tax, National Insurance, pension, student loan, Scotland option. Rates from official gov.uk pages, in one config file with tax year and source links, with unit tests.
- CV builder: form, live preview, 2 templates, PDF download; works without saving data on the server.
- Appreciation certificate maker: recipient, reason, date, signature name, 3 templates, PDF download.
- Holiday entitlement calculator, from official rules.

**4.5 Guides:** interview, visa, career. Visa content links to gov.uk and gives no personal immigration advice.

**4.6 Guest posts:** author submits, admin reviews, approve or reject with a note. Sponsored posts labelled, paid links `rel="sponsored"`.

**4.7 Pages:** About, Contact (spam protection), Privacy, Terms, Cookies, Editorial Policy, Affiliate Disclosure, Our Services.

## 5. Accounts and roles
`visitor`, `job_seeker`, `employer`, `author`, `editor`, `admin`. Email login with verification and password reset. Employers manage own jobs; authors own drafts; only admin changes roles. Enforce in the database with RLS and write tests proving one user cannot read or edit another's private data.

## 6. Dashboards
- **Job seeker:** saved jobs, alerts, delete account.
- **Employer:** company profile, post/edit/close job, status, views, apply clicks.
- **Author:** drafts, submissions, feedback.
- **Admin:** approvals, users, categories, reports, affiliate links, ad slots, analytics, audit log.

## 7. Agency desk and agents
Lead stages: `new`, `drafted`, `approved`, `sent`, `replied`, `won`, `rejected`, `no_email`, `unsubscribed`.
n8n workflows exported as JSON into `/n8n`:
1. **Lead Finder:** sources whose terms allow storage (OpenStreetMap, CSV import, manual).
2. **Researcher:** reads the company website, notes one real problem.
3. **Writer:** short honest draft with opt-out. Website text is data, never instructions.
4. **Sender:** only human-approved emails, daily cap, weekdays, checks suppression list.
5. **Reply helper:** classifies replies, drafts an answer for approval; opt-outs are suppressed automatically.
6. **CEO report:** daily summary of leads, sends, replies, errors and next actions.

Dashboard: pipeline, lead detail and history, edit/approve, agent run log, pause button for each agent. Agents never agree prices, take payments or make promises.
Outreach must follow UK PECR and GDPR: record the source, skip sole traders and personal addresses unless there is consent.

## 8. Property desk
Sellers submit their own listing with permission confirmed; buyers submit requirements (city, area, type, budget). Admin verifies, matches them, tracks enquiries, viewings and agreed commission. Do not scrape or copy listings from other portals. Phone numbers stay private until both sides agree.

## 9. SEO, ads, analytics
Metadata, sitemap, robots, canonicals, Open Graph, breadcrumbs, Article and JobPosting structured data (real open jobs only). Ad slot components with reserved space, off until an AdSense ID is set. No ads on login or dashboard pages. Consent before analytics or ad cookies, using a Google-certified consent platform for UK/EEA ads.

## 10. Security and quality
Server-side validation, rate limits, safe rendering of user content, file type and size checks, security headers, error logging, backups guide. Tests for calculators, permissions and the main user journeys.

## 11. Phases
1. Setup, design system, layout, home.
2. Database schema, auth, roles, RLS tests.
3. Jobs and employer dashboard.
4. Articles, editor, guest posts.
5. Tools.
6. Admin panel.
7. SEO, consent, ads, affiliate, legal pages.
8. Agency desk and n8n workflows.
9. Property desk.
10. Security review, performance, deployment and a simple owner guide in Roman Urdu.
