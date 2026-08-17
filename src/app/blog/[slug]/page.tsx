import React from "react";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getBlogPosts } from "@/utils/sanity.client";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import CTABanner from "@/components/CTABanner";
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

  return {
    title: `${post.title} | HappyMinds IN Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `/happyminds/blog/${slug}/`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.image ? [{ url: post.image }] : [],
    },
  };
}

export default async function Page({ params }: RouteProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Format paragraphs
  const paragraphs = post.content ? post.content.split("\n\n") : [];

  // Schema LD JSON object
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://grwsure.in/happyminds/blog/${post.slug}/`
    },
    "headline": post.title,
    "description": post.excerpt,
    "image": post.image,
    "datePublished": "2026-06-15T00:00:00+05:30", // Fallback standard iso
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "HappyMinds IN",
      "logo": {
        "@type": "ImageObject",
        "url": "https://grwsure.in/logo.jpeg"
      }
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-left space-y-10">
      
      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
          <span className="flex items-center gap-1"><Calendar size={13} /> {post.date}</span>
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
      <div className="text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed space-y-6 max-w-none prose prose-slate">
        {paragraphs.map((p, idx) => {
          // Check for header markdown
          if (p.startsWith("### ")) {
            return (
              <h3 key={idx} className="text-lg md:text-xl font-bold text-slate-950 mt-8 mb-4 font-poppins">
                {p.replace("### ", "")}
              </h3>
            );
          }

          // Check for bullet lists
          if (p.startsWith("* ") || p.startsWith("1. ") || p.includes("\n* ") || p.includes("\n1. ")) {
            const listItems = p.split("\n").filter((line) => line.trim().length > 0);
            let heading: string | null = null;
            let items: string[] = [];

            if (listItems.length > 0 && !listItems[0].startsWith("* ") && !/^\d+\.\s/.test(listItems[0])) {
              heading = listItems[0];
              items = listItems.slice(1);
            } else {
              items = listItems;
            }

            return (
              <div key={idx} className="space-y-3">
                {heading && <p className="font-semibold text-slate-950">{heading}</p>}
                <ul className="list-disc pl-5 space-y-2">
                  {items.map((item, iidx) => {
                    const cleanItem = item.replace(/^\*?\s*|\d+\.\s*/, "");
                    // Support bold inline markdown
                    const parts = cleanItem.split("**");
                    if (parts.length > 2) {
                      return (
                        <li key={iidx}>
                          {parts.map((part, pIdx) =>
                            pIdx % 2 === 1 ? <strong key={pIdx}>{part}</strong> : part
                          )}
                        </li>
                      );
                    }
                    return <li key={iidx}>{cleanItem}</li>;
                  })}
                </ul>
              </div>
            );
          }

          // Normal paragraph
          return <p key={idx}>{p}</p>;
        })}
      </div>

      {/* CTA */}
      <div className="pt-10">
        <CTABanner />
      </div>

    </article>
  );
}
