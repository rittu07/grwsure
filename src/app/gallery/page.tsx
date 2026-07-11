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
    src: "/gallery/WhatsApp Video 2026-07-07 at 12.05.15.mp4",
    type: "video",
    title: "Reading session and interactive library circle",
    category: "Videos"
  },
  {
    src: "/gallery/WhatsApp Video 2026-07-07 at 12.09.54.mp4",
    type: "video",
    title: "Student public speaking showcase and presentations",
    category: "Videos"
  },
  {
    src: "/gallery/WhatsApp Video 2026-07-07 at 12.40.46.mp4",
    type: "video",
    title: "Chennai Metro Water - Kilpauk Water Treatment Plant educational video",
    category: "Videos"
  },
  {
    src: "/gallery/1.jpg",
    type: "image",
    title: "Encouraging students to express their thoughts with confidence",
    category: "Photos"
  },
  {
    src: "/gallery/2.jpg",
    type: "image",
    title: "Encouraging young storytellers to share their imagination with confidence.",
    category: "Photos"
  },
  {
    src: "/gallery/3.jpg",
    type: "image",
    title: "Strengthening classrooms through teacher learning and collaboration.",
    category: "Event Highlights"
  },
  {
    src: "/gallery/4.jpg",
    type: "image",
    title: "Students learning by creating, exploring, and presenting their ideas.",
    category: "Photos"
  },
  {
    src: "/gallery/5.jpg",
    type: "image",
    title: "From imagination to innovation: Students showcasing their creations.",
    category: "Student Projects"
  },
  {
    src: "/gallery/6.jpg",
    type: "image",
    title: "Our team on the ground, capturing stories of learning and transformation.",
    category: "Photos"
  },
  {
    src: "/gallery/7.jpg",
    type: "image",
    title: "Capturing stories through voice to enhance video documentation.",
    category: "Photos"
  },
  {
    src: "/gallery/8.jpg",
    type: "image",
    title: "Connecting with field workers to understand real-world challenges and experiences.",
    category: "Student Projects"
  },
  {
    src: "/gallery/9.jpg",
    type: "image",
    title: "Auditorium speech performance by student leaders",
    category: "Event Highlights"
  },
  {
    src: "/gallery/10.jpg",
    type: "image",
    title: "Creating meaningful learning experiences through hands-on classroom activities.",
    category: "Photos"
  },
  {
    src: "/gallery/11.jpg",
    type: "image",
    title: "Beyond textbooks: Students learning through engaging classroom activities.",
    category: "Photos"
  },
  {
    src: "/gallery/12.jpg",
    type: "image",
    title: "Field study visit to Kilpauk Water Treatment Plant for practical insights and documentation.",
    category: "Photos"
  },
  {
    src: "/gallery/13.jpg",
    type: "image",
    title: "School community event showcase",
    category: "Event Highlights"
  },
  {
    src: "/gallery/14.jpeg",
    type: "image",
    title: "Our mentor Dr. Surendran inspiring educators through his presence at the Teachers' Day celebration.",
    category: "Event Highlights"
  },
  {
    src: "/gallery/15.jpeg",
    type: "image",
    title: "Our Happyminds Theatre Troupe bringing Shakespeare's timeless stories to life on stage.",
    category: "Event Highlights"
  },
  {
    src: "/gallery/16.jpeg",
    type: "image",
    title: "Our Senior Mentor Mrs. Beula Judith guiding parents through an insightful orientation session.",
    category: "Photos"
  },
  {
    src: "/gallery/17.jpeg",
    type: "image",
    title: "Our mentor Dr. Surendran honouring teachers with appreciation and recognition on Teachers' Day.",
    category: "Event Highlights"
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
