import type { Project } from "@/types/project";

export const PROJECTS: Project[] = [
  {
    slug: "vibecalendar",
    title: "VibeCalendar",
    subtitle: "Habit tracker",
    description:
      "A minimal, fast habit tracker with streaks, analytics, and a calendar-first view. Built for daily consistency without the noise.",
    longDescription:
      "VibeCalendar is a personal habit tracking app designed around one idea: showing up daily should feel good. The calendar is the hero — you see your entire month at a glance, habit by habit, with streak badges that reward consistency.\n\nUnder the hood it's built for speed: optimistic UI updates so toggling a habit feels instant, memoized components to prevent unnecessary re-renders, and a Supabase backend that handles auth and data without any server overhead.\n\nFeatures include per-habit analytics (streak length, 30-day completion rate), an AI insight card, anonymous guest mode for trying the app without signing up, and Doodh ka Hisaab — a bonus daily milk tracker with billing calculations built for a specific household use case.\n\nAuth flows are polished but stable: loading states with spinners, hover/tap micro-interactions via Framer Motion, and carefully decoupled animations that never block navigation or async calls.",
    thumbnail: "/images/vibecalendar-thumbnail.jpg",
    images: [
      "/images/vibe-1.png",
      "/images/vibe-2.png",
      "/images/vibe-3.png",
      "/images/vibe-4.png",
      "/images/vibe-5.png",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Framer Motion",
      "React",
      "TailwindCSS",
    ],
    stack: "Next.js · Supabase · Framer",
    year: "2025",
    kind: "calendar",
    liveUrl: "https://vibehabitsnew.vercel.app/",
    role: "Solo build — designed, developed, and deployed end to end.",
    challenge:
      "The trickiest part wasn't the calendar or the streaks — it was getting the animations to never break the app. Login morphing buttons, cross-month streak calculations, and route transitions all had subtle async/lifecycle conflicts that looked fine in dev but failed in production. Debugging and stabilizing those edge cases was the real engineering work beneath what looks like a simple habit tracker.",
    featured: true,
    order: 1,
  },
  {
    slug: "hotel-iq",
    title: "HotelIQ",
    subtitle: "Enrichment + research assistant",
    description:
      "AI-powered SaaS that enriches hotel data with ratings, rooms, facilities and transit — then lets you query it in natural language.",
    longDescription:
      "HotelIQ is a hotel data enrichment platform that automatically gathers and structures detailed information for thousands of hotels. It scrapes Booking.com for ratings and reviews, runs targeted web searches to extract room counts, connecting/family room availability, facilities, and nearby transit distances, then uses AI to generate concise, curated hotel summaries.\n\nAll enriched data is cached in a PostgreSQL database and served through a chatbot interface — type a query like \"family hotels in Barcelona\" and get a live, structured table of results with every data point surfaced cleanly.",
    thumbnail: "/images/hotel-iq-thumbnail.png",
    images: ["/images/hotel-1.png"],
    tags: [
      "TypeScript",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Playwright",
      "Cheerio",
      "Groq",
      "Vercel",
    ],
    stack: "Node · Playwright · Groq",
    year: "2025",
    kind: "chat",
    liveUrl: "https://vit-saas-1.vercel.app/",
    role: "Solo build.",
    challenge:
      "Built the entire data pipeline from scratch — the hardest part was chaining four different APIs (Serper, SerpAPI, Playwright, Groq) reliably in sequence, where any one failure silently drops a hotel, and tuning the Groq prompts to extract structured room data from messy search snippets consistently.",
    featured: true,
    order: 2,
  },
];
