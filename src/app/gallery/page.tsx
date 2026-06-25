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

const mediaItems: MediaItem[] = [
  {
    src: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80",
    type: "image",
    title: "Students presenting in a public speaking circle",
    category: "Photos"
  },
  {
    src: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=80",
    type: "image",
    title: "Active reading session in the classroom library",
    category: "Photos"
  },
  {
    src: "https://assets.mixkit.co/videos/preview/mixkit-children-in-a-classroom-studying-with-a-tablet-42686-large.mp4",
    type: "video",
    title: "Interactive group challenges bootcamp video",
    category: "Videos"
  },
  {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
    type: "image",
    title: "Collaborative building game during leadership workshops",
    category: "Student Projects"
  },
  {
    src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
    type: "image",
    title: "Teacher training seminar on NEP 2020 active pedagogy",
    category: "Event Highlights"
  },
  {
    src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
    type: "image",
    title: "Early childhood storytelling circles",
    category: "Photos"
  },
  {
    src: "https://assets.mixkit.co/videos/preview/mixkit-classroom-of-students-raising-their-hands-to-answer-42683-large.mp4",
    type: "video",
    title: "ChatCircle speaking session in action",
    category: "Videos"
  },
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    type: "image",
    title: "Annual Inter-School Speech Festival awards ceremony",
    category: "Event Highlights"
  },
  {
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80",
    type: "image",
    title: "Teacher feedback journals and workshop deliverables",
    category: "Student Projects"
  }
];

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
    // Find index of clicked item in the full unfiltered/filtered list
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
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Media Gallery
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          See pictures and watch videos of our speaking circles, drama performances, teacher workshops, and literacy projects.
        </p>
      </section>

      {/* Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-wrap justify-center gap-2 border-b border-slate-100 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all focus:outline-none ${
                activeTab === tab.key
                  ? "bg-primary text-white shadow-md shadow-primary/10"
                  : "bg-slate-50 text-slate-600 border border-slate-200/50 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          {filteredItems.map((item, idx) => {
            const isVideo = item.type === "video";
            return (
              <div 
                key={idx} 
                className="masonry-item relative group bg-slate-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100/50 transition-all duration-300 cursor-pointer"
                onClick={() => handleOpen(item)}
              >
                {/* Visual Media */}
                {isVideo ? (
                  <div className="relative aspect-video w-full bg-slate-950 flex items-center justify-center overflow-hidden">
                    <video 
                      src={item.src} 
                      className="w-full h-full object-cover opacity-80"
                      preload="metadata"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/50 transition-all flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play size={20} className="fill-white stroke-none ml-0.5" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}

                {/* Info Overlay */}
                <div className="p-5 space-y-2 bg-white">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                    {isVideo ? <Video size={14} className="text-slate-400" /> : <ImageIcon size={14} className="text-slate-400" />}
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 leading-snug">
                    {item.title}
                  </h4>
                </div>

                {/* Interactive Hover cover */}
                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/10 transition-all pointer-events-none rounded-3xl" />
              </div>
            );
          })}
        </div>
      </section>

      {/* Lightbox overlay */}
      <Lightbox
        items={mediaItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />

      {/* Universal CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <CTABanner />
      </div>

    </div>
  );
}
