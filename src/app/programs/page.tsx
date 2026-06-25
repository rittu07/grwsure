import React from "react";
import { getPrograms } from "@/utils/sanity.client";
import ProgramsClient from "./ProgramsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HappyMinds IN | Student Development & School Enrichment Programs",
  description: "Browse activity-based curriculum programs for school students, teachers, and parents in Kanyakumari and across Tamil Nadu.",
  alternates: {
    canonical: "/happyminds/programs/",
  },
};

export default async function Page() {
  const programs = await getPrograms();
  return <ProgramsClient programs={programs} />;
}
