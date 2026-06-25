import React from "react";
import { notFound } from "next/navigation";
import { getProgramBySlug } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HappyMinds ChatCircle | Student Speaking & Dialogue Circles",
  description: "Activity-based communication and peer dialog sessions for grades 4-8. Building speech confidence, impromptu speaking skills, and Socratic listening skills.",
  keywords: [
    "HappyMinds ChatCircle",
    "Student Speaking Circle",
    "Public Speaking Kuzhithurai",
    "Activity-based Speaking",
    "Socratic Dialogue Kids"
  ],
  alternates: {
    canonical: "/happyminds/programs/chatcircle/",
  }
};

export default async function Page() {
  const program = await getProgramBySlug("chatcircle");

  if (!program) {
    notFound();
  }

  return <ProgramDetailsPage program={program} />;
}

