import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import SelectedWorks from "@/components/sections/SelectedWorks";
import UiUxProjects from "@/components/sections/UiUxProjects";
import GraphicWork from "@/components/sections/GraphicWork";
import Skills from "@/components/sections/Skills";
import Process from "@/components/sections/Process";
import Education from "@/components/sections/Education";
import Philosophy from "@/components/sections/Philosophy";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <SelectedWorks />
        <UiUxProjects />
        <GraphicWork />
        <Skills />
        <Process />
        <Education />
        <Philosophy />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
