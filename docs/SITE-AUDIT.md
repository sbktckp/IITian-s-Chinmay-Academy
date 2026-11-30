# Audit of the old website

Source: https://www.iitianschinmayacademy.in/ , reviewed 29 November 2026.

## Needs the academy's answer before launch

1. **City course finder: removed.** The old `/classes` and `/<city>/<stream>` pages
   claimed "285+ classroom campuses", listed 77 cities and showed fees that appear to
   come from a template or another institute. They are no longer part of the site, and
   their addresses redirect. If any of it was genuine, the old copy is in `_archive`.
2. **"Home tuition" wording** on the JEE, NEET and demo-form copy, while the rest of
   the site describes a coaching centre. Which is right?
3. **Dated content:** "Academic Year 2025–2026", "NEET Exam Pattern 2025–2026",
   "Target 2026". Check eligibility and exam pattern against the current official
   notice.
4. **Two map links and two phone numbers** are used. Confirm which are current.
5. **Student results and testimonials:** confirm permission to publish names and
   photos, particularly for students under 18.
6. **Photos:** see `PHOTO-SHOT-LIST.md`. The new design no longer shows the old
   site's banner, "Connect with Us" art, blog artwork, stock photos or clipart,
   which looked generated or stock. Those files are now in `_archive`.
7. **New wording to approve:** headings and handwritten notes added in the redesign,
   such as "where no doubt is too small", "Pick your goal. We build the road to it.",
   "Results with names and faces.", "Come with your doubts." and the photo captions.
   The founder's statement on the home page is a lightly edited extract.

8. **Meaning of the logo:** the "Anatomy of our mark" section (home and About) gives a
   reading of each part and each colour. It was written during the rebuild, not
   supplied by the academy or the logo's designer. Please confirm or rewrite it
   (`src/content/mark.ts`). The coordinates, leaf counts, circle and colour codes are
   measured from the logo file.

## Faults found, and what the rebuild does

| Fault on the old site | Rebuild |
| --- | --- |
| Sitemap lists `/iit-jee`, `/neet`, `/FoundationHero`, which do not exist | Redirected |
| Sitemap lists three blog posts that show "Blog not found" | Redirected to the blog |
| Video titles in the code do not match the videos | Titles taken from YouTube |
| The logo in search metadata is a broken link | Replaced |
| Several `#` links and controls do nothing | Removed with the city pages, or pointed to contact/WhatsApp |
| Pages are built in the browser only, so search engines get an empty page first | Server-rendered |
| Same page title on most pages | Unique title and description per page |
| Repeat-enquiry check stored only in the visitor's browser | Server validation, spam trap and rate limit |
| Large images and many YouTube players load at once | Optimised images; players load on click |

## Copy edits made

Obvious typos and stale wording were corrected (for example "Cororna" and "Maths ,").
British and American spellings are still mixed. Student testimonials are unedited.
Some programme-page text was lightly tightened, so please proofread those pages.
Blog articles keep their wording; headings and lists were restructured.
