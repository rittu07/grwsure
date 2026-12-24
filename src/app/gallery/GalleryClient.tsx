"use client";

import React, { useState } from "react";
import Lightbox from "@/components/Lightbox";
import { Play, Image as ImageIcon, Video, FolderGit, Eye } from "lucide-react";
import CTABanner from "@/components/CTABanner";

interface MediaItem {
  src: string;
  type: "image" | "video";
  title: string;
  category: "Photos" | "Videos" | "Event Highlights" | "Student Projects";
}

const mediaItems: MediaItem[] = [];

const tabs = [
  { label: "All Media", key: "all" },
  { label: "Photos", key: "Photos" },
  { label: "Videos", key: "Videos" },
  { label: "Event Highlights", key: "Event Highlights" },
  { label: "Student Projects", key: "Student Projects" }
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = mediaItems.filter((item) => {
    if (activeTab === "all") return true;
    return item.category === activeTab;
  });

  const handleOpen = (item: MediaItem) => {
    const idx = mediaItems.findIndex((mi) => mi.src === item.src);
    setLightboxIndex(idx);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % mediaItems.length);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + mediaItems.length) % mediaItems.length);
  };

  return (
    <div className="flex flex-col gap-20 py-12 font-sans text-left">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          School Galleries
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Media Gallery
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          See pictures and watch videos of our speaking circles, drama performances, teacher workshops, and literacy projects.
        </p>
      </section>

      {/* Empty Gallery Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 md:p-12 text-center space-y-6">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
            <ImageIcon size={32} />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-slate-950 font-poppins">No Media Uploaded</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Our media gallery is currently empty. Check back soon as we upload new photos and videos from our upcoming workshops and school sessions.
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox overlay */}
      {lightboxIndex !== null && (
        <Lightbox
          items={mediaItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}

      {/* Universal CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <CTABanner />
      </div>

    </div>
  );
}
