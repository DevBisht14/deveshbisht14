import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { SectionHeader, container } from "@/components/SectionHeader";
import { about, profile, skills, tools } from "@/content/site";
import { projects } from "@/content/projects";

// Facts counted from the portfolio itself, not invented numbers.
const stats = [
  { value: String(projects.length).padStart(2, "0"), label: "Selected projects in this portfolio" },
  { value: String(skills.length).padStart(2, "0"), label: "Design disciplines: graphic, UI/UX, web" },
  { value: String(tools.length).padStart(2, "0"), label: "Core tools in daily use" },
];

export default function About() {
  return (
    <section id="about" className="relative bg-surface py-24 lg:py-36">
      <div className={container}>
        <SectionHeader
          index="01"
          eyebrow={about.eyebrow}
          title={["Creativity Meets", "Purpose."]}
          aside={
            <ul className="flex flex-wrap gap-2 md:justify-end">
              {about.interests.map((i) => (
                <li key={i} className="rounded-full border border-line px-3 py-1 text-xs text-ink/70">
                  {i}
                </li>
              ))}
            </ul>
          }
        />

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Image placeholder + small decorative typography */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="crop text-ink/35">
                  <div className="ph relative aspect-[4/5]">
                    <div className="absolute inset-0 flex flex-col justify-between p-5 text-ink/55">
                      <span className="eyebrow !text-[0.65rem]">About image placeholder</span>
                      <span className="font-mono text-[10px]">/public/about.jpg</span>
                    </div>
                  </div>
                </div>
              </Reveal>
              <div className="mt-6 flex items-start justify-between gap-6 font-mono text-[11px] leading-relaxed text-muted">
                <span>
                  {profile.location}
                  <br />
                  {profile.coordinates}
                </span>
                <span className="text-right">
                  Fig. 01
                  <br />
                  The designer
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.02em]">
                {about.lead}
              </p>
            </Reveal>
            <div className="mt-10 grid gap-6 text-[17px] leading-relaxed text-ink/75 sm:grid-cols-2 sm:gap-x-10">
              {about.paragraphs.map((p, i) => (
                <Reveal key={p} delay={i * 0.05}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            {/* Statistics (counted from the portfolio content) */}
            <dl className="mt-16 grid grid-cols-1 border-y border-line sm:grid-cols-3">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className={`py-6 sm:px-6 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : "sm:pl-0"}`}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="display block text-6xl">{s.value}</span>
                    <span className="mt-3 block text-sm text-muted">{s.label}</span>
                  </dd>
                </Reveal>
              ))}
            </dl>

            {/* Software */}
            <Reveal className="mt-10 flex flex-wrap items-center gap-3">
              <span className="eyebrow mr-2 text-muted">Software</span>
              {tools.map((t) => (
                <span
                  key={t.name}
                  title={t.name}
                  className="grid h-11 min-w-11 place-items-center rounded-lg border border-line bg-bg px-2 font-display text-sm font-bold"
                >
                  {t.mark}
                  <span className="sr-only">{t.name}</span>
                </span>
              ))}
            </Reveal>

            <p className="display mt-20 text-[clamp(2rem,4.4vw,3.75rem)]">
              <LineReveal
                lines={about.closing}
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
