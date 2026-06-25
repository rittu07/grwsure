import React from "react";
import { notFound } from "next/navigation";
import { getProgramBySlug } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Teacher Workshops | Pedagogical Professional Development",
  description: "Empowering educators with active learning methods, Socratic questioning strategies, constructive classroom management, and teacher wellness.",
  keywords: [
    "Teacher training Kanyakumari",
    "Professional development teachers",
    "Active learning pedagogy",
    "Classroom management guidelines",
    "NEP 2020 Teacher training"
  ],
  alternates: {
    canonical: "/happyminds/programs/teacher-workshops/",
  }
};

export default async function Page() {
  const program = await getProgramBySlug("teacher-workshops");

  if (!program) {
    notFound();
  }

  return <ProgramDetailsPage program={program} />;
}
