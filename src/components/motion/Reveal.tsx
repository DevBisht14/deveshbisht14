"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;


export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Comp>
  );
}

/**
 * Text reveal: each line slides up from behind a mask.
 * `onMount` plays immediately (hero); otherwise it plays when scrolled into view.
 */
export function LineReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
  onMount = false,
  renderLine,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  onMount?: boolean;
  renderLine?: (line: string, i: number) => React.ReactNode;
}) {
  // The trigger sits on the visible wrapper (not on the clipped lines), so lines
  // that wrap or start fully hidden still animate reliably.
  const trigger = onMount
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <motion.span className={`block ${className ?? ""}`} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span key={line + i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            variants={{
              hidden: { y: "105%" },
              show: { y: "0%", transition: { duration: 1, ease, delay: delay + i * stagger } },
            }}
          >
            {renderLine ? renderLine(line, i) : line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
