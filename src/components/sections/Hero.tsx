"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { LineReveal } from "@/components/motion/Reveal";
import { container } from "@/components/SectionHeader";
import { hero, profile } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

/** Figma-style selection box with corner handles and a spec label. */
function Selected({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -inset-x-[0.08em] -bottom-[0.02em] top-[0.06em] border border-ink"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease, delay: 1.15 }}
      >
        {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-left-[5px] -bottom-[5px]", "-right-[5px] -bottom-[5px]"].map((p) => (
          <span key={p} className={`absolute h-[9px] w-[9px] border border-ink bg-surface ${p}`} />
        ))}
        <span className="absolute -top-7 left-[-1px] whitespace-nowrap rounded-[3px] bg-lime px-2 py-0.5 font-sans text-[11px] font-semibold normal-case tracking-normal text-ink">
          {label}
        </span>
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const swatchY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
      {/* Subtle animated background */}
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]"
      />

      <div className={`${container} relative`}>
        <motion.div
          className="flex flex-wrap items-center justify-between gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <p className="eyebrow flex items-center gap-3 text-ink">
            <span className="h-px w-8 bg-ink" aria-hidden />
            {hero.label}
          </p>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-90 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7bc400]" />
            </span>
            {profile.availability}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1fr_minmax(260px,320px)] lg:gap-10">
          <div className="relative">
            <h1 className="display text-[clamp(3.1rem,7.6vw,7.4rem)]">
              <LineReveal
                onMount
                delay={0.15}
                stagger={0.1}
                lines={hero.lines}
                renderLine={(line, i) =>
                  i === 1 ? (
                    <Selected label="H1 · Space Grotesk Bold">{line}</Selected>
                  ) : i === 3 ? (
                    <span>
                      {line.replace(".", "")}
                      <span className="text-[#7bc400]">.</span>
                    </span>
                  ) : (
                    line
                  )
                }
              />
            </h1>

            {/* Pen-tool curve drawing itself, with anchor points */}
            <svg
              aria-hidden
              viewBox="0 0 220 90"
              className="pointer-events-none absolute right-[4%] top-[6%] hidden w-[min(18vw,220px)] text-ink md:block"
            >
              <motion.path
                d="M6 78 C 60 78, 70 12, 120 12 S 196 60, 214 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease, delay: 0.9 }}
              />
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}>
                <line x1="120" y1="12" x2="84" y2="12" stroke="currentColor" strokeWidth="0.8" />
                <line x1="120" y1="12" x2="156" y2="12" stroke="currentColor" strokeWidth="0.8" />
                <circle cx="84" cy="12" r="2.6" fill="currentColor" />
                <circle cx="156" cy="12" r="2.6" fill="currentColor" />
                <rect x="2" y="74" width="8" height="8" fill="#fff" stroke="currentColor" />
                <rect x="116" y="8" width="8" height="8" fill="#c5ff4a" stroke="currentColor" />
                <rect x="210" y="6" width="8" height="8" fill="#fff" stroke="currentColor" />
              </motion.g>
            </svg>
          </div>

          {/* Portrait placeholder */}
          <motion.div
            className="relative mx-auto w-full max-w-[250px] sm:max-w-[320px] lg:mx-0 lg:mt-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.5 }}
          >
            <div className="crop text-ink/40">
              <motion.div style={{ y: portraitY }} className="ph relative aspect-[4/5] overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-ink/50">
                  <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <circle cx="32" cy="24" r="11" />
                    <path d="M12 56c2-11 10-17 20-17s18 6 20 17" />
                  </svg>
                  <span className="eyebrow !text-[0.65rem]">Portrait placeholder</span>
                </div>
              </motion.div>
            </div>
            <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-muted">
              <span>{profile.coordinates}</span>
              <span>4 : 5</span>
            </div>

            {/* Floating colour swatch */}
            <motion.div
              style={{ y: swatchY }}
              className="absolute -left-10 bottom-16 hidden w-32 rounded-lg border border-line bg-surface p-2 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.4)] sm:block"
              initial={{ opacity: 0, rotate: -8 }}
              animate={{ opacity: 1, rotate: -6 }}
              transition={{ duration: 0.9, ease, delay: 1.3 }}
            >
              <div className="h-12 rounded bg-lime" />
              <div className="mt-2 flex justify-between text-[10px] font-medium">
                <span>Accent</span>
                <span className="font-mono text-muted">#C5FF4A</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 grid gap-8 border-t border-line pt-8 lg:mt-16 lg:grid-cols-12 lg:items-end"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.8 }}
        >
          <p className="max-w-md text-lg leading-relaxed text-ink/80 lg:col-span-5">{hero.supporting}</p>
          <p className="flex items-center gap-2 text-sm text-muted lg:col-span-3">
            <MapPin className="h-4 w-4 text-ink" aria-hidden />
            Based in {profile.shortLocation}.
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bg transition-colors hover:bg-lime hover:text-ink"
            >
              Explore My Work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-ink"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="mt-12 hidden items-center gap-3 text-xs font-medium text-muted lg:inline-flex"
          aria-label="Scroll to About"
        >
          <span className="relative h-9 w-5 rounded-full border border-ink/30" aria-hidden>
            <motion.span
              className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-ink"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
