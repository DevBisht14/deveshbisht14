import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader, container } from "@/components/SectionHeader";
import { education } from "@/content/site";

export default function Education() {
  return (
    <section id="education" className="py-24 lg:py-36">
      <div className={container}>
        <SectionHeader index="07" eyebrow="Education" title={["Always", "Learning."]} />

        <ol className="mt-16 border-t border-ink lg:mt-24">
          {education.map((e, i) => (
            <Reveal
              as="li"
              key={e.title}
              delay={i * 0.06}
              className="group grid gap-4 border-b border-line py-8 transition-colors hover:bg-surface md:grid-cols-12 md:gap-8 md:px-4 lg:py-10"
            >
              <span className="display text-5xl text-ink/25 transition-colors duration-500 group-hover:text-ink md:col-span-3 lg:text-6xl">
                {e.year}
              </span>
              <div className="md:col-span-6">
                <p className="eyebrow flex items-center gap-2 text-muted">
                  {e.level}
                  {e.current && <span className="rounded-sm bg-lime px-1.5 py-0.5 text-ink">Now</span>}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] lg:text-3xl">{e.title}</h3>
                <p className="mt-1 text-muted">{e.institution}</p>
              </div>
              <dl className="flex flex-wrap gap-2 md:col-span-3 md:justify-end md:self-center">
                {e.details.map((d) => (
                  <div key={d.label} className="rounded-full border border-line bg-surface px-3 py-1 text-xs">
                    <dt className="sr-only">{d.label}</dt>
                    <dd>
                      <span className="text-muted">{d.label}:</span> {d.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
