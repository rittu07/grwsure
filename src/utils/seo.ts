import type { Metadata } from "next";

/**
 * Public address of the site, without a trailing slash. Canonicals, the sitemap,
 * robots.txt, social tags and structured data are all built from this one value.
 * Set NEXT_PUBLIC_SITE_URL if the site moves to another domain or path.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.grwsure.com"
).replace(/\/+$/, "");

export const SITE_NAME = "HappyMinds IN";
const ORG_ID = `${SITE_URL}/#organization`;

/** Absolute URL of a page, without a trailing slash, as the site serves it. */
export function pageUrl(path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `${SITE_URL}/${clean}` : `${SITE_URL}/`;
}

/** Absolute URL of a file in /public. */
export function assetUrl(path: string): string {
  return /^https?:/.test(path) ? path : `${SITE_URL}${encodeURI(path)}`;
}

interface PageSeo {
  /** Without the brand; the root layout appends "| HappyMinds IN". */
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as given. */
  absoluteTitle?: boolean;
  image?: { url: string; alt: string };
  article?: { publishedTime: string; authors: string[]; tags: string[] };
  /** Keep out of search results, e.g. while a page has no real content. */
  noindex?: boolean;
}

export function pageMetadata(seo: PageSeo): Metadata {
  const url = pageUrl(seo.path);
  const images = [
    seo.image
      ? { url: assetUrl(seo.image.url), alt: seo.image.alt }
      : {
          url: assetUrl("/og-image.png"),
          width: 1200,
          height: 630,
          alt: "HappyMinds IN: student development programs for schools",
        },
  ];
  const shared = {
    title: seo.title,
    description: seo.description,
    url,
    siteName: SITE_NAME,
    locale: "en_IN",
    images,
  };

  return {
    title: seo.absoluteTitle ? { absolute: seo.title } : seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: seo.article
      ? { ...shared, type: "article", ...seo.article }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: images.map((i) => i.url),
    },
    ...(seo.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ---------- Structured data (schema.org) ---------- */

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: "HappyMinds",
      description:
        "Activity-based communication, reading, storytelling, theatre and leadership programs for schools in Kanyakumari district, Tamil Nadu.",
      url: pageUrl("/"),
      logo: assetUrl("/logo.jpeg"),
      image: assetUrl("/og-image.png"),
      telephone: ["+91-6380111799", "+91-7902998534"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "R.K. Nadar Building, Post Office Junction, Court Road",
        addressLocality: "Kuzhithurai",
        addressRegion: "Tamil Nadu",
        postalCode: "629163",
        addressCountry: "IN",
      },
      areaServed: ["Kuzhithurai", "Marthandam", "Nagercoil", "Kanyakumari"].map(
        (name) => ({ "@type": "City", name })
      ),
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-6380111799",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Tamil"],
      },
      parentOrganization: {
        "@type": "Organization",
        name: "Grwsure",
        founder: { "@type": "Person", name: "Reshmic Christo C D" },
      },
      knowsAbout: [
        "Public speaking for students",
        "Spoken English",
        "Storytelling",
        "Reading clubs",
        "Theatre in education",
        "Life skills education",
        "Teacher training",
        "Positive parenting",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: pageUrl("/"),
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
  ],
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

export function programSchema(program: {
  slug: string;
  title: string;
  shortDescription: string;
  grades: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: program.title,
    description: program.shortDescription,
    url: pageUrl(`/programs/${program.slug}`),
    serviceType: "School enrichment program",
    audience: { "@type": "Audience", audienceType: program.grades },
    areaServed: { "@type": "AdministrativeArea", name: "Kanyakumari district, Tamil Nadu" },
    provider: { "@id": ORG_ID },
  };
}

export function programListSchema(programs: { slug: string; title: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "HappyMinds IN programs",
    itemListElement: programs.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      url: pageUrl(`/programs/${p.slug}`),
    })),
  };
}

export function teamSchema(
  members: { name: string; role: string; specialty: string; image: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@graph": members.map((m) => ({
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
      knowsAbout: m.specialty,
      image: assetUrl(m.image),
      worksFor: { "@id": ORG_ID },
    })),
  };
}

export function articleSchema(post: {
  slug: string;
  title: string;
  excerpt: string;
  summary: string;
  image: string;
  date: string;
  updated?: string;
  author: string;
  tags: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: pageUrl(`/blog/${post.slug}`),
    headline: post.title,
    description: post.excerpt,
    abstract: post.summary,
    image: assetUrl(post.image),
    datePublished: isoDate(post.date),
    dateModified: isoDate(post.updated ?? post.date),
    inLanguage: "en-IN",
    keywords: post.tags.join(", "),
    author:
      post.author === "HappyMinds Team"
        ? { "@id": ORG_ID }
        : { "@type": "Person", name: post.author, url: pageUrl("/team") },
    publisher: { "@id": ORG_ID },
  };
}

/** "June 15, 2026" -> "2026-06-15" */
export function isoDate(date: string): string {
  return new Date(`${date} UTC`).toISOString().slice(0, 10);
}
