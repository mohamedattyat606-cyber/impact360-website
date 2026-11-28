# IMPACT360 — TEAM IMPACT website

Arabic-first (RTL) bilingual public website (with members area and admin panel) for **TEAM IMPACT / IMPACT360** (impact360.org), built with Next.js 16, TypeScript and Tailwind CSS 4. Data lives in a SQLite database (built into Node 24, so nothing to install or compile).

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

On first start the app creates `data/impact.db`, fills it with starter content, and creates the first administrator account. The login details are written to **`data/INITIAL_ADMIN.txt`**. Sign in at `/login`, change the password under **Admin → Accounts**, then delete that file.

To choose the first admin yourself, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` before the first start.

## Using it from a phone on the same Wi-Fi

`npm run dev` listens on the whole local network, so a phone on the same Wi-Fi can open `http://<this-PC's-IP>:3000/admin` (find the IP with `ipconfig`).

## Brand assets and photos

| What | Where |
| --- | --- |
| Official logo | Upload it in **Admin → Site content → Official logo**, or save it as `public/brand/logo.png` (a transparent PNG is best). It is shown exactly as supplied and never redrawn. |
| Team photos (hero, "Moments" gallery, About) | **Admin → Photo gallery**: pick several photos at once (works from a phone; they are resized in the browser before upload). Files dropped into `public/images/real/` are also used. |
| Project / member / department photos | Upload them on each item in the admin panel. |
| Stock placeholders | `public/images/*.jpg` (Unsplash) stand in until real photos are added. |

Publish photos of children only with guardian consent (see the Child Protection and Privacy & Photography policies).

## Placeholder content

Names, contact details, dates and samples are clearly marked placeholders (`[...]`, **Sample** / **نموذج** badges). The admin overview counts what still needs replacing. The bylaws are a proposed draft for management to review.

## Access levels

| Who | Can see |
| --- | --- |
| Visitors | Public pages, public announcements and documents, names, photos and positions |
| Members (signed in) | Also the bylaws, meetings, decisions and summaries, members-only documents, and members' email/phone |
| Administrators | Also the admin panel (`/admin`): content, members, departments, projects, announcements, meetings, documents, bylaws, messages, accounts |

Uploaded documents are stored in `data/uploads/` (outside the public folder) and served through `/files/:id`, which checks visibility.

## Deploy

Railway via GitHub, with a Dockerfile, `railway.json`, `PORT` support and a persistent `/data` volume. The full step-by-step guide is in **[DEPLOY.md](DEPLOY.md)** (Arabic).

Any other Node 24+ host with a persistent disk works too:

```bash
npm ci && npm run build
DATA_DIR=/var/lib/impact ADMIN_EMAIL=you@org ADMIN_PASSWORD='a-long-password' PORT=3000 npm start
```

Back up the data folder, which holds the database and all uploads.

## Project map

- `src/app/(site)/` — public pages (home, about, structure, departments, team, projects, meetings, documents, bylaws, login)
- `src/app/admin/` — admin panel and its server actions (`actions.ts`)
- `src/lib/` — database (`db.ts`, `seed.ts`), auth/sessions, i18n dictionary (`dict.ts`), uploads
- `src/components/` — shared UI, navigation, logo slot
- Design tokens (palette from the logo: navy `#0B2D4F`, blue `#00A3E0`, lime `#7ED321`, orange `#FF7A00`) are in `src/app/globals.css`
