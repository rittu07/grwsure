import React from "react";
import { notFound } from "next/navigation";
import { getProgramBySlug } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Workshops | Leadership & Soft Skills Bootcamps",
  description: "High-energy training bootcamps for student council inductions, goal-setting, exam anxiety management, and time planning.",
  keywords: [
    "Student Leadership Bootcamp",
    "Soft Skills Training Kanyakumari",
    "Student council induction",
    "Goal setting workshops",
    "Managing exam stress"
  ],
  alternates: {
    canonical: "/happyminds/programs/student-workshops/",
  }
};

export default async function Page() {
  const program = await getProgramBySlug("student-workshops");

  if (!program) {
    notFound();
  }

  return <ProgramDetailsPage program={program} />;
}
