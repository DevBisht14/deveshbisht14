import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader, container } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";

export default function SelectedWorks() {
  const [first, second, third, fourth] = projects;
  return (
    <section id="work" className="py-24 lg:py-36">
      <div className={container}>
        <SectionHeader
          index="02"
          eyebrow="Selected works"
          title={["Selected", "Works."]}
          aside={
            <p className="max-w-sm text-[15px] leading-relaxed text-muted md:ml-auto">
              Mobile apps, branding, print and web. Open any project for the full story, from the problem to the details.
            </p>
          }
        />

        <div className="mt-16 space-y-16 lg:mt-24 lg:space-y-24">
          {first && (
            <Reveal>
              <ProjectCard project={first} large />
            </Reveal>
          )}
          <div className="grid gap-16 md:grid-cols-2 md:gap-8 lg:gap-10">
            {second && (
              <Reveal>
                <ProjectCard project={second} />
              </Reveal>
            )}
            {third && (
              <Reveal delay={0.12} className="md:mt-24">
                <ProjectCard project={third} />
              </Reveal>
            )}
          </div>
          {fourth && (
            <Reveal>
              <ProjectCard project={fourth} large />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
