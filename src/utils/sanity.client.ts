import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { programsData as staticPrograms, Program } from "@/data/programs";
import { eventsData as staticEvents, EventItem } from "@/data/events";
import { blogPosts as staticPosts, BlogPost } from "@/data/blog";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder-id";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-03-11";

// Create client
export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Set to true to cache responses (great for production)
});

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}

// Check if sanity is configured
const isSanityConfigured = projectId !== "placeholder-id";

// GROQ Queries
export async function getPrograms(): Promise<Program[]> {
  if (!isSanityConfigured) {
    console.info("Sanity Project ID is placeholder. Falling back to static Programs data.");
    return staticPrograms;
  }
  try {
    const query = `*[_type == "program"] {
      "slug": slug.current,
      title,
      shortDescription,
      longDescription,
      grades,
      duration,
      frequency,
      methodology,
      features,
      outcomes,
      modules[] { title, desc },
      faqs[] { q, a }
    }`;
    const data = await sanityClient.fetch<Program[]>(query);
    if (!data || data.length === 0) return staticPrograms;
    return data;
  } catch (error) {
    console.error("Failed to fetch programs from Sanity, using fallback static data:", error);
    return staticPrograms;
  }
}

export async function getProgramBySlug(slug: string): Promise<Program | null> {
  if (!isSanityConfigured) {
    return staticPrograms.find((p) => p.slug === slug) || null;
  }
  try {
    const query = `*[_type == "program" && slug.current == $slug][0] {
      "slug": slug.current,
      title,
      shortDescription,
      longDescription,
      grades,
      duration,
      frequency,
      methodology,
      features,
      outcomes,
      modules[] { title, desc },
      faqs[] { q, a }
    }`;
    const data = await sanityClient.fetch<Program | null>(query, { slug });
    if (!data) return staticPrograms.find((p) => p.slug === slug) || null;
    return data;
  } catch (error) {
    console.error(`Failed to fetch program slug ${slug} from Sanity, using fallback static data:`, error);
    return staticPrograms.find((p) => p.slug === slug) || null;
  }
}

export async function getEvents(): Promise<EventItem[]> {
  if (!isSanityConfigured) {
    console.info("Sanity Project ID is placeholder. Falling back to static Events data.");
    return staticEvents;
  }
  try {
    const query = `*[_type == "event"] | order(isUpcoming desc, date asc) {
      "id": _id,
      title,
      date,
      time,
      venue,
      description,
      category,
      isUpcoming,
      registrationLimit
    }`;
    const data = await sanityClient.fetch<EventItem[]>(query);
    if (!data || data.length === 0) return staticEvents;
    return data;
  } catch (error) {
    console.error("Failed to fetch events from Sanity, using fallback static data:", error);
    return staticEvents;
  }
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!isSanityConfigured) {
    console.info("Sanity Project ID is placeholder. Falling back to static Blogs data.");
    return staticPosts;
  }
  try {
    const query = `*[_type == "post"] | order(_createdAt desc) {
      "slug": slug.current,
      title,
      category,
      author,
      date,
      readTime,
      excerpt,
      content,
      tags,
      "image": coalesce(image.asset->url, "")
    }`;
    const data = await sanityClient.fetch<BlogPost[]>(query);
    if (!data || data.length === 0) return staticPosts;
    return data;
  } catch (error) {
    console.error("Failed to fetch blog posts from Sanity, using fallback static data:", error);
    return staticPosts;
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!isSanityConfigured) {
    return staticPosts.find((p) => p.slug === slug) || null;
  }
  try {
    const query = `*[_type == "post" && slug.current == $slug][0] {
      "slug": slug.current,
      title,
      category,
      author,
      date,
      readTime,
      excerpt,
      content,
      tags,
      "image": coalesce(image.asset->url, "")
    }`;
    const data = await sanityClient.fetch<BlogPost | null>(query, { slug });
    if (!data) return staticPosts.find((p) => p.slug === slug) || null;
    return data;
  } catch (error) {
    console.error(`Failed to fetch blog post slug ${slug} from Sanity, using fallback static data:`, error);
    return staticPosts.find((p) => p.slug === slug) || null;
  }
}
