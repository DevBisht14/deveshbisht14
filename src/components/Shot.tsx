import Image from "next/image";
import type { Frame, Shot as ShotType } from "@/content/projects";

const ratio: Record<Frame, string> = {
  phone: "aspect-[9/19]",
  desktop: "aspect-[16/10]",
  tablet: "aspect-[3/4]",
  print: "aspect-[5/7]",
  wide: "aspect-[16/10]",
  square: "aspect-square",
};

/**
 * One project image. Shows the real image when `src` is set; otherwise a labelled
 * placeholder in the right shape (phone, browser, print...) so layouts stay honest.
 */
export function Shot({
  shot,
  dark = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  zoom = true,
}: {
  shot: ShotType;
  dark?: boolean;
  sizes?: string;
  className?: string;
  zoom?: boolean;
}) {
  const isPhone = shot.frame === "phone";
  const isBrowser = shot.frame === "desktop";

  const inner = shot.src ? (
    <Image
      src={shot.src}
      alt={shot.label}
      fill
      sizes={sizes}
      className={`object-cover ${zoom ? "transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]" : ""}`}
    />
  ) : (
    <div className={`absolute inset-0 flex flex-col justify-end p-4 ${dark ? "ph-dark text-white/70" : "ph text-ink/60"}`}>
      <span className="eyebrow !text-[0.65rem] !tracking-[0.14em]">Image placeholder</span>
      <span className={`mt-1 text-sm font-medium ${dark ? "text-white/90" : "text-ink/80"}`}>{shot.label}</span>
      {shot.suggested && (
        <span className={`mt-1 truncate font-mono text-[10px] ${dark ? "text-white/40" : "text-ink/40"}`}>{shot.suggested}</span>
      )}
    </div>
  );

  if (isPhone) {
    return (
      <div
        className={`relative ${ratio.phone} overflow-hidden rounded-[2rem] border-[6px] ${
          dark ? "border-[#2a2a2a] bg-[#2a2a2a]" : "border-ink bg-ink"
        } shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ${className}`}
      >
        <div className="absolute inset-0 overflow-hidden rounded-[1.55rem]">{inner}</div>
        <span className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black/90" aria-hidden />
      </div>
    );
  }

  if (isBrowser) {
    return (
      <div className={`overflow-hidden rounded-xl border ${dark ? "border-dark-line bg-[#1f1f1f]" : "border-line bg-surface"} ${className}`}>
        <div className={`flex h-7 items-center gap-1.5 border-b px-3 ${dark ? "border-dark-line" : "border-line"}`} aria-hidden>
          <span className="h-2 w-2 rounded-full bg-current opacity-20" />
          <span className="h-2 w-2 rounded-full bg-current opacity-20" />
          <span className="h-2 w-2 rounded-full bg-current opacity-20" />
        </div>
        <div className={`relative ${ratio.desktop} overflow-hidden`}>{inner}</div>
      </div>
    );
  }

  return <div className={`relative ${ratio[shot.frame]} overflow-hidden ${className}`}>{inner}</div>;
}
