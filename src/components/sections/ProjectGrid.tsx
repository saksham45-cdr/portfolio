import Container from "@/components/layout/Container";
import ProjectCard from "@/components/ui/ProjectCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { PROJECTS } from "@/lib/projects";

export default function ProjectGrid() {
  const sorted = [...PROJECTS].sort((a, b) => a.order - b.order);

  return (
    <section id="projects" className="py-24 md:py-32">
      <Container>
        <ScrollReveal>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Projects
          </h2>
        </ScrollReveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {sorted.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 0.1}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
