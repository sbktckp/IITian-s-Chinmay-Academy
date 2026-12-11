import type { GalleryItem } from "@/components/gallery/gallery-grid";

export type ResultCategory = "JEE" | "NEET" | "Olympiad" | "Admission";

export type Result = {
  src: string;
  width: number;
  height: number;
  alt: string;
  name: string;
  /** The score or win, short enough for a badge. */
  headline: string;
  /** One line of context under the headline. */
  detail: string;
  category: ResultCategory;
};

/**
 * Result posters from the academy's Instagram (@iitians.chinmay.academy), captured from
 * the posts in December 2026. Files: public/media/results/instagram.
 */
const r = (file: string, width: number, height: number, category: ResultCategory, name: string, headline: string, detail: string, alt: string): Result => ({
  src: `/media/results/instagram/${file}.webp`,
  width,
  height,
  category,
  name,
  headline,
  detail,
  alt: `Result poster: ${alt}`,
});

export const results: Result[] = [
  r("veera-neet-2026", 900, 900, "NEET", "Veera Thipse", "99.4 %ile Physics", "NEET 2026 · 98.4 %ile overall", "Veera Thipse, NEET 2026, 99.4 percentile in Physics and 98.4 percentile overall"),
  r("aarush-jee-mains", 720, 900, "JEE", "Aarush Gupta", "99.7 %ile Maths", "JEE Mains · 97.2 %ile overall", "Aarush Gupta, JEE Mains 97.2 percentile, 99.7 percentile in Maths"),
  r("krishiv-sasmo", 524, 850, "Olympiad", "Krishiv Parthsarathi", "All India Rank 1", "SASMO bronze · Class 5", "Krishiv Parthsarathi, Class 5, SASMO bronze medal, All India Rank 1"),
  r("shailaja-jee-physics", 900, 900, "JEE", "Shailaja", "99.82 %ile Physics", "JEE Mains", "Shailaja, 99.82 percentile in Physics, JEE Mains"),
  r("aarav-dtu", 521, 792, "Admission", "Aarav Pratap Tyagi", "Delhi College of Engineering", "Electronics & Communication", "Aarav Pratap Tyagi, admission to Delhi College of Engineering, Electronics and Communication"),
  r("jash-imo", 524, 820, "Olympiad", "Jash Ramnani", "IMO gold · 99.4 %ile", "Class 6 · DPS Vadodara", "Jash Ramnani, Class 6, IMO gold medal, 99.4 percentile"),
  r("aarush-bit-mesra", 524, 711, "Admission", "Aarush Gupta", "BIT Mesra", "Electronics & Electrical Engineering", "Aarush Gupta, admission to BIT Mesra, Electronics and Electrical Engineering"),
  r("aarav-jee-mains", 720, 900, "JEE", "Aarav Tyagi", "98.1 %ile", "JEE Mains", "Aarav Tyagi, 98.1 percentile in JEE Mains"),
  r("navya-imo", 524, 820, "Olympiad", "Navya Parikh", "IMO gold · 99.3 %ile", "Class 6 · Navrachana", "Navya Parikh, Class 6, IMO gold medal, 99.3 percentile"),
  r("veera-symbiosis", 900, 900, "Admission", "Veera Thipse", "Symbiosis Medical College", "Pune", "Veera Thipse, admission to Symbiosis Medical College, Pune"),
  r("bhavya-imo", 524, 820, "Olympiad", "Bhavya Mehta", "IMO gold · 98.6 %ile", "Class 5 · Navrachana", "Bhavya Mehta, Class 5, IMO gold medal, 98.6 percentile"),
  r("rishit-imo", 524, 820, "Olympiad", "Rishit Kalra", "IMO gold · 98.6 %ile", "Class 5 · DPS Vadodara", "Rishit Kalra, Class 5, IMO gold medal, 98.6 percentile"),
  r("atharva-imo", 524, 820, "Olympiad", "Atharva Shrivastav", "IMO gold · 98 %ile", "Class 5 · Navrachana", "Atharva Shrivastav, Class 5, IMO gold medal, 98 percentile"),
  r("arjun-imo", 524, 820, "Olympiad", "Arjun Kalra", "IMO gold · 89 %ile", "Class 8 · The Shri Ram School", "Arjun Kalra, Class 8, IMO gold medal, 89 percentile"),
];

/** The same posters for the /gallery page grid. */
export const instagramResults: GalleryItem[] = results.map((x) => ({
  src: x.src,
  width: x.width,
  height: x.height,
  alt: x.alt,
  caption: `${x.name.split(" ")[0]}: ${x.headline}`,
  kind: "Results",
}));
