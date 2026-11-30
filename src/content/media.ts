export type Video = { id: string; title: string };

export const documentary: Video = { id: "Xry80hpQzj0", title: "A Class Apart | IITian's Chinmay Academy" };

export const studentReviews: Video[] = [
  { id: "7_5hZvwjGAc", title: "Student review 1" },
  { id: "n1vfJfwc4IY", title: "Student review 2" },
  { id: "Ivf4Tk_WDcI", title: "Student review 3" },
];

// Titles match what YouTube reports for each video (the old site's labels were shifted).
export const lessonsLibrary: (Video & { subject: "Physics" | "Chemistry" | "Maths" | "Exam strategy" })[] = [
  { id: "W_fOjtPB_wg", title: "Walking Friction", subject: "Physics" },
  { id: "kPt-9FJWmjw", title: "Importance of Exam Strategies", subject: "Exam strategy" },
  { id: "930CkmLY9KI", title: "Collision: Double Bounce", subject: "Physics" },
  { id: "7eKdVqztxk4", title: "Simultaneous Equilibrium", subject: "Chemistry" },
  { id: "0oYhmbKka8c", title: "Refraction Basics (Rarer & Denser Medium)", subject: "Physics" },
  { id: "hG8drFBh1fM", title: "Direction of Rolling Friction", subject: "Physics" },
  { id: "EPhamLG6-pk", title: "Cylinder Rolling on an Inclined Plane", subject: "Physics" },
  { id: "vcza8BV15Kk", title: "i to the Power i", subject: "Maths" },
  { id: "kUBfJN7MHCU", title: "JEE Results and Boards", subject: "Exam strategy" },
  { id: "2mNBvA3R1uI", title: "5 Ways to Improve Focus, Productivity and Study Quality", subject: "Exam strategy" },
];
