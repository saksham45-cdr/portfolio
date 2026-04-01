import type { Metadata } from "next";

import Contact from "@/components/sections/Contact";
import { SITE_METADATA } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Contact — ${SITE_METADATA.title}`,
  description: `Get in touch with ${SITE_METADATA.author}.`,
};

export default function ContactPage() {
  return (
    <main className="pt-16">
      <Contact />
    </main>
  );
}
