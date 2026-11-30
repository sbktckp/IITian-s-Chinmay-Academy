// Every photograph used by the design, with what it actually shows. Real photos only.
export type Photo = { src: string; width: number; height: number; alt: string; caption: string; position?: string };

const photo = (name: string, width: number, height: number, alt: string, caption: string, position?: string): Photo => ({
  src: `/media/photos/${name}.webp`,
  width,
  height,
  alt,
  caption,
  position,
});

export const photos = {
  doubtSolving: photo("doubt-solving", 1200, 675, "A student works out a problem while mentors and a classmate look on", "Working it out together", "50% 30%"),
  outdoor: photo("outdoor-session", 1920, 1080, "Students stretching on a lawn during an outdoor session", "Mornings outside"),
  celebration: photo("celebration", 1280, 720, "Students and mentors posing together at a Christmas celebration", "Festive evenings"),
  proudMoment: photo("proud-moment", 1280, 720, "A student being presented with a gift at the academy", "A proud moment"),
  batch: photo("batch-photo", 680, 510, "A batch of students with their teacher in the classroom", "The batch"),
  classroom: photo("classroom-board", 768, 768, "A teacher explaining at the whiteboard to a seated class", "At the board"),
  personal: photo("personal-coaching", 634, 768, "A student writing notes during a one-to-one session on a tablet", "One to one", "50% 30%"),
  online: photo("online-class", 795, 724, "Students and a teacher on a video call on a laptop", "Class, from home"),
  foundation: photo("foundation-student", 1920, 1920, "A young foundation course student smiling at his desk", "Foundation years", "55% 30%"),
} as const;

export const olympiadPoster: Photo = {
  src: "/media/results/olympiad.webp",
  width: 510,
  height: 510,
  alt: "Result poster for a SASMO 2024 Maths Olympiad silver medallist",
  caption: "SASMO silver",
};
