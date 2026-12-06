# RecruitAI — Build Status

## Implementat
- Candidate portal mobile-first.
- Privacy notice + recruitment policy acknowledgement.
- Optional future-opportunity consent separate from necessary recruitment processing.
- Candidate profile and CV builder: education, work history, origin city and county (optional, excluded from scoring).
- Administrative screening with human-review fallback.
- Job-specific assessments: 20 questions per role, 60 total, 4 options each, shuffled questions and shuffled options.
- Photorealistic generated assessment images integrated for selected scenarios.
- Formal contextual RecruitAI chat with local fallback and server-side OpenAI Responses API adapter.
- Recruiter login adapter via Supabase Auth.
- Recruiter dashboard with KPIs, filters, candidate details, CV, assessment profile, notes and status management.
- Job Builder + public job links (`/?job=<slug>`).
- Multi-company Postgres schema and recruiter membership model.
- Supabase cloud persistence API adapters.
- Google Calendar free/busy + booking adapter using a shared-calendar service account.
- Resend transactional email adapter for application/interview confirmations.
- GDPR rights request endpoint (access/correction/deletion) with identity-verification state.
- Daily maintenance cron: retention cleanup + interview reminders.
- Security headers/CSP, server-only secrets, basic rate limiting and validated status transitions.
- Vercel Hobby-compatible API layout: 11 serverless functions, with public endpoint compatibility preserved through rewrites.
- Audit trail in demo mode; schema available for cloud audit logs.
- Demo mode that remains functional without external services and never claims an external action succeeded when it did not.

## Checkpoint cloud verificat — 2026-09-03
- Vercel production deployment is READY at `https://recruitai-product-mvp.vercel.app` (deployment `dpl_6mKzCvjVVJTwkvV3JWD4p5Z3orbs`).
- Supabase project `iscyiowxljqpzthipolc` is ACTIVE_HEALTHY.
- `supabase/schema.sql` and `supabase/seed.sql` were applied successfully.
- Eight RecruitAI tables exist, all with RLS enabled; the seed contains one demo company and three active jobs.
- The primary HR Auth user is confirmed and mapped to `demo-company` with role `owner`.
- Supabase's existing `rls_auto_enable()` event trigger remains active, while direct execution by `anon` and `authenticated` has been revoked.
- Production still reports `database:false` and `auth:false` until the four Supabase environment variables are added in Vercel and a new deployment is created.

## Necesită configurare externă înainte de producție
These are credentials/accounts, not missing application code:
1. Completed: Supabase project + `supabase/schema.sql` + `supabase/seed.sql`.
2. Completed: primary recruiter Auth user + `recruiter_users` owner mapping.
3. Next: set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY` and `DEFAULT_COMPANY_SLUG` for Production in Vercel, then redeploy and verify end to end.
4. OpenAI API key for real LLM answers.
5. Resend account + verified sender/domain for real emails.
6. Google Calendar shared with the configured service-account email.
7. Replace demo privacy/legal text with the hiring company's final approved legal notice.
8. Production domain/branding and acceptance/UAT by the first client.

## Test status
`npm test` passes:
- JS syntax checks for client + server modules.
- 3 assessment banks × 20 questions.
- Every assessment question has 4 answer options.
- Static asset references checked.
- Server secrets not referenced by client code.
- Email endpoint does not accept an arbitrary browser-supplied recipient.
- Serverless function count is enforced at 12 or fewer for Vercel Hobby compatibility.

No software can be guaranteed to have zero defects. Before real candidate data is processed, run client UAT on iPhone/iPad/Android/Desktop and a legal/security review for the customer's jurisdiction and policies.
