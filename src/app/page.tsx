import { Hero } from "@/components/sections/hero";
import { AboutSkills } from "@/components/sections/about-skills";
import { Projects } from "@/components/sections/projects";
import { Timeline } from "@/components/sections/timeline";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="relative z-10">
      <Hero />
      <AboutSkills />
      <Projects />
      <Timeline />
      <Contact />
    </main>
  );
}
