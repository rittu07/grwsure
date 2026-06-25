import React from "react";
import { notFound } from "next/navigation";
import { getProgramBySlug } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Story Carpet | Storytelling & Public Speaking for Kids",
  description: "Unlock children's imagination and public presence through storytelling courses, voice projection training, and body language workshops.",
  keywords: [
    "Story Carpet Kanyakumari",
    "Storytelling Classes",
    "Public Speaking Children",
    "Voice Modulation Workshops",
    "Creative Expression Kids"
  ],
  alternates: {
    canonical: "/happyminds/programs/story-carpet/",
  }
};

export default async function Page() {
  const program = await getProgramBySlug("story-carpet");

  if (!program) {
    notFound();
  }

  return <ProgramDetailsPage program={program} />;
}
