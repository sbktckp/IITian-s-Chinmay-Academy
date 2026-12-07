# IITian's Chinmay Academy: website rebuild

Website and video-course store for IITian's Chinmay Academy, a JEE, NEET and
foundation coaching institute in Vadodara. It replaces the academy's old site
while keeping its URLs and search rankings, and adds paid online courses.

**Live:** [iitianschinmayacademy.in](https://www.iitianschinmayacademy.in)

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Supabase · Razorpay · Vercel

## Highlights

- **Course store with Razorpay.** The server reads the price from the database,
  creates the order, verifies the payment signature and the captured amount, then
  grants access. A signed webhook covers students who close the tab mid-payment.
- **Paid video lessons.** Videos stream through Bunny Stream or VdoCipher, and
  the server checks enrolment before it hands out a lesson's player.
- **Row-level security on every table**, with a test suite (`npm run test:db`)
  that checks the access rules without a live Supabase project.
- **Demo mode.** With no keys set, `npm run dev` runs the whole site, including
  login and checkout, against a local JSON file, so anyone can try it.
- **SEO, AEO and GEO:** pre-rendered pages, breadcrumbs, Course and WebSite
  schema, a sitemap, `llms.txt` and AI-crawler rules.
- **Motion that respects the visitor:** every animation honours "reduce motion"
  and never hijacks scrolling.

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

## Credits

Built by [Smit Patil](https://smit.website) for IITian's Chinmay Academy. The
academy's name, logo, photographs and course content belong to the academy; the
code is shared to show the work.
