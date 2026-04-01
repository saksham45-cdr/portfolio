import type { Metadata } from "next";

import About from "@/components/sections/About";
import { SITE_METADATA } from "@/lib/constants";

export const metadata: Metadata = {
  title: `About — ${SITE_METADATA.title}`,
  description: `Background and skills of ${SITE_METADATA.author}.`,
};

export default function AboutPage() {
  return (
    <main className="pt-16">
      <About />
    </main>
  );
}
