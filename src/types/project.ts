export type ProjectKind = "calendar" | "chat" | "dashboard" | "default";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  stack: string;
  year: string;
  kind: ProjectKind;
  liveUrl?: string;
  repoUrl?: string;
  role?: string;
  challenge?: string;
  featured: boolean;
  order: number;
}
