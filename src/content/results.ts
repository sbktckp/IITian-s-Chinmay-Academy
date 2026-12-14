import type { GalleryItem } from "@/components/gallery/gallery-grid";

export type ResultCategory = "JEE" | "NEET" | "Olympiad" | "Boards" | "Admission";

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
  r("soham-jee-advanced", 900, 900, "JEE", "Soham Wad", "AIR 3023", "JEE Advanced", "Soham Wad, All India Rank 3023 in JEE Advanced"),
  r("shailaja-jee-physics", 900, 900, "JEE", "Shailaja", "99.82 %ile Physics", "JEE Mains", "Shailaja, 99.82 percentile in Physics, JEE Mains"),
  r("krishiv-sasmo", 524, 850, "Olympiad", "Krishiv Parthsarathi", "All India Rank 1", "SASMO bronze · Class 5", "Krishiv Parthsarathi, Class 5, SASMO bronze medal, All India Rank 1"),
  r("veera-neet-2026", 900, 900, "NEET", "Veera Thipse", "99.4 %ile Physics", "NEET 2026 · 98.4 %ile overall", "Veera Thipse, NEET 2026, 99.4 percentile in Physics and 98.4 percentile overall"),
  r("aarush-jee-mains", 720, 900, "JEE", "Aarush Gupta", "99.7 %ile Maths", "JEE Mains · 97.2 %ile overall", "Aarush Gupta, JEE Mains 97.2 percentile, 99.7 percentile in Maths"),
  r("rishit-imo-rank6", 900, 900, "Olympiad", "Rishit Kalra", "International Rank 6", "IMO gold · Class 4 · DPS Vadodara", "Rishit Kalra, Class 4, IMO Gold Medal of Distinction, international rank 6"),
  r("jenish-jee-mains", 720, 720, "JEE", "Jenish", "99.3 %ile", "JEE Mains 2025", "Jenish, 99.3 percentile in JEE Mains 2025"),
  r("aarav-dtu", 521, 792, "Admission", "Aarav Pratap Tyagi", "Delhi College of Engineering", "Electronics & Communication", "Aarav Pratap Tyagi, admission to Delhi College of Engineering, Electronics and Communication"),
  r("shailaja-cbse12", 900, 900, "Boards", "Shailaja Dave", "97% in PCB", "CBSE Class 12", "Shailaja Dave, 97 percent in PCB, CBSE Class 12"),
  r("veera-symbiosis", 900, 900, "Admission", "Veera Thipse", "Symbiosis Medical College", "Pune", "Veera Thipse, admission to Symbiosis Medical College, Pune"),
  r("animesh-jee-mains", 900, 900, "JEE", "Animesh Agarwal", "98.96 %ile", "JEE Mains, February session", "Animesh Agarwal, 98.96 percentile in JEE Mains"),
  r("shaurya-nso", 900, 900, "Olympiad", "Shaurya Sinha", "NSO gold · Rank 1", "Class 10 · DPS Vadodara", "Shaurya Sinha, Class 10, NSO Level 1 gold medal, rank 1"),
  r("aarav-jee-mains", 720, 900, "JEE", "Aarav Tyagi", "98.1 %ile", "JEE Mains", "Aarav Tyagi, 98.1 percentile in JEE Mains"),
  r("cbse10-term2", 900, 691, "Boards", "Deep & Nachiket", "100% Science & Maths", "CBSE Class 10, term 2", "Deep Singh Rawat and Nachiket Iyer, 100 percent in Science and Maths, CBSE Class 10"),
  r("aarush-bit-mesra", 524, 711, "Admission", "Aarush Gupta", "BIT Mesra", "Electronics & Electrical Engineering", "Aarush Gupta, admission to BIT Mesra, Electronics and Electrical Engineering"),
  r("jash-imo", 524, 820, "Olympiad", "Jash Ramnani", "IMO gold · 99.4 %ile", "Class 6 · DPS Vadodara", "Jash Ramnani, Class 6, IMO gold medal, 99.4 percentile"),
  r("aarav-cbse10", 900, 675, "Boards", "Aarav Tyagi", "Maths 97 · Science 98", "CBSE Class 10", "Aarav Tyagi, 97 in Maths and 98 in Science, CBSE Class 10"),
  r("navya-imo", 524, 820, "Olympiad", "Navya Parikh", "IMO gold · 99.3 %ile", "Class 6 · Navrachana", "Navya Parikh, Class 6, IMO gold medal, 99.3 percentile"),
  r("nachiket-scaler", 900, 900, "Admission", "Nachiket Iyer", "Scaler School of Technology", "Selected for admission", "Nachiket Iyer, selected in Scaler School of Technology"),
  r("vivaan-nso", 900, 1125, "Olympiad", "Vivaan Palkar", "School Rank 1", "NSO 2025-26 · 95.9 percentile", "Vivaan Palkar, Grade 9, National Science Olympiad school rank 1"),
  r("aarush-icse10", 900, 900, "Boards", "Aarush Gupta", "95% Science & Maths", "ICSE Class 10", "Aarush Gupta, 95 percent in Science and Maths, ICSE Class 10"),
  r("bhavya-imo", 524, 820, "Olympiad", "Bhavya Mehta", "IMO gold · 98.6 %ile", "Class 5 · Navrachana", "Bhavya Mehta, Class 5, IMO gold medal, 98.6 percentile"),
  r("siddhansh-igcse", 900, 900, "Boards", "Siddhansh", "A*A* (90)", "IGCSE Co-ordinated Sciences", "Siddhansh, A star A star in IGCSE Co-ordinated Sciences"),
  r("rishit-imo", 524, 820, "Olympiad", "Rishit Kalra", "IMO gold · 98.6 %ile", "Class 5 · DPS Vadodara", "Rishit Kalra, Class 5, IMO gold medal, 98.6 percentile"),
  r("jash-sasmo", 900, 900, "Olympiad", "Jash Ramnani", "SASMO silver", "Class 5 · 2025", "Jash Ramnani, Class 5, SASMO 2025 silver medal"),
  r("nachiketa-cbse12", 900, 900, "Boards", "Nachiketa", "94.3% in PCM", "CBSE Class 12", "Nachiketa, 94.3 percent in PCM, CBSE Class 12"),
  r("atharva-imo", 524, 820, "Olympiad", "Atharva Shrivastav", "IMO gold · 98 %ile", "Class 5 · Navrachana", "Atharva Shrivastav, Class 5, IMO gold medal, 98 percentile"),
  r("rutwij-nso", 900, 900, "Olympiad", "Rutwij Patankar", "NSO gold medal", "Class 9 · Bright Day School", "Rutwij Patankar, Class 9, NSO Level 1 gold medal"),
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
