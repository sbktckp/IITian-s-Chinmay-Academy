<h1 align="center">IITIAN'S CHINMAY ACADEMY</h1>
<p align="center"><b>The website, video-course store and student area for a JEE, NEET and foundation coaching institute in Vadodara.</b><br>A full rebuild of the academy's old site that kept every URL and search ranking, then added paid online courses and one-on-one coaching bookings.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Supabase-Postgres%20%2B%20RLS-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Razorpay-payments-0C2451?style=for-the-badge&logo=razorpay&logoColor=white" alt="Razorpay" />
</p>

<p align="center">
  <a href="https://www.iitianschinmayacademy.in"><b>iitianschinmayacademy.in</b></a> &nbsp;·&nbsp;
  <a href="#read-the-code-in-this-order">read the code</a> &nbsp;·&nbsp;
  <a href="#run-locally">try it without any keys</a>
</p>

---

## WHAT THIS IS

A coaching institute's website has two jobs: get parents and students to enquire, and, increasingly, sell learning online. This rebuild does both. The marketing pages, blog and programme pages are pre-rendered for speed and search. Behind them sits a small learning platform: students sign in, buy a recorded course with Razorpay, and watch paid video lessons that only enrolled students can open.

The old site's URLs were kept exactly, so years of search rankings carried over on launch day. Pages that were removed redirect to their closest replacement.

## WHAT I BUILT

| | |
|---|---|
| **A course store with Razorpay** | The server reads the price from the database (never from the browser), creates the order, verifies the payment signature and the captured amount, then grants access. A signed webhook covers students who close the tab mid-payment. |
| **Paid video lessons** | Videos stream through Bunny Stream or VdoCipher, and the server checks enrolment before it hands out a lesson's player. |
| **Row-level security, tested** | Every table has RLS, and `npm run test:db` checks the access rules without needing a live Supabase project. |
| **Demo mode** | With no keys set, `npm run dev` runs the whole site, login and checkout included, against a local JSON file. Anyone can clone it and click through. |
| **One-on-one coaching bookings** | A booking form that sends each request to the academy as a lead. |
| **SEO, AEO and GEO** | Pre-rendered pages, breadcrumbs, Course and WebSite schema, a sitemap, `llms.txt` and rules for AI crawlers, so the academy is findable on Google and in AI answers. |
| **Motion that respects people** | Reveals, masked headlines and hand-drawn strokes, all switched off for visitors who ask for reduced motion. Motion never hijacks scrolling. |

## READ THE CODE IN THIS ORDER

