import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader, container } from "@/components/SectionHeader";
import { Shot } from "@/components/Shot";
import { getProject, graphicWall } from "@/content/projects";

export default function GraphicWork() {
  const krisha = getProject("krisha-organic")!;
  const collection = getProject("graphic-design-collection")!;

  return (
    <section id="graphic" className="bg-surface py-24 lg:py-36">
      <div className={container}>
        <SectionHeader
          index="04"
          eyebrow="Graphic design work"
          title={["Graphic", "Design Work."]}
          aside={
            <div className="flex flex-col gap-2 md:items-end">
              {[krisha, collection].map((p) => (
                <Link key={p.slug} href={`/work/${p.slug}`} className="group inline-flex items-center gap-2 text-sm font-medium">
                  <span className="link-u">{p.title}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
                </Link>
              ))}
            </div>
          }
        />

        <div className="mt-16 columns-1 gap-5 sm:columns-2 lg:mt-24 lg:columns-3 [&>*]:mb-5">
          {graphicWall.map((s, i) => (
            <Reveal key={s.label} delay={(i % 3) * 0.08} className="group break-inside-avoid">
              <figure>
                <div className="overflow-hidden rounded-xl">
                  <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <Shot shot={s} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  </div>
                </div>
                <figcaption className="mt-3 flex items-center justify-between text-sm">
                  <span>{s.label}</span>
                  <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
