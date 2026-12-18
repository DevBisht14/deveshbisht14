import { ArrowUp } from "lucide-react";
import { container } from "@/components/SectionHeader";
import { nav, profile, socials } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="on-dark overflow-hidden bg-dark pt-20 text-bg">
      <div className={container}>
        <div className="grid gap-12 border-b border-dark-line pb-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-display text-2xl font-medium leading-snug tracking-[-0.02em]">{profile.identity}</p>
            <p className="mt-3 text-dark-muted">{profile.titles.join(" | ")}</p>
            <p className="mt-1 text-dark-muted">Location: {profile.shortLocation}.</p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="eyebrow text-dark-muted">Navigate</p>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`/#${n.id}`} className="link-u hover:text-lime">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="eyebrow text-dark-muted">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  {s.placeholder ? (
                    <span className="text-dark-muted">{s.label} (soon)</span>
                  ) : (
                    <a href={s.href} target="_blank" rel="noreferrer" className="link-u hover:text-lime">{s.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-dark-muted">
          <p>© 2026 {profile.name}. All Rights Reserved.</p>
          <a
            href="#top"
            className="group inline-flex items-center gap-3 text-bg"
            aria-label="Back to top"
          >
            Back to top
            <span className="grid h-11 w-11 place-items-center rounded-full bg-lime text-ink transition-transform group-hover:-translate-y-1">
              <ArrowUp className="h-4 w-4" aria-hidden />
            </span>
          </a>
        </div>
      </div>

      <p
        aria-hidden
        className="display select-none whitespace-nowrap px-3 text-center text-[15.5vw] leading-[0.78] text-white"
      >
        Devesh Bisht
      </p>
    </footer>
  );
}
