import { LineReveal, Reveal } from "@/components/motion/Reveal";

/** Eyebrow + large title used at the top of every section. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  aside,
  dark = false,
}: {
  index: string;
  eyebrow: string;
  title: string[];
  aside?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="grid gap-8 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <Reveal y={12}>
          <p className={`eyebrow flex items-center gap-3 ${dark ? "text-dark-muted" : "text-muted"}`}>
            <span className={`rounded-sm px-1.5 py-0.5 ${dark ? "bg-lime text-ink" : "bg-ink text-bg"}`}>{index}</span>
            {eyebrow}
          </p>
        </Reveal>
        <h2 className="display mt-6 text-[clamp(2.5rem,6.4vw,5.75rem)]">
          <LineReveal lines={title} />
        </h2>
      </div>
      {aside && (
        <Reveal className="md:col-span-4" delay={0.15}>
          {aside}
        </Reveal>
      )}
    </div>
  );
}

export const container = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";
