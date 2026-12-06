# RecruitAI MVP

RecruitAI is a production-oriented recruitment SaaS MVP with a safe local demo mode and adapters for real cloud services.

## Product surfaces
- `/` — candidate application.
- `/?job=manipulant-marfa` — public job-specific application link.
- `/login.html` — recruiter login.
- `/recruiter.html` — recruiter dashboard.
- `/settings.html` — company/integration/privacy settings.
- `/date-personale.html` — public GDPR request form for candidates (access / correction / deletion).

## Stack
- Static HTML/CSS/JavaScript candidate + recruiter UI.
- 11 Vercel Functions under `/api`, with compatibility rewrites preserving the original endpoint URLs on the Hobby plan.
- Supabase/Postgres + Supabase Auth.
- OpenAI Responses API (`gpt-5.6-sol` by default).
- Resend transactional email.
- Google Calendar API via service account on a calendar shared with that service account.

## Local/demo behavior
Without cloud credentials, candidate and recruiter flows use browser localStorage. External operations are explicitly shown as unconfigured/demo. The app does not fake successful email/calendar/database operations.

## Production activation
1. Create a Supabase project.
2. Run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Create a recruiter in Supabase Auth, then add their auth UUID to `recruiter_users` as `owner`/`admin`.
4. Copy `.env.example` into Vercel environment variables and set real values.
5. For Calendar, share the target Google Calendar with `GOOGLE_CLIENT_EMAIL` and set `CALENDAR_TIME_ZONE=Europe/Bucharest` (or the customer's timezone).
6. Verify a sending domain in Resend and set `EMAIL_FROM`.
7. Set `OPENAI_API_KEY`.
8. Set `CRON_SECRET` for daily retention/reminder maintenance.
9. Deploy to Vercel.
10. Replace demo legal text with approved customer-specific privacy/recruitment policies before processing real candidates.

## Security / hiring decision design
- OpenAI/Resend/Supabase service credentials are server-side only.
- Public endpoints have basic rate limiting.
- Recruiter cloud reads/updates require Supabase Auth + `recruiter_users` membership.
- Candidate origin city/county is optional and excluded from assessment scoring.
- Assessments produce descriptive signals; final hiring decisions remain with authorized HR staff.
- Missing requirements route to `NEEDS_HUMAN_REVIEW` rather than an automatic final rejection.
- Email recipients are resolved server-side from the stored application; the browser cannot choose an arbitrary recipient.
- Application status is computed server-side from the job requirements stored in the database; the status sent by the browser is ignored.
- Interview booking (calendar and `/api/interviews`) is accepted only for `INTERVIEW_ELIGIBLE` applications, on offered and still-free slots.
- Candidate data inserted into emails is HTML-escaped; login, email, calendar and interview endpoints are rate limited.

## Validation
Run:
```bash
npm test
```

`npm test` runs syntax checks, `tests/smoke.mjs` and `tests/api.mjs` (server logic with mocked Supabase, Google and Resend).

See `STATUS.md` for full implementation status.
