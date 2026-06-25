import React from "react";
import { notFound } from "next/navigation";
import { getProgramBySlug, getPrograms } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import type { Metadata } from "next";

interface RouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const programs = await getPrograms();
  return programs.map((prog) => ({
    slug: prog.slug,
  }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);
  if (!program) return {};

  return {
    title: `${program.title} | Student Development Program`,
    description: program.shortDescription,
    alternates: {
      canonical: `/happyminds/programs/${slug}/`,
    },
  };
}

export default async function Page({ params }: RouteProps) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  return <ProgramDetailsPage program={program} />;
}
