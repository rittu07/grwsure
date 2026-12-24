import React from "react";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getBlogPosts, getPrograms } from "@/utils/sanity.client";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import CTABanner from "@/components/CTABanner";
import JsonLd from "@/components/JsonLd";
import ArticleBody from "@/components/ArticleBody";
import RelatedLinks from "@/components/RelatedLinks";
import { articleSchema, breadcrumbSchema, isoDate, pageMetadata } from "@/utils/seo";
import type { Metadata } from "next";

interface RouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};

  return pageMetadata({
    title: post.title,
    // Long headlines would be cut off in results if the brand were appended.
    absoluteTitle: post.title.length > 45,
    description: post.excerpt,
    path: `/blog/${slug}`,
    image: { url: post.image, alt: post.title },
    article: { publishedTime: isoDate(post.date), authors: [post.author], tags: post.tags },
  });
}

export default async function Page({ params }: RouteProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [posts, programs] = await Promise.all([getBlogPosts(), getPrograms()]);
  const relatedPrograms = programs.filter((p) => p.relatedPosts.includes(slug));
  const relatedPosts = posts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 3);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-left space-y-10">
      
      {/* Schema */}
      <JsonLd data={articleSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ])}
      />

      {/* Navigation */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Link href="/blog" className="hover:text-primary transition-colors flex items-center gap-1">
          <ArrowLeft size={12} />
          <span>Back to Blog</span>
        </Link>
        <span>/</span>
        <span className="text-slate-900 font-semibold">{post.category}</span>
      </div>

      {/* Header Info */}
      <header className="space-y-4">
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
          {post.category}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-950 leading-tight font-poppins">
          {post.title}
        </h1>

        {/* Metas */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2 border-b border-slate-100 pb-4">
          <span className="flex items-center gap-1"><Calendar size={13} /> <time dateTime={isoDate(post.date)}>{post.date}</time></span>
          {post.updated && (
            <span>Updated <time dateTime={isoDate(post.updated)}>{post.updated}</time></span>
          )}
          <span className="flex items-center gap-1"><Clock size={13} /> {post.readTime}</span>
          <span className="flex items-center gap-1"><User size={13} /> Written by {post.author}</span>
        </div>
      </header>

      {/* Featured Image */}
      {post.image && (
        <div className="w-full aspect-video rounded-3xl overflow-hidden shadow-md bg-slate-50">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="border-l-4 border-primary bg-slate-50 rounded-r-2xl p-5">
        <p className="text-xs font-bold text-primary-dark uppercase tracking-wider">In short</p>
        <p className="text-sm md:text-base text-slate-800 leading-relaxed mt-2">{post.summary}</p>
      </div>

      <ArticleBody content={post.content} />

      <RelatedLinks
        title="Programs for Your School"
        links={relatedPrograms.map((p) => ({ href: `/programs/${p.slug}`, title: p.title, desc: p.tagline }))}
      />
      <RelatedLinks
        title="Keep Reading"
        links={relatedPosts.map((p) => ({ href: `/blog/${p.slug}`, title: p.title, desc: p.excerpt }))}
      />

      {/* CTA */}
      <div className="pt-10">
        <CTABanner />
      </div>

    </article>
  );
}
