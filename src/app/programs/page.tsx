import React from "react";
import { getPrograms } from "@/utils/sanity.client";
import ProgramsClient from "./ProgramsClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata, programListSchema } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "School Enrichment & Life Skills Programs",
  description:
    "Explore HappyMinds programs for Grades 1–12: public speaking, storytelling, reading club, creative writing, theatre, plus teacher and parent workshops.",
  path: "/programs",
});

export default async function Page() {
  const programs = await getPrograms();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Programs", path: "/programs" }])} />
      <JsonLd data={programListSchema(programs)} />
      <ProgramsClient programs={programs} />
    </>
  );
}
