import "server-only";
import { createHash } from "node:crypto";
import { supabaseAdmin } from "./supabase/server";
import type { LessonVideo } from "./types";

export type Playback = { kind: "iframe"; src: string } | { kind: "file"; src: string } | { kind: "unavailable" };

/** Long enough to finish a lecture, short enough that a copied link soon dies. */
const LINK_TTL_SECONDS = 3 * 60 * 60;

/**
 * Turns a stored video reference into a short-lived playback source.
 * Call only after checking that this visitor is allowed to watch.
 */
export async function getPlayback(video: LessonVideo | null): Promise<Playback> {
  if (!video) return { kind: "unavailable" };
  const id = encodeURIComponent(video.assetId);

  switch (video.provider) {
    case "youtube":
      // Public/unlisted YouTube offers no access control: use for free previews and demos only.
      return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?rel=0` };

    case "bunny": {
      const library = process.env.BUNNY_STREAM_LIBRARY_ID;
      const key = process.env.BUNNY_STREAM_TOKEN_KEY;
      if (!library) return { kind: "unavailable" };
      // Without a token key the library must have embed token authentication off;
      // playback is then limited only by Bunny's allowed-domain list.
      if (!key) return { kind: "iframe", src: `https://player.mediadelivery.net/embed/${library}/${id}` };
      const expires = Math.floor(Date.now() / 1000) + LINK_TTL_SECONDS;
      const token = createHash("sha256").update(`${key}${video.assetId}${expires}`).digest("hex");
      return {
        kind: "iframe",
        src: `https://player.mediadelivery.net/embed/${library}/${id}?token=${token}&expires=${expires}`,
      };
    }

    case "vdocipher": {
      const secret = process.env.VDOCIPHER_API_SECRET;
      if (!secret) return { kind: "unavailable" };
      const response = await fetch(`https://dev.vdocipher.com/api/videos/${id}/otp`, {
        method: "POST",
        headers: { Authorization: `Apisecret ${secret}`, "Content-Type": "application/json" },
        body: JSON.stringify({ ttl: 300 }),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      }).catch(() => null);
      if (!response?.ok) return { kind: "unavailable" };
      const { otp, playbackInfo } = (await response.json()) as { otp: string; playbackInfo: string };
      return {
        kind: "iframe",
        src: `https://player.vdocipher.com/v2/?otp=${encodeURIComponent(otp)}&playbackInfo=${encodeURIComponent(playbackInfo)}`,
      };
    }

    case "supabase": {
      const { data } = await supabaseAdmin()
        .storage.from("course-videos")
        .createSignedUrl(video.assetId, LINK_TTL_SECONDS);
      return data ? { kind: "file", src: data.signedUrl } : { kind: "unavailable" };
    }
  }
}
