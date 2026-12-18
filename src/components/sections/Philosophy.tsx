"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { container } from "@/components/SectionHeader";
import { philosophy } from "@/content/site";

/** Each word brightens as the paragraph scrolls through the viewport. */
function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

export default function Philosophy() {
  const section = useRef<HTMLElement>(null);
  const para = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-12%", "6%"]);
  const { scrollYProgress: textProgress } = useScroll({ target: para, offset: ["start 85%", "end 45%"] });

  const words = philosophy.body.split(" ");

  return (
    <section id="philosophy" ref={section} className="on-dark relative overflow-hidden bg-dark py-28 text-bg lg:py-44">
      {/* Oversized background word */}
      <motion.p
        aria-hidden
        style={{ x: drift }}
        className="display pointer-events-none absolute -bottom-[0.12em] left-0 whitespace-nowrap text-[28vw] text-white/[0.035]"
      >
        Visual Logic
      </motion.p>

      {/* Construction lines */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-full w-px bg-white/[0.06]" />
        <div className="absolute left-0 top-1/3 h-px w-full bg-white/[0.06]" />
        <div className="absolute right-[12%] top-[18%] h-40 w-40 rounded-full border border-white/[0.08]" />
      </div>

      <div className={`${container} relative`}>
        <Reveal y={12}>
          <p className="eyebrow flex items-center gap-3 text-dark-muted">
            <span className="rounded-sm bg-lime px-1.5 py-0.5 text-ink">08</span>
            {philosophy.eyebrow}
          </p>
        </Reveal>

        <h2 className="display mt-8 text-[clamp(2.8rem,9vw,8.75rem)]">
          <LineReveal
            lines={philosophy.headline}
            stagger={0.14}
            renderLine={(line, i) => (i === 0 ? <span className="text-lime">{line}</span> : line)}
          />
        </h2>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-white">{philosophy.intro}</p>
          </Reveal>
          <div className="lg:col-span-8">
            <p ref={para} className="font-display text-[clamp(1.35rem,2.4vw,2.1rem)] font-medium leading-[1.35] tracking-[-0.02em]">
              {words.map((w, i) => (
                <Word key={i} word={w} progress={textProgress} range={[i / words.length, (i + 1) / words.length]} />
              ))}
            </p>
            <Reveal className="mt-12 border-l-2 border-lime pl-6">
              <p className="max-w-2xl text-lg leading-relaxed text-white/70">{philosophy.closing}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
