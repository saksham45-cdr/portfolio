import Container from "@/components/layout/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Tag from "@/components/ui/Tag";
import { SKILLS } from "@/lib/constants";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-16">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              About
            </span>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
              Background.
            </h2>
          </ScrollReveal>

          <ScrollReveal className="md:col-span-2" delay={0.15}>
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              <p>
                Developer focused on building products that are fast, focused,
                and useful. I work across the stack — Java and Python on the
                backend, JavaScript and TypeScript on the frontend — and I care
                about shipping things that actually work.
              </p>
              <p>
                Currently building at the intersection of AI and everyday
                utility. My projects tend to start as tools I wanted myself and
                grow into something worth sharing.
              </p>
            </div>

            <div className="mt-10">
              <span className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                Skills
              </span>
              <ul className="mt-4 flex flex-wrap gap-2" role="list">
                {SKILLS.map((skill) => (
                  <li key={skill}>
                    <Tag>{skill}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
