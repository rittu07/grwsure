"use client";

import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2, Play } from "lucide-react";

interface MediaItem {
  src: string;
  type: "image" | "video";
  title: string;
  category: string;
}

interface LightboxProps {
  items: MediaItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Lightbox({ items, currentIndex, onClose, onNext, onPrev }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    if (currentIndex !== null) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [currentIndex, onClose, onNext, onPrev]);

  if (currentIndex === null) return null;

  const currentItem = items[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/95 p-4 font-sans select-none">
      {/* Backdrop Close Click area */}
      <div className="absolute inset-0 z-0" onClick={onClose} />

      {/* Top Header details */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between text-white max-w-7xl mx-auto">
        <div className="text-left">
          <span className="text-[10px] font-bold tracking-wider text-primary uppercase bg-white/10 px-2.5 py-0.5 rounded">
            {currentItem.category}
          </span>
          <h4 className="text-xs sm:text-sm font-bold mt-1 text-slate-200">
            {currentItem.title}
          </h4>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-400 font-mono">
            {currentIndex + 1} / {items.length}
          </span>
          <button
            onClick={onClose}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors focus:outline-none"
            aria-label="Close Lightbox"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative w-full max-w-5xl h-[70vh] flex items-center justify-center z-10 my-10">
        {/* Navigation Arrows */}
        <button
          onClick={onPrev}
          className="absolute left-2 sm:left-4 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all hover:scale-110 active:scale-95 focus:outline-none"
          aria-label="Previous image"
        >
          <ChevronLeft size={24} />
        </button>

        {currentItem.type === "video" ? (
          <div className="relative max-w-full max-h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-video w-[80%]">
            <video
              src={currentItem.src}
              controls
              autoPlay
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <img
            src={currentItem.src}
            alt={currentItem.title}
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl transition-transform duration-300"
          />
        )}

        <button
          onClick={onNext}
          className="absolute right-2 sm:right-4 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all hover:scale-110 active:scale-95 focus:outline-none"
          aria-label="Next image"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Footer Instructions */}
      <div className="absolute bottom-4 text-xs text-slate-500 z-10 flex items-center gap-2">
        <span>Use Arrow keys Left / Right to browse, Esc to close.</span>
      </div>
    </div>
  );
}
