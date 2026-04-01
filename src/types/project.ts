export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  role?: string;
  challenge?: string;
  featured: boolean;
  order: number;
}
