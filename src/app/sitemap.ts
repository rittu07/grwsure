import { MetadataRoute } from "next";
import { getPrograms, getBlogPosts } from "@/utils/sanity.client";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://grwsure.in/happyminds";

  // Core static paths
  const corePaths = [
    "",
    "/about",
    "/impact",
    "/team",
    "/testimonials",
    "/resources",
    "/programs",
    "/partnership",
    "/gallery",
    "/events",
    "/blog",
    "/contact",
    "/locations/kanyakumari"
  ];
  
  const staticUrls = corePaths.map((path) => ({
    url: `${baseUrl}${path}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  try {
    // Dynamic programs paths
    const programs = await getPrograms();
    const programUrls = programs.map((prog) => ({
      url: `${baseUrl}/programs/${prog.slug}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

    // Dynamic blog post paths
    const posts = await getBlogPosts();
    const blogUrls = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    return [...staticUrls, ...programUrls, ...blogUrls];
  } catch (error) {
    console.error("Failed to generate dynamic sitemap links, falling back to static urls:", error);
    return staticUrls;
  }
}
