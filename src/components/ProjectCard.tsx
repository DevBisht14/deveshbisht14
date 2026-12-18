import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

const tones = {
  dark: { bg: "bg-dark text-bg", sub: "text-white/50", grid: "ph-dark", chip: "bg-lime text-ink" },
  lime: { bg: "bg-lime text-ink", sub: "text-ink/60", grid: "", chip: "bg-ink text-lime" },
  paper: { bg: "bg-[#e9e6dd] text-ink", sub: "text-ink/50", grid: "ph", chip: "bg-ink text-bg" },
  white: { bg: "bg-surface text-ink border border-line", sub: "text-ink/50", grid: "ph", chip: "bg-lime text-ink" },
} as const;

/** Designed title cover shown until a real cover image is added. Not a fake screenshot. */
export function ProjectCover({ project, large = false }: { project: Project; large?: boolean }) {
  const t = tones[project.tone];
  if (project.cover.src) {
    return (
      <Image
        src={project.cover.src}
        alt={project.cover.label}
        fill
        sizes={large ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
        className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.04]"
      />
    );
  }
  return (
    <div
      className={`absolute inset-0 flex flex-col justify-between p-6 transition-transform duration-[1100ms] ease-out group-hover:scale-[1.03] sm:p-8 ${t.bg}`}
    >
      {t.grid && <div aria-hidden className={`absolute inset-0 opacity-60 ${t.grid}`} />}
      <div className="relative flex items-start justify-between gap-4">
        <span className={`rounded-sm px-2 py-1 font-display text-xs font-bold ${t.chip}`}>{project.index}</span>
        <span className={`text-right font-mono text-[10px] ${t.sub}`}>
          Cover placeholder
          <br />
          {project.cover.suggested}
        </span>
      </div>
      <p
        className={`display relative ${
          large ? "text-[clamp(3rem,10vw,9.5rem)]" : "text-[clamp(2.5rem,6vw,5rem)]"
        } leading-[0.86]`}
      >
        {project.title}
      </p>
    </div>
  );
}

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block" aria-label={`${project.title} — view project`}>
      <div className={`relative overflow-hidden rounded-[1.25rem] ${large ? "aspect-[4/5] sm:aspect-[16/8]" : "aspect-[4/5] sm:aspect-[5/4]"}`}>
        <ProjectCover project={project} large={large} />
        <span className="absolute bottom-5 right-5 inline-flex translate-y-2 items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View project <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{project.title}</h3>
          <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-muted">{project.short}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.categories.map((c) => (
              <li key={c} className="rounded-full border border-line px-3 py-1 text-xs text-ink/70">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime">
          <ArrowUpRight className="h-5 w-5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
