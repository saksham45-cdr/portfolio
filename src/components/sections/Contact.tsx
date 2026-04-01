import Container from "@/components/layout/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/constants";

const inputClass =
  "w-full rounded-sm border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] transition-colors duration-150 focus:border-[var(--text-secondary)]";

const labelClass =
  "mb-2 block text-xs uppercase tracking-wider text-[var(--text-secondary)]";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-16">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Contact
            </span>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
              Get in touch.
            </h2>
          </ScrollReveal>

          <ScrollReveal className="md:col-span-2" delay={0.15}>
            <form
              action={`mailto:${CONTACT_EMAIL}`}
              method="post"
              encType="text/plain"
              className="space-y-5"
            >
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="What are you working on?"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="rounded-sm bg-[var(--text-primary)] px-6 py-3 text-sm font-medium text-[var(--bg-primary)] transition-opacity duration-150 hover:opacity-80"
              >
                Send message
              </button>
            </form>

            <div className="mt-12">
              <span className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                Elsewhere
              </span>
              <ul className="mt-4 flex flex-wrap gap-6" role="list">
                {SOCIAL_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                    >
                      {label} →
                    </a>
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
