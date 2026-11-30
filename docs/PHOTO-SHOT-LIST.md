# Photographs needed from the academy

The website now uses only the academy's real photographs. Several are too small for
large, premium layouts, and some subjects have no photograph at all.

## Technical requirements

- Original camera or phone files, **not** WhatsApp-forwarded copies (WhatsApp
  shrinks them). Share through Google Drive or email as files.
- At least **2400 px** on the long side. Landscape unless noted.
- Daylight or a well-lit room, lens wiped, no filters, no text added.
- Written consent from each person shown, and from a parent for anyone under 18.

## Priority 1: replaces weak images

| # | Shot | Used for | Today |
| --- | --- | --- | --- |
| 1 | A mentor solving a doubt with two or three students, eye level, faces visible | Home opening photo | 1200 px wide |
| 2 | Founder portrait, vertical, plus one of him teaching | Home, About | **150 px** |
| 3 | Each teacher: vertical portrait, same wall and light for all | Faculty section | 260 px for two teachers |
| 4 | Classroom from the back with the teacher at the board | Courses, NEET page | 768 px |
| 5 | One-to-one session at a desk | Courses, JEE page | 768 px, with a screen watermark cropped out |
| 6 | Full batch group photo outside or in class | About, Contact | 680 px |

## Priority 2: missing subjects

| # | Shot | Used for |
| --- | --- | --- |
| 7 | Academy entrance and signboard on Vasna Road | Contact |
| 8 | Reception and classrooms, empty and tidy | About, Gallery |
| 9 | Physics or chemistry demonstration | NEET and foundation pages |
| 10 | Students taking a test | Programme pages |
| 11 | Biology teaching moment | NEET page |
| 12 | Online class being taught, camera behind the teacher | Online tutorials |
| 13 | Student result holders as plain portraits (no poster design) | Results |
| 14 | One photograph for each blog topic | Blog covers (typographic today) |

## Video

A silent 10 to 20 second landscape clip of a real class (1080p or better) would make
a strong moving opening for the home page.

## Adding new photos

Put the file in `assets/originals/`, point the matching entry in
`scripts/process-photos.mjs` to it, run `npm run photos`, and update the width,
height and description in `src/content/photos.ts`. Teacher portraits go in
`public/media/people/`.
