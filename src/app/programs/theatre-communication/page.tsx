import React from "react";
import { notFound } from "next/navigation";
import { getProgramBySlug } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Theatre & Confidence Building | Drama in Education",
  description: "Using improvisational theatre, scripts, monologues, and stage performance to build public speaking confidence and emotional intelligence.",
  keywords: [
    "Theatre in Education Tamil Nadu",
    "Drama Classes Kuzhithurai",
    "Stage Confidence Kids",
    "Acting Improvisation Children",
    "Emotional intelligence Drama"
  ],
  alternates: {
    canonical: "/happyminds/programs/theatre-communication/",
  }
};

export default async function Page() {
  const program = await getProgramBySlug("theatre-communication");

  if (!program) {
    notFound();
  }

  return <ProgramDetailsPage program={program} />;
}
