import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Container from "@/components/layout/Container";
import Tag from "@/components/ui/Tag";
import { PROJECTS } from "@/lib/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

// Pre-render every known project at build time.
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Saksham Kumar`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const paragraphs = project.longDescription.split("\n\n").filter(Boolean);

  return (
    <main className="pt-24 pb-32">
      <Container>

        {/* Back link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M9 1L3 7L9 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All projects
        </Link>

        {/* Title + meta */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-16">
          <div className="md:col-span-2">
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {project.description}
            </p>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-sm border border-[var(--border)] px-4 py-2.5 text-sm text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--text-secondary)]"
              >
                View live site
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
          </div>

          {/* Side meta */}
          <aside className="flex flex-col gap-6 text-sm">
            {project.role && (
              <div>
                <span className="block text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  Role
                </span>
                <p className="mt-1.5 text-[var(--text-primary)]">{project.role}</p>
              </div>
            )}
            <div>
              <span className="block text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                Stack
              </span>
              <ul className="mt-2.5 flex flex-wrap gap-2" role="list">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Hero image */}
        <div className="mt-12 overflow-hidden rounded-sm border border-[var(--border)]">
          <div className="relative aspect-video w-full bg-[var(--bg-secondary)]">
            {project.thumbnail && (
              <Image
                src={project.thumbnail}
                alt={`${project.title} — overview`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 90vw"
                className="object-cover"
              />
            )}
          </div>
        </div>

        {/* Long description */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-16">
          <div>
            <span className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Overview
            </span>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-[var(--text-secondary)] md:col-span-2">
            {paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        {/* Key challenge */}
        {project.challenge && (
          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-16">
            <div>
              <span className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                Key challenge
              </span>
            </div>
            <div className="md:col-span-2">
              <blockquote className="border-l-2 border-[var(--accent)] pl-5 text-base leading-relaxed text-[var(--text-primary)]">
                {project.challenge}
              </blockquote>
            </div>
          </div>
        )}

        {/* Screenshot gallery */}
        {project.images.length > 0 && (
          <div className="mt-16">
            <span className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Screenshots
            </span>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.images.map((src, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--bg-secondary)]"
                >
                  <div className="relative aspect-video w-full">
                    <Image
                      src={src}
                      alt={`${project.title} screenshot ${i + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer nav */}
        <div className="mt-20 flex items-center justify-between border-t border-[var(--border)] pt-8">
          <Link
            href="/projects"
            className="text-sm text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            ← Back to projects
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              View live site →
            </a>
          )}
        </div>

      </Container>
    </main>
  );
}
