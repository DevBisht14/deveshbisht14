import { CodeXml, PenTool, Smartphone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader, container } from "@/components/SectionHeader";
import { skills, tools } from "@/content/site";

const icons = { pen: PenTool, phone: Smartphone, code: CodeXml } as const;

export default function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-36">
      <div className={container}>
        <SectionHeader
          index="05"
          eyebrow="Skills & expertise"
          title={["What", "I Do."]}
          aside={
            <p className="max-w-sm text-[15px] leading-relaxed text-muted md:ml-auto">
              Three disciplines that feed each other: brand thinking shapes the interface, and the interface shapes the
              build.
            </p>
          }
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3 lg:mt-24">
          {skills.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={i * 0.1} as="article" className="group h-full">
                <div className="flex h-full flex-col rounded-[1.25rem] border border-line bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-ink hover:shadow-[0_30px_60px_-35px_rgba(0,0,0,0.35)] lg:p-8">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-bg transition-colors duration-500 group-hover:bg-lime">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 font-display text-3xl font-semibold tracking-[-0.03em]">{s.title}</h3>
                  <ul className="mt-6 border-t border-line">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center justify-between border-b border-line py-2.5 text-[15px] text-ink/80">
                        {item}
                        <span className="h-1.5 w-1.5 rounded-full bg-ink/15 transition-colors group-hover:bg-ink" aria-hidden />
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Software & tools */}
        <div className="mt-24 lg:mt-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-5">
            <h3 className="display text-[clamp(2rem,4vw,3.25rem)]">Software &amp; Tools</h3>
            <p className="text-sm text-muted">No skill bars, just what each tool is for.</p>
          </Reveal>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((t, i) => (
              <Reveal
                as="li"
                key={t.name}
                delay={(i % 3) * 0.08}
                className="group flex items-center gap-5 border-b border-line py-7 sm:pr-6"
              >
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-ink bg-surface font-display text-xl font-bold transition-all duration-500 group-hover:-rotate-6 group-hover:bg-lime">
                  {t.mark}
                </span>
                <span>
                  <span className="block font-display text-xl font-semibold tracking-[-0.02em]">{t.name}</span>
                  <span className="mt-1 block text-sm text-muted">{t.purpose}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
