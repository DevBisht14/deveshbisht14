import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader, container } from "@/components/SectionHeader";
import { Shot } from "@/components/Shot";
import { getProject } from "@/content/projects";

export default function UiUxProjects() {
  const safesafar = getProject("safesafar")!;
  const web = getProject("web-design")!;
  const screens = safesafar.gallery.filter((s) => s.frame === "phone");

  return (
    <section id="uiux" className="on-dark bg-dark py-24 text-bg lg:py-36">
      <div className={container}>
        <SectionHeader
          dark
          index="03"
          eyebrow="UI/UX design projects"
          title={["UI/UX Design", "Projects."]}
          aside={
            <p className="max-w-sm text-[15px] leading-relaxed text-dark-muted md:ml-auto">
              Flows designed screen by screen, with the person using them in mind.
            </p>
          }
        />

        {/* SafeSafar */}
        <div className="mt-16 grid gap-10 border-t border-dark-line pt-10 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-dark-muted">Case study · {safesafar.index}</p>
            <h3 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em]">{safesafar.title}</h3>
            <p className="mt-4 leading-relaxed text-white/70">{safesafar.description[0]}</p>
            <p className="mt-6 border-l-2 border-lime pl-4 text-white/90">{safesafar.focus}</p>
            <Link
              href={`/work/${safesafar.slug}`}
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink"
            >
              Read the case study
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
            </Link>
          </Reveal>

          <div className="min-w-0 lg:col-span-8">
            <div className="flex items-center justify-between text-xs text-dark-muted">
              <span className="eyebrow">Driver app — key flows</span>
              <span className="inline-flex items-center gap-1.5">
                Scroll <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </span>
            </div>
            <ol
              className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto sm:scroll-px-8 lg:scroll-px-0 px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
              tabIndex={0}
              aria-label="SafeSafar driver app screens"
            >
              {screens.map((s, i) => (
                <li key={s.label} className="w-[190px] shrink-0 snap-start sm:w-[210px]">
                  <Shot shot={s} dark sizes="210px" />
                  <p className="mt-4 flex gap-2 text-sm">
                    <span className="font-mono text-lime">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-white/80">{s.label}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Web design */}
        <div className="mt-20 grid gap-10 border-t border-dark-line pt-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-dark-muted">Case study · {web.index}</p>
            <h3 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em]">{web.title}</h3>
            <p className="mt-4 leading-relaxed text-white/70">{web.description[0]}</p>
            <Link
              href={`/work/${web.slug}`}
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition-colors hover:border-lime hover:text-lime"
            >
              View web design
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-[1fr_auto] items-end gap-5 lg:col-span-8">
            <Shot shot={web.gallery[0]} dark sizes="(min-width: 1024px) 50vw, 80vw" />
            <div className="w-[110px] sm:w-[140px]">
              <Shot shot={web.gallery[3]} dark sizes="140px" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
