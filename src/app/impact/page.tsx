import ImpactClient from "./ImpactClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "How We Measure Student Progress",
  description:
    "How HappyMinds tracks student growth in communication, reading and confidence: baseline assessment, continuous observation and reports for schools.",
  path: "/impact",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Impact", path: "/impact" }])} />
      <ImpactClient />
    </>
  );
}
