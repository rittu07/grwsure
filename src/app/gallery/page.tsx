import GalleryClient from "./GalleryClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Photo & Video Gallery",
  description:
    "Photos and videos from HappyMinds school workshops and classroom sessions.",
  path: "/gallery",
  noindex: true, // remove once mediaItems has photos, and add /gallery to sitemap.ts
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Gallery", path: "/gallery" }])} />
      <GalleryClient />
    </>
  );
}
