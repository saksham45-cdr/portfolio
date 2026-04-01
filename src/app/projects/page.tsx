import type { Metadata } from "next";

import ProjectGrid from "@/components/sections/ProjectGrid";
import { SITE_METADATA } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Projects — ${SITE_METADATA.title}`,
  description: "A selection of projects I have built.",
};

export default function ProjectsPage() {
  return (
    <main className="pt-16">
      <ProjectGrid />
    </main>
  );
}
