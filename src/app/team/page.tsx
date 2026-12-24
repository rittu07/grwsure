import TeamClient from "./TeamClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Our Communication & Language Trainers",
  description:
    "Meet the HappyMinds trainers: English language, storytelling, theatre, reading, Vedic maths and teacher training specialists working with schools.",
  path: "/team",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Our Team", path: "/team" }])} />
      <TeamClient />
    </>
  );
}
