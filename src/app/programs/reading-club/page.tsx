import React from "react";
import { notFound } from "next/navigation";
import { getProgramBySlug } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reading Club | Building Reading Focus & Vocabulary",
  description: "Fostering lifelong reading habits, advanced reading comprehension, and Socratic books discussions for students in grades 3-8.",
  keywords: [
    "Reading Club Tamil Nadu",
    "Vocabulary building classes",
    "Childrens Book Discussion",
    "Active Reading Strategies",
    "Literature Circles School"
  ],
  alternates: {
    canonical: "/happyminds/programs/reading-club/",
  }
};

export default async function Page() {
  const program = await getProgramBySlug("reading-club");

  if (!program) {
    notFound();
  }

  return <ProgramDetailsPage program={program} />;
}
