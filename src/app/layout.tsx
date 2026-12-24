import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ModalManager from "@/components/ModalManager";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, siteSchema } from "@/utils/seo";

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
  metadataBase: new URL(SITE_URL),
  // Every page sets its own title, description and canonical through pageMetadata().
  title: {
    default: "Student Development Programs for Schools | HappyMinds IN",
    template: "%s | HappyMinds IN",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${poppins.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <JsonLd data={siteSchema} />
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
