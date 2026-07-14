# Idaho Health Answers

A nonprofit **community health Q&A platform** for Idaho — residents ask health
questions anonymously, local clinicians answer in plain language, and every
answer is **auto-syndicated to partner newspapers** and published free across
the state. Anchored by **Heritage Health** and Idaho's community health clinics.

The platform is **sponsor-agnostic**: it ships with no sponsor and a tasteful
"become a sponsor" affordance, and any future presenting sponsor drops in
entirely through env vars — see [Presenting sponsor](#presenting-sponsor).

This is the production implementation of the approved design (the original
Claude Design handoff is preserved in [`docs/DESIGN_HANDOFF.md`](docs/DESIGN_HANDOFF.md);
the source prototype lives in [`project/`](project/)).

---

## What it does

**Public site**
- **Home** — ask-bar hero, trending answers, community-led mission, how-it-works, newspaper + clinic showcases, resources & tools, emergency guidance.
- **Browse Answers** — searchable, topic-filterable answer library → full article pages (short answer, next steps, urgent-care box, resources box, related answers).
- **Clinic Network**, **Resources & Tools**, **Partner With Us**, **About**.

**Real intake** (persisted to the database, with optional email notifications)
- **Ask a Question** — anonymous submission with urgency triage + consent.
- **Newspaper**, **Clinic/Doctor**, and **Sponsor** partnership request forms.

**Staff workspace** (`/admin`, token-gated)
- Question inbox + workflow statuses, stat dashboard.
- **Draft & publish** an answer → creates the public article **and auto-syndicates it**.

**Newspaper auto-syndication** — the distribution network
- On publish, the finished column is **automatically sent to every active newspaper partner** via **email** (the full package + plain-text attachment) and optional **webhook** (JSON POST), and is always available on each paper's **pull feed**.
- **RSS 2.0** (`/feed.xml`) and **JSON Feed** (`/api/feed`) master feeds, plus **per-partner** feeds (`/feed/{token}`, `/api/newspapers/{token}`).
- **Newsroom portal** (`/newsroom/{token}`) — papers preview and download each column as **web HTML**, **Word (.doc)**, **plain text**, or a **print view**.
- Every send is recorded as an auditable **Delivery** in the admin syndication view.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 15** (App Router) + React 19 + TypeScript |
| Styling | **Tailwind v4** design tokens + faithful inline styles; Bricolage Grotesque + Public Sans via `next/font` |
| Database | **Prisma** ORM on **PostgreSQL** (Neon / Vercel Postgres / Supabase; Docker locally) |
| Validation | **zod** |
| Email | **nodemailer** (optional SMTP) |

---

## Getting started

```bash
npm install             # installs deps + generates the Prisma client
cp .env.example .env    # then edit values (a working .env is included for local dev)
docker compose up -d    # local PostgreSQL 16 (or point DATABASE_URL at a free Neon branch)
npm run db:push         # create the schema
npm run db:seed         # load seed content
npm run dev             # http://localhost:3000
```

Staff workspace: visit **`/admin`** and sign in with `ADMIN_TOKEN`
(default `idaho-staff-2026` — change it in `.env`).

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run db:push` | Sync schema to the DB |
| `npm run db:seed` | Load seed content |
| `npm run db:reset` | Drop + recreate + reseed |

---

## Configuration (`.env`)

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres **pooled** connection string (runtime) |
| `DIRECT_URL` | Postgres **direct** connection (Prisma `db push`/migrations; same as `DATABASE_URL` for local Docker) |
| `NEXT_PUBLIC_SITE_URL` | Public base URL (used in feeds, packages, absolute links) |
| `ADMIN_TOKEN` | Shared staff sign-in token (replace with real auth for production) |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` / `SMTP_FROM` | Enable newspaper auto-send **email**. When unset, sends are recorded as `skipped` and the pull feeds still carry every column. |
| `INTAKE_NOTIFY_EMAIL` | Email address notified on new questions / partner requests |

**No SMTP? It still works.** Syndication degrades gracefully: without SMTP the
email channel is logged as `skipped`, while the RSS/JSON pull feeds and the
newsroom portal deliver every column. Add SMTP to turn on push email.

---

## Presenting sponsor

The site is sponsor-neutral by default. To add a presenting sponsor, set env
vars — **no code changes**:

```bash
NEXT_PUBLIC_SPONSOR_NAME="Acme Health"
NEXT_PUBLIC_SPONSOR_TAGLINE="A mission-driven Idaho health plan."
NEXT_PUBLIC_SPONSOR_PHONE="(800) 555-0100"
NEXT_PUBLIC_SPONSOR_URL="https://example.org"
NEXT_PUBLIC_SPONSOR_COLOR="#7A4FA3"   # optional accent
```

When set, the sponsor appears in the top bar, footer, resources hub (spotlight +
directory tags), article "resources & next steps" boxes, syndicated columns, and
answer bylines (`… & Acme Health`). When unset, those slots show neutral copy and
a "become a sponsor" call-to-action, and the `/partners/sponsor` inquiry form
feeds the same partner-request inbox. All sponsor wiring lives in
[`src/lib/sponsor.ts`](src/lib/sponsor.ts).

## How auto-syndication works

1. Staff publish an answer (admin UI **or** `POST /api/admin/publish`).
2. `publishArticle()` creates the `Article` and links its source `Question`.
3. `distributeArticle()` fans out to every **active** `NewspaperPartner`:
   - **webhook** POST (if `webhookUrl` set), **email** (if `deliveryEmail` set + SMTP configured), and always a **feed** entry — each recorded as a `Delivery`.
4. Papers receive columns via email/webhook or pull the feeds; humans use the newsroom portal. Re-publishing won't duplicate a `sent` delivery.

### Publish API (integration / automation)

```bash
curl -X POST http://localhost:3000/api/admin/publish \
  -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"title":"…","shortAnswer":"…","topic":"Nutrition","nextSteps":["…"],"expertName":"Dr. …","org":"Heritage Health"}'
```

---

## Data model (Prisma)

`Question` (intake) · `Article` (published answer / syndication unit) ·
`Expert` · `Clinic` · `Resource` · `NewspaperPartner` (feed token + delivery
config) · `PartnerRequest` (inbound) · `Delivery` (per-send audit record).

## Deploying to Vercel

1. **Push this repo to GitHub** and import it at [vercel.com/new](https://vercel.com/new)
   (framework auto-detects as Next.js; the build command already runs `prisma generate`).
2. **Add a Postgres database.** In the Vercel project → *Storage* → create a
   **Neon (Postgres)** database and connect it. This injects the connection
   strings; map them in *Settings → Environment Variables*:
   - `DATABASE_URL` = the **pooled** URL (`…-pooler.…` / `POSTGRES_PRISMA_URL`)
   - `DIRECT_URL` = the **direct** URL (`POSTGRES_URL_NON_POOLING`)
3. **Set the remaining env vars** (same tab): `NEXT_PUBLIC_SITE_URL` = your
   production domain, a strong `ADMIN_TOKEN`, and (optional) `SMTP_*`,
   `INTAKE_NOTIFY_EMAIL`, `NEXT_PUBLIC_SPONSOR_*`.
4. **Deploy**, then initialize the database once from your machine:
   ```bash
   DATABASE_URL="<direct-url>" DIRECT_URL="<direct-url>" npx prisma db push
   DATABASE_URL="<direct-url>" DIRECT_URL="<direct-url>" npm run db:seed   # optional demo content
   ```
5. Visit `/admin`, sign in with your `ADMIN_TOKEN`, and publish — syndication
   feeds go live at `/feed.xml` and each partner's `/feed/{token}`.

Builds never need a database connection (all DB-backed pages render
per-request), so preview deployments work out of the box.

**Before collecting real health questions**, complete a privacy/HIPAA review and
replace the shared-token gate with role-based auth (roles are already modeled in
the spec).

## Project layout

```
src/app/(site)/      Public pages (home, answers, network, resources, partners, ask, about)
src/app/admin/       Staff workspace (inbox, publish, newspaper syndication)
src/app/api/         Intake, admin, feeds, package downloads, publish
src/app/feed.xml/    Master RSS · src/app/feed/[token]/ per-partner RSS
src/app/newsroom/    Newspaper package portal + print view
src/lib/             db, queries, content, workflow, validation, mailer, syndication, feed, publish, auth
prisma/              schema.prisma + seed.ts
```
