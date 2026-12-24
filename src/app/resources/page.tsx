import ResourcesClient from "./ResourcesClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "School Program Resources",
  description:
    "Brochures, sample curricula and parenting guides from HappyMinds.",
  path: "/resources",
  noindex: true, // remove once the downloads are real PDFs, and add /resources to sitemap.ts
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Resources", path: "/resources" }])} />
      <ResourcesClient />
    </>
  );
}
