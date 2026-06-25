import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ModalManager from "@/components/ModalManager";

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap"
});

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "HappyMinds IN | Student Development Programs for Schools",
  description: "HappyMinds IN empowers students through communication, creativity, leadership, reading clubs, storytelling, workshops, and school enrichment programs.",
  keywords: [
    "HappyMinds IN",
    "Student Development Program",
    "School Enrichment Program",
    "Reading Club",
    "Storytelling Workshop",
    "Teacher Workshops",
    "Parent Workshops",
    "Communication Skills Training",
    "School Programs Tamil Nadu",
    "Kanyakumari",
    "Grwsure"
  ],
  metadataBase: new URL("https://grwsure.in/happyminds/"),
  alternates: {
    canonical: "/happyminds/",
  },
  openGraph: {
    title: "HappyMinds IN | Student Development & School Enrichment Programs",
    description: "Activity-based student communication, leadership, and reading workshops in Tamil Nadu by Grwsure.",
    url: "https://grwsure.in/happyminds/",
    siteName: "HappyMinds IN",
    images: [
      {
        url: "/happyminds/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "HappyMinds IN Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "HappyMinds IN",
  "alternateName": "HappyMinds Student Development Initiative",
  "description": "HappyMinds IN empowers students through communication, creativity, leadership, reading clubs, storytelling, workshops, and school enrichment programs.",
  "url": "https://grwsure.in/happyminds/",
  "logo": "https://grwsure.in/happyminds/logo.jpeg",
  "parentOrganization": {
    "@type": "NGO",
    "name": "Grwsure",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "R.K. Nadar Building, Post Office Junction, Court Road, Kuzhithurai",
      "addressLocality": "Kanyakumari",
      "postalCode": "629163",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "IN"
    }
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+91-6380111799",
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["English", "Tamil"]
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 overflow-x-hidden pt-[52px] sm:pt-[58px]">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
        <ModalManager />
      </body>
    </html>
  );
}
