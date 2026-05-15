import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import ProjectGrid from "@/components/sections/ProjectGrid";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProjectGrid />
      <About />
      <Marquee />
      <Contact />
    </main>
  );
}