1. **[`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql)**: the schema and every RLS policy. Courses, lessons, orders, enrolments and leads.
2. **[`supabase/tests/rules.test.mjs`](supabase/tests/rules.test.mjs)**: how the access rules are tested without a real database.
3. **[`src/app/api/checkout/route.ts`](src/app/api/checkout/route.ts)** then **[`verify/route.ts`](src/app/api/checkout/verify/route.ts)**: price from the database, order creation, signature and amount checks.
4. **[`src/app/api/webhooks/razorpay/route.ts`](src/app/api/webhooks/razorpay/route.ts)**: the safety net for closed tabs.
5. **[`src/app/learn/[course]/[lesson]/page.tsx`](src/app/learn/%5Bcourse%5D/%5Blesson%5D/page.tsx)** with **[`src/lib/video.ts`](src/lib/video.ts)**: the enrolment check in front of every paid lesson.
6. **[`src/lib/local-store.ts`](src/lib/local-store.ts)**: how demo mode swaps the database for a JSON file, and why it can never switch on in production.
7. **[`legacy-redirects.ts`](legacy-redirects.ts)**: keeping old URLs alive.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

With no `.env.local`, the dev server runs in **demo mode**:

- Student login needs only an email.
- "Buy course" unlocks the course immediately. No money moves.
- Enquiries, orders and enrolments are saved to `.data/db.json`.
- Courses and prices are **samples** (`src/content/store-courses.ts`).

Demo mode requires both the development server and no Supabase keys, so it cannot
switch on in a deployed build.

Other commands: `npm run typecheck`, `npm run build`, `npm start`,
`npm run test:db` (checks the database access rules without a Supabase project)
and `npm run photos`.

## Design system

- Colours, type and shared classes: `src/app/globals.css`. Fonts: Schibsted Grotesk
  (headings), Instrument Sans (text), Caveat (handwritten notes).
- Motion building blocks: `src/components/motion/` (reveals, headline masks,
  photo uncovering, hand-drawn strokes, counters). All respect the visitor's
  "reduce motion" setting. UX rule: motion never takes over scrolling or the cursor.
- Photographs: only real ones, listed with descriptions in `src/content/photos.ts`.
  Originals are in
  `assets/originals/`; re-process with `npm run photos`. See `docs/PHOTO-SHOT-LIST.md`.
- Blog covers are typographic (`src/components/blog/cover.tsx`).
- "Anatomy of our mark" (`src/components/mark/`): the logo cut into its real pieces
  with measured coordinates (`npm run logo` regenerates them from
  `assets/originals/logo.png`). Its wording is in `src/content/mark.ts`.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about-us` | About, free demo form |
| `/one-on-one-coaching` | One-on-one coaching, booking form |
| `/jee-coaching-in-vadodara`, `/neet-coaching-in-vadodara`, `/foundation-classes-in-vadodara` | Programme pages |
| `/gallery`, `/blog`, `/blog/[slug]`, `/videos`, `/contact` | Content pages |
| `/courses`, `/courses/[slug]` | Video course store |
| `/login`, `/dashboard`, `/learn/[course]/[lesson]` | Student area |
| `/terms`, `/privacy`, `/refund-policy` | Draft policies |

Main URLs match the old site, to keep search rankings. Removed city pages redirect
(`legacy-redirects.ts`).

## Folders

| Folder | Contents |
| --- | --- |
| `public/media/` | Files the site serves: `photos`, `people`, `results`, `brand` |
| `assets/originals/` | Source photographs, not served |
| `supabase/` | Migration, sample data, rule tests |
| `_archive/` | Retired pages and files, kept locally and ignored by git. Delete when no longer wanted |

## Performance notes

- Marketing pages and blog posts are generated ahead of time.
- The public course list is cached for 5 minutes. Checkout and course access are
  always read live, so a price change or new purchase applies immediately; hiding a
  course takes up to 5 minutes to show.
- For the fastest sign-in checks, use asymmetric JWT signing keys in Supabase.
- Animation features load after the page, and effects switch off for visitors who ask
  for reduced motion.

## Connect Supabase

1. Create a project (Mumbai region, `ap-south-1`, is closest to Vadodara).
2. Run `supabase/migrations/0001_init.sql`, then optionally `supabase/seed.sql` (sample courses).
3. Copy `.env.example` to `.env.local` and fill in the three Supabase values.
4. Authentication → URL configuration: set the site URL and add `/auth/callback` as a redirect URL.
5. Configure custom SMTP before launch; the built-in email sender is rate limited.

Enquiries appear in the `leads` table.

## Connect Razorpay

1. Add test keys (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`) to `.env.local`.
2. In the dashboard add a webhook to `https://<domain>/api/webhooks/razorpay` for
   `payment.captured`, and set the same secret as `RAZORPAY_WEBHOOK_SECRET`.
3. Keep automatic capture enabled.
4. Webhooks cannot reach localhost; test them on a Vercel preview or through a tunnel.

How a purchase works: the server reads the price from the database, creates a
Razorpay order, verifies the returned signature, confirms the payment is captured
for the right amount, then grants access. The webhook covers closed browser tabs.

## Add a paid video lesson

1. Upload the video to the video host (see `docs/VIDEO-HOSTING.md`).
2. Add a row to `courses` and `lessons`.
3. Add a row to `lesson_videos`: `provider` (`bunny`, `vdocipher`, `supabase`) and `asset_id`.

## Before going live

- [ ] Resolve the content questions in `docs/SITE-AUDIT.md`
- [ ] Real courses, prices and videos (delete the samples)
- [ ] Approved terms, privacy and refund policies
- [ ] Shared rate limiting (for example a Vercel Firewall rule) on `/api/leads` and `/api/checkout`
- [ ] Analytics ids set in Vercel (see `.env.example`)
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production domain
- [ ] A test purchase and refund with live keys
- [ ] An admin screen for courses and leads (not built yet; use the Supabase dashboard)

---

<p align="center">Built by <a href="https://smit.website"><b>Smit Bharat Patil</b></a> for IITian's Chinmay Academy.<br><sub>The academy's name, logo, photographs and course content belong to the academy. The code is shared so others can learn from it.</sub></p>
