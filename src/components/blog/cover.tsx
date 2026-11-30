// Typographic article covers, drawn in code. They replace the old generated artwork
// until the academy has real photographs for its articles.

const themes = [
  { box: "bg-brand-700 text-white", accent: "text-sun-400" },
  { box: "bg-paper text-ink", accent: "text-flame-600" },
  { box: "bg-ink text-ivory", accent: "text-flame-400" },
  { box: "bg-sun-100 text-ink", accent: "text-brand-700" },
  { box: "bg-flame-600 text-white", accent: "text-sun-100" },
];

/** A short headline word and a handwritten note for each article. */
const labels: Record<string, [string, string]> = {
  "how-to-analyse-neet-mock-tests": ["NEET", "analyse every test"],
  "how-many-mock-tests-before-jee-main": ["JEE", "how many mocks?"],
  "jee-main-vs-jee-advanced-difference": ["Main / Adv", "know the difference"],
  "how-to-avoid-procrastination-and-focus-better-on-studies": ["Focus", "start before you feel ready"],
  "best-time-to-study-morning-vs-night": ["6am / 11pm", "morning or night?"],
  "how-to-overcome-exam-fear-and-anxiety-before-exams": ["Calm", "beat exam fear"],
  "top-10-study-habits-of-jee-and-neet-toppers": ["Top 10", "habits of toppers"],
  "how-to-stay-motivated-during-jee-neet-and-board-exam-preparation": ["Keep going", "stay motivated"],
  "how-to-score-good-marks-in-exams-even-if-you-start-late": ["Start now", "even if it’s late"],
  "how-to-make-a-perfect-study-timetable": ["Timetable", "plan it, then do it"],
  "why-do-i-forget-what-i-study": ["Recall", "why do I forget?"],
  "how-to-concentrate-on-studies-for-long-hours": ["Deep work", "long study hours"],
  "best-coaching-for-class-9-10-science-in-vadodara": ["Class 9–10", "science, made clear"],
  "best-books-for-bitsat-preparation-2026": ["BITSAT", "the reading list"],
};

export function PostCover({ slug, index, className = "" }: { slug: string; index: number; className?: string }) {
  const theme = themes[index % themes.length];
  const [word, note] = labels[slug] ?? ["Notes", "from our classroom"];
  return (
    <div aria-hidden className={`@container relative overflow-hidden ${theme.box} ${className}`}>
      <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0_31px,currentColor_31px_32px)] opacity-[0.08]" />
      <div className="relative flex h-full flex-col justify-between p-[6cqw]">
        <span className="text-[11px] font-bold tracking-[0.24em] uppercase opacity-60">Chinmay notes · {String(index + 1).padStart(2, "0")}</span>
        <span>
          <span className={`hand block -rotate-3 text-[8.5cqw] ${theme.accent}`}>{note}</span>
          <span className="block font-display text-[15cqw] leading-[0.9] font-bold tracking-[-0.05em] transition-transform duration-700 ease-out-expo group-hover:translate-x-2">
            {word}
          </span>
        </span>
      </div>
    </div>
  );
}
