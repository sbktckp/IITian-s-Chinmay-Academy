# Where to keep paid course videos

Checked on 29 November 2026. Confirm prices on the vendors' sites before buying.

## Recommendation

**Do not store video files in the database.** Supabase holds who bought what, and a
dedicated video service holds and streams the files. The database stores only an id.

Start with **Bunny Stream**. Move to a DRM service (Bunny's paid DRM or
**VdoCipher**) if the academy finds its lectures being copied.

| Option | Good at | Watch out for |
| --- | --- | --- |
| **Bunny Stream** | Low cost, adaptive streaming, expiring signed links | Basic protection does not stop screen recording; check the India delivery rate |
| **VdoCipher** | Widevine and FairPlay DRM, moving watermark with the student's identity, widely used for courses | Costs more; yearly plans with a bandwidth quota; get a quote |
| **Supabase Storage** | Nothing extra to set up, signed links | No transcoding or adaptive quality; a downloaded file plays anywhere; bandwidth adds up |
| **Unlisted YouTube** | Free | No access control: one shared link opens the course. Use only for free previews |

## Published figures

- Bunny Stream: storage from $0.01/GB, delivery from $0.005/GB, free encoding,
  $1 monthly minimum, token security included
  ([pricing](https://bunny.net/pricing/stream/)). These are "from" rates; Asia and
  India rates and the DRM price were not shown on the page.
- VdoCipher: yearly plans that end when the bandwidth credit or the year runs out;
  free trial of 5 GB and 4 videos for 30 days
  ([pricing](https://www.vdocipher.com/site/pricing/)). Plan prices could not be
  read from the page.

## Estimating bandwidth

One hour at 720p is roughly 0.7 to 1 GB. So 100 students each watching 40 hours is
about 3,000 to 4,000 GB. Use this to compare quotes.

## What is already built

- Video ids sit in a table the browser cannot read (`lesson_videos`).
- The server checks the student's enrolment before creating any video link.
- Bunny and Supabase links expire after 3 hours; VdoCipher uses one-time codes.
- The student's email is overlaid on paid lessons (a deterrent only; it is hidden
  in the player's own full-screen mode).

The Bunny, VdoCipher and Supabase playback paths are written but **untested**,
because no accounts are connected yet.

## Bunny setup

1. Create a Stream library, preferably with an Asian replication region.
2. Security: enable **embed view token authentication** and block direct file access.
   Add the site's domain to allowed referrers.
3. Put the library id and token authentication key in `BUNNY_STREAM_LIBRARY_ID` and
   `BUNNY_STREAM_TOKEN_KEY`.
4. For each lesson: `provider = 'bunny'`, `asset_id = <video GUID>`.

No method stops someone filming the screen with a phone. Clear terms and
identifiable watermarks are the practical defence.
