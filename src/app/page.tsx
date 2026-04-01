import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import ProjectGrid from "@/components/sections/ProjectGrid";

export default function Page() {
  return (
    <main>
      <Hero />
      <ProjectGrid />
      <About />
      <Contact />
    </main>
  );
}
