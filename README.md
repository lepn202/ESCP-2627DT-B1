# Fixa: building operations MVP

AI-first building operations for rental housing. Group deliverable for *Digital Product Design* (ESCP): a working web prototype built with agentic coding from four briefing documents.

**Live demo:** https://fixa-psi.vercel.app/ (sign in with the demo accounts below, or run it locally).

## Deliverables

| Artefact | File | Contents |
|---|---|---|
| Key insights from user research | [`evidence.md`](evidence.md) | 12 issues from tenant and landlord research, with key insights (KI-1 to KI-12) and sources |
| Product requirements document (PRD) | [`product.md`](product.md) | Part 1 **Strategy**, Part 2 **Scope**, Part 3 **Structure**, Part 4 **Skeleton** |
| Design system, including Storybook | [`design.md`](design.md) + `stories/` | Brand, principles, tokens, component rules; Storybook with the real components (`npm run storybook`) |
| Technology stack | [`architecture.md`](architecture.md) | Stack, system architecture, components, data model, build plan |
| Prototype | this repository | Next.js 16 (App Router) + local Supabase. One codebase, two faces: the tenant app (`/app`, mobile-first) and the landlord dashboard (`/dashboard`) |

**Built with agentic coding.** The briefing documents and the prototype were written with a coding agent (Claude Code), following the build plan in `architecture.md` §12. The commit history and pull requests show each step.

**No APIs, no real data.** The demo calls no external APIs. Every landlord, tenant, building, technician and ticket is invented seed data (`supabase/seed.sql`), and sensors are simulated from a demo panel. Supabase runs **locally in Docker** as the app's database. The AI and email providers are [planned features](#planned-features-not-in-the-demo), not part of the demo.

## Run it locally

Needs Node 22+ and Docker.

```bash
npm install
npx supabase start          # local Postgres, Auth, Storage, Realtime in Docker
npx supabase db reset       # applies supabase/migrations and supabase/seed.sql
cp .env.example .env.local  # local Supabase keys are pre-filled
npm run dev
```

Open http://localhost:3000. Every demo account uses the password `demo-password`:

| Who | Email | Where |
|---|---|---|
| Landlord (Markus) | `markus@demo.test` | 3 buildings, history tickets |
| Tenant (Mara) | `mara@demo.test` | Alexanderplatz 1, flat 4B, starts with no tickets |
| Other tenants | `jonas@`, `lea@`, `emre@` (4A, 4C, 4D), `sofia@` (2B), `paul@` (1B), `nina@` (Kastanienallee 12, 2A) | `@demo.test` |

Tenant invite links: `/join/ALEX0001` (Alexanderplatz 1), `/join/KAST0012`, `/join/BOXH0040`.

No API keys are needed. `.env.example` only holds the public local-Supabase defaults.

## Storybook (design system)

```bash
npm run storybook          # http://localhost:6006
```

