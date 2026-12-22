# WorkWise UK — Build Progress

## Status Overview
- **Current Phase:** Phase 1 — Setup, design system, layout, home (Code authored; local verification pending due to terminal host error)

---

## Done
### Phase 1 (Code & Architecture)
- [x] Saved full specification to `SPEC.md` and initialized `PROGRESS.md`
- [x] Created `.env.example` covering Next.js, Supabase (public vs server-only keys), Claude API model/key, SMTP, AdSense, and dev-sample flags
- [x] Scaffolded Next.js 15 App Router + TypeScript + Tailwind CSS + Vitest + ESLint configuration
- [x] Implemented design system inspired by the user's uploaded UI reference:
  - **Charcoal** (`#1E1E1C`), **Sand** (`#D8CBB3`), **Electric Blue** (`#2F6BFF`)
  - Editorial serif display (`Instrument Serif`), UI sans (`Inter`), technical mono (`JetBrains Mono`)
  - Full Dark Mode (default, matching uploaded UI) and Light Mode toggle with WCAG contrast and visible keyboard focus rings
  - Security headers configured in `next.config.ts`
- [x] Built shared UI state components (`LoadingState`, `EmptyState`, `ErrorState`, `DevSampleBanner`, `Button`)
- [x] Built full public layout:
  - Electric Blue top announcement banner
  - Responsive header (`Jobs`, `Money`, `Tools`, `Guides`, quick search, theme toggle, `Login`, `Post a job`, mobile drawer)
  - Structured footer (legal pages, contact, Our Services, financial/immigration non-advice disclaimers)
  - Global `loading.tsx`, `error.tsx`, and `not-found.tsx`
- [x] Built Home page (`src/app/page.tsx`) with all Spec §4.1 sections:
  - Editorial hero with job search bar and right-side interactive preview card
  - Latest jobs preview (strictly development-only samples, clearly labeled) with 8 UK trade/tech category links
  - 4 UK Tool cards (Take-Home Pay, CV Builder, Appreciation Certificate Maker, Holiday Entitlement)
  - Latest Money & Career guides preview with required disclaimers
  - Employer call-to-action banner
  - Double opt-in newsletter signup form + `/api/newsletter` route with server-side validation and rate limiting
- [x] Added placeholder route stubs for all Header and Footer links so navigation never 404s
- [x] Added Vitest unit tests for validation helpers (`src/lib/__tests__/validation.test.ts`)

---

## Pending
- [ ] **Phase 1 Verification:** Run `npm install`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`, and inspect Desktop + Mobile views in browser (awaiting terminal fix or user local run)
- [ ] **Phase 2:** Database schema, Supabase Auth, roles, RLS policies & RLS isolation tests
- [ ] **Phase 3:** Jobs directory, filters, detail pages, save/report/alerts, and Employer dashboard
- [ ] **Phase 4:** Money & Career articles, rich editor, and Guest posts review workflow
- [ ] **Phase 5:** All 4 UK Tools (Take-Home Pay calculator with official gov.uk config & unit tests, CV Builder PDF, Certificate Maker PDF, Holiday Entitlement calculator)
- [ ] **Phase 6:** Admin panel (approvals, users, categories, reports, affiliates, ad slots, analytics, audit log)
- [ ] **Phase 7:** SEO metadata, sitemap, robots, JSON-LD, CMP consent, AdSense slots, affiliate tracking, legal pages
- [ ] **Phase 8:** Agency Desk (ZibaHub Studio) pipeline dashboard and exported `/n8n` workflow JSONs
- [ ] **Phase 9:** Property Desk (Pakistan, private-first seller/buyer matching with separate layout)
- [ ] **Phase 10:** Security review, performance audit, Vercel deployment checklist, and Roman Urdu owner guide

---

## Known Issues & Blockers
1. **Terminal Execution Blocked in Environment (`Shell Injection Detected`):**
   - Every shell command invoked by the agent returns `failed to build host shell injection: failed to format agentapi script: Shell Injection Detected`, both sandboxed and unsandboxed.
   - Likely caused by the literal backtick character (`` ` ``) in the Windows user profile path (`C:\Users\Click Trader`s`).
   - **Impact on Phase 1:** `npm install`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`, and live browser inspection (`localhost:3000` on desktop & mobile) could NOT be executed by the agent yet.
2. **Newsletter Storage:**
   - `/api/newsletter` validates input, enforces PECR/GDPR consent, rate-limits requests, and generates a confirmation token, but does not persist to Postgres or send SMTP email yet — database persistence and SMTP double opt-in delivery will be wired in Phase 2.
