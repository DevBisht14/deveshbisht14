import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { container } from "@/components/SectionHeader";
import { ProjectCover } from "@/components/ProjectCard";
import { Shot } from "@/components/Shot";
import { getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.short };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === slug);
  const next = projects[(i + 1) % projects.length];
  const phones = project.gallery.filter((s) => s.frame === "phone");
  const others = project.gallery.filter((s) => s.frame !== "phone");

  return (
    <>
      <SiteHeader />
      <main className="pt-28 lg:pt-36">
        <div className={container}>
          <Link href="/#work" className="group inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
            All work
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="rounded-sm bg-ink px-1.5 py-0.5 font-display text-xs font-bold text-bg">{project.index}</span>
            {project.categories.map((c) => (
              <span key={c} className="rounded-full border border-line px-3 py-1 text-xs text-ink/70">{c}</span>
            ))}
          </div>
          <h1 className="display mt-6 text-[clamp(3.2rem,11vw,10rem)]">
            <LineReveal onMount lines={[project.title]} />
          </h1>
          <Reveal>
            <p className="mt-8 max-w-3xl font-display text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-snug tracking-[-0.02em]">
              {project.short}
            </p>
          </Reveal>
        </div>

        <Reveal className={`${container} mt-14 lg:mt-20`}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] sm:aspect-[16/8]">
            <ProjectCover project={project} large />
          </div>
        </Reveal>

        <section className={`${container} mt-20 grid gap-14 lg:mt-28 lg:grid-cols-12 lg:gap-10`}>
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-muted">Overview</p>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/80">
              {project.description.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
            <div className="mt-10 rounded-2xl bg-ink p-6 text-bg">
              <p className="eyebrow text-lime">Design focus</p>
              <p className="mt-3 font-display text-xl font-medium leading-snug">{project.focus}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <p className="eyebrow text-muted">{project.contributionsTitle}</p>
            <ol className="mt-5 border-t border-ink">
              {project.contributions.map((c, n) => (
                <li key={c} className="flex items-baseline gap-6 border-b border-line py-4">
                  <span className="font-mono text-xs text-muted">{String(n + 1).padStart(2, "0")}</span>
                  <span className="font-display text-xl font-medium tracking-[-0.01em]">{c}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        {phones.length > 0 && (
          <section className="mt-24 bg-dark py-20 text-bg lg:mt-32 lg:py-28">
            <div className={container}>
              <p className="eyebrow text-dark-muted">Screens</p>
              <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
                {phones.map((s, n) => (
                  <Reveal as="li" key={s.label} delay={(n % 4) * 0.06}>
                    <Shot shot={s} dark sizes="(min-width: 1024px) 25vw, 50vw" />
                    <p className="mt-4 text-sm text-white/80">
                      <span className="mr-2 font-mono text-lime">{String(n + 1).padStart(2, "0")}</span>
                      {s.label}
                    </p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        )}

        {others.length > 0 && (
          <section className={`${container} mt-24 lg:mt-32`}>
            <p className="eyebrow text-muted">Gallery</p>
            <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
              {others.map((s, n) => (
                <Reveal as="li" key={s.label} delay={(n % 2) * 0.08} className={s.frame === "wide" || s.frame === "desktop" ? "md:col-span-2" : ""}>
                  <figure className="group">
                    <div className="overflow-hidden rounded-xl">
                      <Shot shot={s} sizes="(min-width: 768px) 50vw, 100vw" />
                    </div>
                    <figcaption className="mt-3 text-sm text-muted">{s.label}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>
          </section>
        )}

        <section className={`${container} my-24 lg:my-32`}>
          <Link href={`/work/${next.slug}`} className="group block border-t border-ink pt-8">
            <p className="eyebrow text-muted">Next project</p>
            <div className="mt-4 flex items-end justify-between gap-6">
              <span className="display text-[clamp(2.5rem,8vw,7rem)] transition-colors group-hover:text-ink/60">{next.title}</span>
              <span className="mb-2 grid h-16 w-16 shrink-0 place-items-center rounded-full bg-lime transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-6 w-6" aria-hidden />
              </span>
            </div>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
