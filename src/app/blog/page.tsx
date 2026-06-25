import React from "react";
import { getBlogPosts } from "@/utils/sanity.client";
import BlogClient from "./BlogClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HappyMinds IN | Pedagogical Insights & Parenting Resources",
  description: "Read expert articles on student public speaking, critical reading clubs, positive parenting, and modern active-learning pedagogies.",
  alternates: {
    canonical: "/happyminds/blog/",
  },
};

export default async function Page() {
  const posts = await getBlogPosts();
  return <BlogClient blogPosts={posts} />;
}
