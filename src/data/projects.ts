import type { TechId } from "./techs";

export type ProjectSlide =
  | string
  | { src: string; alt?: string; caption?: string };

export interface Project {
  /** Card and modal heading. The IDE comment (e.g. "// meneses-one-stop") is derived from this. */
  title: string;
  description: string;
  /** Used by the sidebar filters. The first one is shown as the badge on the card. */
  tech: TechId[];
  /** Screenshots or snippet images (first item = card cover; 2+ = modal slideshow). */
  images?: ProjectSlide[];
  /** Optional modal footer buttons (omit both for placeholders). */
  repoHref?: string;
  liveHref?: string;
  /** Hue (0-360) of the placeholder cover used when there are no images. */
  hue?: number;
}

/**
 * Add a new project by adding an object to this array. That's it:
 * the card, the numbering, the filters, and the modal all update automatically.
 */
export const projects: Project[] = [
  {
    title: "Meneses One-Stop",
    description: "A student facing web service for Bulacan State University - Meneses Campus.",
    tech: ["Next.js", "Tailwind CSS", "Supabase", "PostgreSQL"],
    repoHref: "https://github.com/arcilla-dev/meneses-one-stop",
    liveHref: "https://meneses-one-stop.vercel.app/",
    images: [
      "/project-1/Meneses-One-Stop.png", 
      "/project-1/Login-Page.png", 
      "/project-1/Landing-Page.png",
    ],
  },
  {
    title: "My Personal Portfolio",
    description: "My personal portfolio built with Astro.",
    tech: ["Astro", "Tailwind CSS"],
    liveHref: "https://arcilladev.vercel.app/",
    images: ["/my-portfolio.png"],
  },
  {
    title: "Placeholder 1",
    description: "Placeholder for unbuilt projects",
    tech: ["React"],
    hue: 350,
  },
  {
    title: "Placeholder 2",
    description: "Another placeholder",
    tech: ["React"],
    hue: 290,
  },
  {
    title: "Placeholder 3",
    description: "Yet another placeholder",
    tech: ["React"],
    hue: 190,
  },
  {
    title: "Placeholder 4",
    description: "Placeholder final",
    tech: ["React"],
    hue: 100,
  },
];