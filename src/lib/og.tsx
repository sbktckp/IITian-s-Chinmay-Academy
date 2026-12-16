import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// The share cards: one design, with the words and photo changing per page.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const asset = (file: string) => readFileSync(join(process.cwd(), "assets", "og", file));
const dataUrl = (file: string) => `data:image/${file.endsWith("png") ? "png" : "jpeg"};base64,${asset(file).toString("base64")}`;

export type OgPhoto = "asit" | "one-to-one" | "board" | "doubt" | "batch" | "foundation" | "online" | "outdoor" | "celebration";

export type OgCard = {
  badge: string;
  /** Headline, one entry per line. */
  title: string[];
  /** Which headline line is picked out in yellow. */
  accent?: number;
  sub: string;
  /** The white pill: a short orange tag and what it offers. */
  pill?: [string, string];
  photo?: OgPhoto;
  titleSize?: number;
};

export function ogImage({ badge, title, accent, sub, pill, photo, titleSize = 76 }: OgCard) {
  const width = photo ? 760 : 1200;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#080a22", color: "#fff", fontFamily: "Body" }}>
        <div style={{ width, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "54px 48px 44px 64px" }}>
          <div style={{ display: "flex" }}>
            <div style={{ display: "flex", background: "#c94306", borderRadius: 999, padding: "10px 24px", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>
              {badge.toUpperCase()}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {title.map((line, i) => (
              <div
                key={line}
                style={{ display: "flex", fontFamily: "Heading", fontWeight: 800, fontSize: titleSize, lineHeight: 1.08, letterSpacing: -2, color: i === accent ? "#f4b52e" : "#fff" }}
              >
                {line}
              </div>
            ))}
            <div style={{ display: "flex", marginTop: 18, fontSize: 29, lineHeight: 1.35, color: "#dce2fa" }}>{sub}</div>
            {pill && (
              <div style={{ display: "flex", marginTop: 24 }}>
                <div style={{ display: "flex", alignItems: "center", background: "#fff", color: "#080a22", borderRadius: 999, padding: "8px 30px 8px 8px", fontSize: 26, fontWeight: 700 }}>
                  <div style={{ display: "flex", background: "#c94306", color: "#fff", borderRadius: 999, padding: "8px 22px", marginRight: 18 }}>{pill[0]}</div>
                  {pill[1]}
                </div>
              </div>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 72, height: 72, borderRadius: 999, background: "#fff", marginRight: 18 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={dataUrl("mark.png")} width={58} height={58} alt="" />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 25, fontWeight: 700 }}>IITian&apos;s Chinmay Academy</div>
              <div style={{ display: "flex", fontSize: 21, color: "#8399f0" }}>iitianschinmayacademy.in</div>
            </div>
          </div>
        </div>

        {photo && (
          <div style={{ display: "flex", position: "relative", width: 440, height: "100%" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dataUrl(`${photo}.jpg`)} width={440} height={630} alt="" style={{ objectFit: "cover", objectPosition: "top" }} />
            <div style={{ display: "flex", position: "absolute", top: 0, left: 0, width: 110, height: 630, backgroundImage: "linear-gradient(to right, #080a22, rgba(8,10,34,0))" }} />
            {photo === "asit" && (
              <div style={{ display: "flex", position: "absolute", bottom: 32, right: 28, background: "#f4b52e", color: "#080a22", borderRadius: 20, padding: "0 26px 8px", fontFamily: "Script", fontSize: 52, transform: "rotate(-4deg)" }}>
                Asit sir
              </div>
            )}
          </div>
        )}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Heading", data: asset("heading-800.ttf"), weight: 800 },
        { name: "Body", data: asset("body-500.ttf"), weight: 500 },
        { name: "Body", data: asset("body-700.ttf"), weight: 700 },
        { name: "Script", data: asset("script-700.ttf"), weight: 700 },
      ],
    },
  );
}
