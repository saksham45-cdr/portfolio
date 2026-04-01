import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/types/project";
import Tag from "@/components/ui/Tag";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block overflow-hidden rounded-sm border border-[var(--border)] transition-colors duration-200 hover:border-[var(--text-secondary)]"
      aria-label={`View ${project.title} project`}
    >
      <article>
        <div className="relative aspect-video overflow-hidden bg-[var(--bg-secondary)]">
          {project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 transition-transform duration-200 group-hover:scale-[1.03]" />
          )}
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="text-sm font-medium text-white">
              View Project →
            </span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-medium tracking-tight">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" role="list">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Link>
  );
}
