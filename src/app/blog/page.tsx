import React from "react";
import { getBlogPosts } from "@/utils/sanity.client";
import BlogClient from "./BlogClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Blog: Communication, Reading & Parenting",
  description:
    "Practical articles for teachers and parents on public speaking, reading habits, life skills, NEP 2020, classroom activities and positive parenting.",
  path: "/blog",
});

export default async function Page() {
  const posts = await getBlogPosts();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Blog", path: "/blog" }])} />
      <BlogClient blogPosts={posts} />
    </>
  );
}
