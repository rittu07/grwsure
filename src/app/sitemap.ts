import { MetadataRoute } from "next";
import { getPrograms, getBlogPosts } from "@/utils/sanity.client";
import { isoDate, pageUrl } from "@/utils/seo";

// /gallery and /resources are left out while they are noindex (no real content yet).
const corePaths = [
  "/",
  "/programs",
  "/partnership",
  "/locations/kanyakumari",
  "/about",
  "/team",
  "/impact",
  "/testimonials",
  "/events",
  "/blog",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programs, posts] = await Promise.all([getPrograms(), getBlogPosts()]);

  // lastModified is only given where a real date is known.
  return [
    ...corePaths.map((path) => ({ url: pageUrl(path) })),
    ...programs.map((p) => ({ url: pageUrl(`/programs/${p.slug}`) })),
    ...posts.map((p) => ({ url: pageUrl(`/blog/${p.slug}`), lastModified: isoDate(p.updated ?? p.date) })),
  ];
}
