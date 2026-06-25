"use client";

import React from "react";
import { MessageSquareCode, Send, MessageCircle } from "lucide-react";
import { openProposalModal } from "@/utils/modal";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  accentBg?: boolean;
}

export default function CTABanner({ 
  title = "Ready to Transform Your School's Student Development?", 
  subtitle = "Bring activity-based communication, reading clubs, and leadership workshops directly to your classrooms. Get a custom proposal built for your curriculum structure.",
  accentBg = false
}: CTABannerProps) {
  
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello! I am viewing the school partnership options on your website and would like to schedule a call/consultation."
    );
    window.open(`https://wa.me/916380111799?text=${message}`, "_blank");
  };

  return (
    <section className="relative overflow-hidden py-16 font-sans">
      {/* Background container styling */}
      <div 
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ${
          accentBg 
            ? "bg-gradient-to-r from-secondary to-primary" 
            : "bg-slate-900"
        } rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10`}
      >
        {/* Background shapes */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-72 h-72 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-72 h-72 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 text-left space-y-3">
            <span className={`text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full ${
              accentBg ? "bg-white/20 text-white" : "bg-primary/20 text-primary-light"
            }`}>
              Partner With HappyMinds
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
              {title}
            </h3>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end w-full">
            <button
              onClick={() => openProposalModal()}
              className="px-6 py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-lg hover:shadow-primary/20 flex items-center justify-center gap-2"
            >
              <Send size={15} />
              <span>Request School Proposal</span>
            </button>
            
            <button
              onClick={handleWhatsApp}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle size={16} className="text-[#25D366] fill-[#25D366] stroke-none" />
              <span>WhatsApp Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