Storybook shows the design system's foundations (colour, type, radius, elevation), the logo, and the real UI components with mock data: buttons, form fields, urgency badge, stage chip, due-time tag, progress tracker, tenant ticket card, message thread, KPI tiles and the tenant bottom navigation. It doesn't need Supabase to be running. `npm run build-storybook` writes a static build to `storybook-static/`. Details: [`design.md`](design.md#storybook).

## Planned features (not in the demo)

These are part of the product design but are **not included in the demo**. The demo needs no keys for them and doesn't call them.

| Planned feature | Provider | What the demo does instead |
|---|---|---|
| AI classifier: fixed-choice fields (issue type, urgency, next step, trade) with confidence | **TypeSafe Jev** (`TYPESAFE_API_KEY`) | Safety floor + keyword rules (`lib/ai/safety.ts`, `lib/ai/rules.ts`). Tickets show `by rules` |
| AI text: ticket summaries, quick-fix text, fallback classification when Jev is unsure | **Claude API** by Anthropic (`ANTHROPIC_API_KEY`) | Summary taken from the tenant's own words; built-in quick-fix guides per issue type |
| "Ask Fixa" chatbot with tools | **Claude API** | Rule-based chatbot (quick fixes, "why is my room cold?", status answers) |
| Sending email to technicians and tenants | **Resend** (`RESEND_API_KEY`) | Emails are logged and shown in the demo panel's **Outbox** |
| Push notifications to the phone | Web Push | In-app notices |
| Real sensor hardware | IoT sensors / building data | Simulated sensor events from `/demo` |

The integration code for Jev and Claude is sketched in `lib/ai/jev.ts` and `lib/ai/claude.ts` (design in `architecture.md` §5.4 and §5.6). It stays inactive unless those keys are set, and the demo never sets them.

## What's built (architecture §12, steps 1–7)

1. **Setup:** schema + RLS (`supabase/migrations`), seed data, landlord sign-up, buildings and units, invite link and code, tenant sign-up tied to a flat.
2. **Tenant app:** bottom nav (Home · Add · History · Profile · Messages); Add ticket with photo (resized to ≤ 1568 px), video (≤ 30 s, 4 frames extracted in the browser), voice memo (Web Speech API, `en-GB`, transcript only) and text; "Received, we're on it"; Home with pinned broadcast, building-wide status bars, my tickets with the 4-stage tracker; History; Profile; ticket threads.
3. **Classifier:** safety floor (gas/smoke/sparks/leak sensor → emergency, plus "leave the flat, call 112") → keyword rules (Jev → Claude → "needs triage" is planned); next-step handling (quick fix with "Fixed it" / "Didn't work", dismiss, schedule technician, inform landlord); due times from urgency; live updates over Supabase Realtime.
4. **Dashboard:** Portfolio with a configurable problem bar and "above average" building flag; building view with KPI bar, pipeline, problem list ranked by urgency then due time, tenants, master message bar; ticket detail with media, transcript, editable classification, reporter, timeline and message thread; Dismiss → Archive (filter by building and issue type); Settings (mode, due times, problem bar).

5. **Sensors and grouping:** demo panel (`/demo`) with the five presets; "Your building noticed something" card on Home with **Yes / No / Add photo**; leaks create an emergency ticket at once and keep the prompt pinned; reports the classifier links to an open ticket join it; 3+ flats with a heating event within an hour (one confirmed) become one building-wide ticket, whose status bar shows on every tenant's Home; the flat below a water ticket is warned.
6. **Scheduling:** tenant availability picker (2-hour windows, next 7 days, dashed before the due time); earliest overlap with the landlord's own technicians first, then the shared pool; automatic mode books, manual mode proposes and the landlord confirms; emergency **Book now** on the ticket detail; Technicians page (`/dashboard/technicians`); technician link page (`/t/[token]`, no login) with jobs, availability and Confirmed / Running late / On site / Done; booking emails and roommate notices.
7. **Visits and chatbot:** reminders the evening before and an hour before, with "I'll be home" / "Someone else will let them in" / "Reschedule"; visit outcomes (completed, needs follow-up, no access) with re-booking; **Ask Fixa** chatbot in Messages (quick fixes from the building's guides, "why is my room cold?", status answers, "it worked" / "didn't work" closes or escalates a quick fix).

**Not yet:** Web Push to the phone (notifications are in-app and email only), real sensor hardware.

## Demo walk-through (product.md §17)

Sign in as `markus@demo.test` in one window and `mara@demo.test` in another (a phone-sized window works best).

1. Mara: **Add** → a photo or "The pipe under my kitchen sink is dripping" → pick a few times → a plumber is booked.
2. Markus: **Demo panel** → Alexanderplatz 1, flat 4B, *Cold room* → Mara taps **Yes** and picks times.
3. Demo panel → flat 4A, *Boiler failure* → the dashboard shows one building-wide heating ticket; every tenant on floor 4 sees the status bar.
4. Demo panel → flat 2B, *Leak* → emergency alert on the dashboard, 1B is warned → open the ticket → **Book now**.
5. Open the technician's link (Technicians page, or the outbox on the demo panel) → **On site** → **Done**.
6. Demo panel → **Send reminders** → Mara answers on her ticket. **Ask Fixa** answers status questions.

### Notifications and email

In-app notices appear on Home (tenants) and as alerts above the dashboard (landlords). Emails are not sent in the demo: every email is logged in `notifications` and listed in the demo panel's **Outbox**, where you can open the technician links. `APP_URL` is used for links in emails. Sending through an email provider is a planned feature.

### Optional: hosted Supabase + Vercel

Not needed for the demo, which runs locally.


1. Apply the migrations to the hosted project: `npx supabase link --project-ref YOUR_REF`, then `npx supabase db push`. To load the test accounts too, see **Test accounts** below.
2. In Vercel, set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` (Supabase → Project Settings → API). Set `DEMO_PANEL=true` while you're testing.
3. In Supabase → **Authentication → URL Configuration**, set **Site URL** to your Vercel URL (e.g. `https://your-app.vercel.app`) and add `https://your-app.vercel.app/**` to **Redirect URLs**. Only needed if you turn email confirmation back on.

**No email confirmation (default).** Sign-up creates the account already confirmed (server-side, with the service-role key) and signs the person straight in, whatever the Supabase project's "Confirm email" setting. Supabase's built-in email sender allows only a few emails an hour, which is why sign-up seemed broken. Accounts that signed up earlier and never got their email are confirmed the next time they sign in with the right password. To bring the confirmation email back, set `REQUIRE_EMAIL_CONFIRMATION=true` (and set up email on the Supabase project first: Authentication → Emails → SMTP). Then the email link lands on `/auth/confirm` and signs them in, and the landlord or tenant record is created by a database trigger at sign-up.

### Test accounts

`supabase/seed.sql` creates the demo landlord and tenants above (password `demo-password`), three buildings, history tickets and technicians. Locally, `npx supabase db reset` loads it. On the hosted project, load it **once** after the migrations:

```bash
npx supabase db push --include-seed
```

Run it on a project that doesn't have the demo data yet (it uses fixed ids, so a second run stops at the first duplicate). The technicians' free slots cover the 14 days after you run it.

With `DEMO_PANEL=true` (always on in development), the sign-in page lists the test accounts with one-tap sign-in, and the landlord sidebar shows the **Demo panel**. Turn it off (and remove the demo accounts) before real users sign up: everyone can see the shared password.

### Appointment reminders

`/api/cron/reminders` sends due reminders. It needs `Authorization: Bearer $CRON_SECRET`. On Supabase, schedule it every 15 minutes with pg_cron and pg_net (SQL editor, once per project):

```sql
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('fixa-reminders', '*/15 * * * *', $$
  select net.http_post(
    url := 'https://YOUR-APP.vercel.app/api/cron/reminders',
    headers := '{"Authorization": "Bearer YOUR_CRON_SECRET"}'::jsonb
  );
$$);
```

Locally, use **Send reminders** on the demo panel instead.

## Layout

```
app/              routes: /login, /signup, /join/[code], /app/*, /dashboard/*, /demo, /t/[token], /api/cron/reminders
components/       UI primitives and ticket components (urgency badge, stage chip, due tag, tracker)
stories/          Storybook stories for the design system (config in .storybook/)
design/           brand files (logo SVGs) and the design canvas artboards
lib/ai/           safety rules and keyword classifier (demo); Jev and Claude sketches (planned); routing (classify.ts)
lib/actions/      server actions (auth, tenant, landlord, technician)
lib/tickets.ts    ticket creation and the classify → next-step pipeline
lib/sensors.ts    simulated sensor presets, tenant confirmation
lib/grouping.ts   related reports, building-wide merge, flat-below warning
lib/scheduling.ts matching (custom technicians, then pool), booking, rescheduling
lib/reminders.ts  appointment reminders (called by /api/cron/reminders)
lib/notify.ts     in-app notices and email, all logged in `notifications` (sending is planned)
lib/ai/chatbot.ts the Messages chatbot (rule-based in the demo; Claude with tools planned)
proxy.ts          Supabase session refresh, protects /app and /dashboard
supabase/         migrations (schema, RLS, storage, realtime) and seed.sql
```
