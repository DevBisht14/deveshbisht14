# Devesh Bisht — Portfolio

**Visual Logic: Designing with Intention.**
Next.js (App Router) · Tailwind CSS 4 · Motion (Framer Motion) · Lucide icons.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Edit your content (no design code needed)

| What | File |
| --- | --- |
| Name, titles, email, phone, location, socials, all section text, skills, tools, education | `src/content/site.ts` |
| Projects (SafeSafar, Krisha Organic, Graphic Collection, Web Design) and their images | `src/content/projects.ts` |

### Adding your real images

Every image is a labelled placeholder showing a suggested path. To replace one:

1. Put the file in `public/` at that path, e.g. `public/work/safesafar/onboarding.jpg`.
2. In `src/content/projects.ts`, add `src: "/work/safesafar/onboarding.jpg"` to that item.

Project covers work the same way (`cover.src`). The portrait and About placeholders are in
`src/components/sections/Hero.tsx` and `About.tsx`.

### Social links

In `src/content/site.ts` → `socials`. Dribbble is marked `placeholder: true` and shows "soon";
add your URL and set it to `false` when ready.

## Structure

```
src/
  app/            layout, home page, /work/[slug] project pages, page transition
  content/        site.ts, projects.ts  ← edit these
  components/
    sections/     Hero, About, SelectedWorks, UiUxProjects, GraphicWork,
                  Skills, Process, Education, Philosophy, Contact
    motion/       Reveal + LineReveal (scroll and text reveal animations)
    SiteHeader, SiteFooter, ProjectCard, Shot (image/placeholder), SectionHeader
```

The contact form opens the visitor's email app with the message filled in (no server needed).
To use a form service instead (Formspree, Resend…), change `onSubmit` in `Contact.tsx`.

All animations respect the visitor's "reduce motion" setting.
