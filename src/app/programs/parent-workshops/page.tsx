import React from "react";
import { notFound } from "next/navigation";
import { getProgramBySlug } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Parent Workshops | Positive Parenting & Screen Time Guides",
  description: "Interactive parent webinars and seminars addressing screen time agreements, positive discipline, exam stress support, and home reading focus.",
  keywords: [
    "Parent workshops Kanyakumari",
    "Positive parenting seminars",
    "Managing screen time kids",
    "Parent child communication",
    "Supporting board exam students"
  ],
  alternates: {
    canonical: "/happyminds/programs/parent-workshops/",
  }
};

export default async function Page() {
  const program = await getProgramBySlug("parent-workshops");

  if (!program) {
    notFound();
  }

  return <ProgramDetailsPage program={program} />;
}
