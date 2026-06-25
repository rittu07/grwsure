import React from "react";
import { notFound } from "next/navigation";
import { getProgramBySlug } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "School Design Consultancy | Progressive Learning Spaces",
  description: "Space audits, layout optimizations, and design consulting to transform school corridors, libraries, and classrooms into accessible, engaging environments.",
  keywords: [
    "School space design consulting",
    "Modern classroom layout",
    "Library modernization schools",
    "Physical accessibility audit",
    "Experiential learning spaces"
  ],
  alternates: {
    canonical: "/happyminds/programs/school-design-consultancy/",
  }
};

export default async function Page() {
  const program = await getProgramBySlug("school-design-consultancy");

  if (!program) {
    notFound();
  }

  return <ProgramDetailsPage program={program} />;
}
