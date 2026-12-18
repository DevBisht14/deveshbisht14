"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Mail, MapPin, Phone, Send } from "lucide-react";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { container } from "@/components/SectionHeader";
import { contact, profile, socials } from "@/content/site";

const field =
  "peer w-full border-b border-ink/20 bg-transparent pb-3 pt-6 text-lg outline-none transition-colors placeholder:text-transparent focus:border-ink";
const label =
  "pointer-events-none absolute left-0 top-6 text-lg text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-ink peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs";

export default function Contact() {
  const [sent, setSent] = useState(false);

  // No server needed: the form opens the visitor's email app with everything filled in.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "") || `Hello from ${name}`;
    const message = String(data.get("message") ?? "");
    const body = `${message}\n\n— ${name}\n${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="bg-surface py-24 lg:py-36">
      <div className={container}>
        <Reveal y={12}>
          <p className="eyebrow flex items-center gap-3 text-muted">
            <span className="rounded-sm bg-ink px-1.5 py-0.5 text-bg">09</span>
            Contact
          </p>
        </Reveal>
        <h2 className="display mt-6 text-[clamp(2.8rem,8.4vw,8rem)]">
          <LineReveal
            lines={contact.heading}
            stagger={0.12}
            renderLine={(line, i) =>
              i === 1 ? (
                <span>
                  Let&apos;s make it <span className="bg-lime px-[0.06em]">happen.</span>
                </span>
              ) : (
                line
              )
            }
          />
        </h2>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-ink/75">{contact.supporting}</p>

            <ul className="mt-12 space-y-5">
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-line"><Mail className="h-4 w-4" aria-hidden /></span>
                <a href={`mailto:${profile.email}`} className="link-u text-lg">{profile.email}</a>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-line"><Phone className="h-4 w-4" aria-hidden /></span>
                <a href={profile.phoneHref} className="link-u text-lg">{profile.phone}</a>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-line"><MapPin className="h-4 w-4" aria-hidden /></span>
                <span className="text-lg">{profile.location}</span>
              </li>
            </ul>

            <ul className="mt-12 flex flex-wrap gap-2">
              {socials.map((s) =>
                s.placeholder ? (
                  <li key={s.label}>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-ink/25 px-4 py-2 text-sm text-muted" title="Link coming soon">
                      {s.label} · soon
                    </span>
                  </li>
                ) : (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-bg"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" aria-hidden />
                    </a>
                  </li>
                ),
              )}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form onSubmit={onSubmit} className="rounded-[1.5rem] bg-bg p-6 sm:p-10">
              <div className="grid gap-8 sm:grid-cols-2">
                <div className="relative">
                  <input id="name" name="name" required autoComplete="name" placeholder="Name" className={field} />
                  <label htmlFor="name" className={label}>Your name</label>
                </div>
                <div className="relative">
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
                  <label htmlFor="email" className={label}>Email address</label>
                </div>
              </div>
              <div className="relative mt-8">
                <input id="subject" name="subject" placeholder="Subject" className={field} />
                <label htmlFor="subject" className={label}>Subject</label>
              </div>
              <div className="relative mt-8">
                <textarea id="message" name="message" required rows={5} placeholder="Message" className={`${field} resize-none`} />
                <label htmlFor="message" className={label}>Tell me about your project</label>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-muted" aria-live="polite">
                  {sent ? (
                    <span className="inline-flex items-center gap-1.5 text-ink">
                      <Check className="h-4 w-4" aria-hidden /> Your email app should open with the message ready.
                    </span>
                  ) : (
                    "Opens your email app with the message ready to send."
                  )}
                </p>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-bg transition-colors hover:bg-lime hover:text-ink"
                >
                  Send Message
                  <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
