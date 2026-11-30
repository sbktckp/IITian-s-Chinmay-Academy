import { LogoAnatomy } from "@/components/mark/logo-anatomy";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section";
import anatomy from "@/content/logo-anatomy.json";

const { canopy, origin, palette, parts } = anatomy;
const leaves = parts.filter((p) => p.group === "leaves").length;
const units = (pixels: number) => (pixels / 100).toFixed(1);

const swatches = [
  { name: "Root blue", note: "depth, steadiness", hex: palette.blue.hex, count: "trunk, heart, cap" },
  { name: "Ember red", note: "courage", hex: palette.red.hex, count: `${palette.red.leaves} leaves` },
  { name: "Flame orange", note: "curiosity", hex: palette.orange.hex, count: `${palette.orange.leaves} leaves` },
  { name: "Sun gold", note: "optimism", hex: palette.gold.hex, count: `${palette.gold.leaves} leaves` },
];

const build = [
  { title: "One axis", text: "The figure stands on a single vertical line through the point where it meets the ground. We call that point (0, 0)." },
  {
    title: "One circle",
    text: `All ${leaves} leaves fit inside a circle of radius ${units(canopy.r)}, centred at (0, ${units(origin.y - canopy.cy)}). The crown reads as round without ever being outlined.`,
  },
  { title: `${parts.length} shapes`, text: `A base, a trunk, a heart, a cap and ${leaves} leaves. Each is separate, and together they read as one living thing.` },
];

export function MarkSection() {
  return (
    <section className="section" id="our-mark">
      <div className="container-x">
        <SectionHeading
          align="left"
          eyebrow="Anatomy of our mark"
          title="One tree. The ideas we teach by."
          intro="Choose a part to see what it stands for and where it sits. Take the tree apart, or replay the drawing."
        />
        <div className="mt-16">
          <LogoAnatomy />
        </div>

        <div className="mt-24 grid gap-16 border-t border-ink/20 pt-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h3 className="text-3xl font-semibold sm:text-4xl">How the mark is built</h3>
            <ol className="mt-8">
              {build.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 0.1} y={20} className="grid grid-cols-[3rem_1fr] border-t border-line py-6">
                  <span className="text-sm font-bold text-flame-600">0{i + 1}</span>
                  <div>
                    <h4 className="font-display text-xl font-semibold tracking-tight">{step.title}</h4>
                    <p className="mt-2 max-w-lg leading-7 text-muted">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="text-3xl font-semibold sm:text-4xl">Four colours</h3>
            <ul className="mt-8 grid grid-cols-2 gap-4">
              {swatches.map((s, i) => (
                <Reveal as="li" key={s.name} delay={i * 0.08} y={20}>
                  <span className="block h-28 rounded-xl sm:h-32" style={{ background: s.hex }} aria-hidden />
                  <p className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="font-semibold">{s.name}</span>
                    <span className="text-xs text-muted uppercase tabular-nums">{s.hex}</span>
                  </p>
                  <p className="text-sm text-muted">
                    {s.note} · {s.count}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
