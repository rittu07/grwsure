import { programsData as staticPrograms, Program } from "@/data/programs";
import { eventsData as staticEvents, EventItem } from "@/data/events";
import { blogPosts as staticPosts, BlogPost } from "@/data/blog";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
  if (typeof source === "string") return source;
  if (source && typeof source === "object" && "asset" in source) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const asset = (source as any).asset;
    if (asset && typeof asset === "object" && "url" in asset) {
      return asset.url;
    }
  }
  return "";
}

// Static client query fallbacks returning typed data directly
export async function getPrograms(): Promise<Program[]> {
  return staticPrograms;
}

export async function getProgramBySlug(slug: string): Promise<Program | null> {
  return staticPrograms.find((p) => p.slug === slug) || null;
}

export async function getEvents(): Promise<EventItem[]> {
  return staticEvents;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return staticPosts;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return staticPosts.find((p) => p.slug === slug) || null;
}
