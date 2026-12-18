"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader, container } from "@/components/SectionHeader";
import { designProcess } from "@/content/site";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="process" className="bg-surface py-24 lg:py-36">
      <div className={container}>
        <SectionHeader index="06" eyebrow="Design process" title={["How I Approach", "Design."]} />

        <div ref={ref} className="relative mt-16 lg:mt-24">
          {/* Line that draws as you scroll (horizontal on desktop, vertical on mobile) */}
          <div aria-hidden className="absolute left-[27px] top-0 h-full w-px bg-line md:left-0 md:top-[27px] md:h-px md:w-full">
            <motion.div
              className="h-full w-full origin-top bg-ink md:hidden"
              style={{ scaleY: progress }}
            />
            <motion.div
              className="hidden h-full w-full origin-left bg-ink md:block"
              style={{ scaleX: progress }}
            />
          </div>

          <ol className="relative grid gap-12 md:grid-cols-4 md:gap-8">
            {designProcess.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.12} className="group flex gap-6 md:block">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-ink bg-surface font-display text-sm font-bold transition-colors duration-500 group-hover:bg-lime">
                  0{i + 1}
                </span>
                <div className="md:mt-10">
                  <h3 className="display text-4xl">{step.title}</h3>
                  <p className="mt-4 max-w-[30ch] leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
