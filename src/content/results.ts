import type { GalleryItem } from "@/components/gallery/gallery-grid";

/**
 * Result posters from the academy's Instagram (@iitians.chinmay.academy), captured from
 * the posts in December 2026. Files: public/media/results/instagram. Newest wins first.
 */
const result = (file: string, width: number, height: number, alt: string, caption: string): GalleryItem => ({
  src: `/media/results/instagram/${file}.webp`,
  width,
  height,
  alt,
  caption,
  kind: "Results",
});

export const instagramResults: GalleryItem[] = [
  result("veera-neet-2026", 900, 900, "Result poster: Veera Thipse, NEET 2026, 99.4 percentile in Physics and 98.4 percentile overall", "Veera, NEET: 99.4 %ile Physics"),
  result("aarush-jee-mains", 720, 900, "Result poster: Aarush Gupta, JEE Mains 97.2 percentile, 99.7 percentile in Maths", "Aarush, JEE Mains: 99.7 %ile Maths"),
  result("krishiv-sasmo", 524, 850, "Result poster: Krishiv Parthsarathi, Class 5, SASMO bronze medal, All India Rank 1", "Krishiv, SASMO: All India Rank 1"),
  result("shailaja-jee-physics", 900, 900, "Result poster: Shailaja, 99.82 percentile in Physics, JEE Mains", "Shailaja, JEE Mains: 99.82 %ile Physics"),
  result("aarav-dtu", 521, 792, "Result poster: Aarav Pratap Tyagi, admission to Delhi College of Engineering, Electronics and Communication", "Aarav, into Delhi College of Engineering"),
  result("jash-imo", 524, 820, "Result poster: Jash Ramnani, Class 6, IMO gold medal, 99.4 percentile", "Jash, IMO gold: 99.4 %ile"),
  result("aarush-bit-mesra", 524, 711, "Result poster: Aarush Gupta, admission to BIT Mesra, Electronics and Electrical Engineering", "Aarush, into BIT Mesra"),
  result("aarav-jee-mains", 720, 900, "Result poster: Aarav Tyagi, 98.1 percentile in JEE Mains", "Aarav, JEE Mains: 98.1 %ile"),
  result("navya-imo", 524, 820, "Result poster: Navya Parikh, Class 6, IMO gold medal, 99.3 percentile", "Navya, IMO gold: 99.3 %ile"),
  result("veera-symbiosis", 900, 900, "Result poster: Veera Thipse, admission to Symbiosis Medical College, Pune", "Veera, into Symbiosis Medical College"),
  result("bhavya-imo", 524, 820, "Result poster: Bhavya Mehta, Class 5, IMO gold medal, 98.6 percentile", "Bhavya, IMO gold: 98.6 %ile"),
  result("rishit-imo", 524, 820, "Result poster: Rishit Kalra, Class 5, IMO gold medal, 98.6 percentile", "Rishit, IMO gold: 98.6 %ile"),
  result("atharva-imo", 524, 820, "Result poster: Atharva Shrivastav, Class 5, IMO gold medal, 98 percentile", "Atharva, IMO gold: 98 %ile"),
  result("arjun-imo", 524, 820, "Result poster: Arjun Kalra, Class 8, IMO gold medal, 89 percentile", "Arjun, IMO gold: 89 %ile"),
];
