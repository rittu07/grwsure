import React from "react";
import { notFound } from "next/navigation";
import { getProgramBySlug } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inter-School Competitions | Student Talent Festivals",
  description: "Coordinating positive, rubric-based talent showcases in public speaking, acting, reading comprehension, and storytelling across Southern schools.",
  keywords: [
    "Inter school competition Kanyakumari",
    "Storytelling festival school",
    "Public speaking tournament",
    "School talent show Tamil Nadu",
    "Cooperative arts competition"
  ],
  alternates: {
    canonical: "/happyminds/programs/inter-school-competition/",
  }
};

export default async function Page() {
  const program = await getProgramBySlug("inter-school-competition");

  if (!program) {
    notFound();
  }

  return <ProgramDetailsPage program={program} />;
}
