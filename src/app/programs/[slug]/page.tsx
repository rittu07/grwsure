import React from "react";
import { notFound } from "next/navigation";
import { getBlogPosts, getProgramBySlug, getPrograms } from "@/utils/sanity.client";
import ProgramDetailsPage from "@/components/ProgramDetailsPage";
import { programGuides } from "@/data/programGuides";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import { breadcrumbSchema, pageMetadata, programSchema } from "@/utils/seo";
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

  return pageMetadata({
    title: program.seoTitle,
    description: program.seoDescription,
    path: `/programs/${slug}`,
  });
}

export default async function Page({ params }: RouteProps) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  const posts = await getBlogPosts();
  const related = posts.filter((p) => program.relatedPosts.includes(p.slug));

  return (
    <>
      <JsonLd data={programSchema(program)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Programs", path: "/programs" },
          { name: program.title, path: `/programs/${slug}` },
        ])}
      />
      <ProgramDetailsPage program={program} guide={programGuides[slug]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <RelatedLinks
          title="Related Articles"
          links={related.map((p) => ({ href: `/blog/${p.slug}`, title: p.title, desc: p.excerpt }))}
        />
      </div>
    </>
  );
}
