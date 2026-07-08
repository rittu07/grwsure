"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 4 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    const message = encodeURIComponent(
      "Hello HappyMinds! We would like to explore a partnership with your team for our school. Please share details about your programs, curriculum, and implementation model."
    );
    window.open(`https://wa.me/916380111799?text=${message}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Tooltip Chat Greeting Box */}
      {showTooltip && (
        <div className="mb-3 max-w-xs rounded-2xl bg-white p-4 shadow-xl border border-slate-100 relative animate-fade-in transition-all duration-300">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Close message"
          >
            <X size={14} />
          </button>
          <div className="text-xs font-semibold text-primary mb-1">HappyMinds Desk</div>
          <p className="text-xs text-slate-700 leading-relaxed pr-3">
            👋 Hello! Interested in bringing HappyMinds to your school? Chat with us directly for instant details and packages.
          </p>
          <div className="absolute right-6 -bottom-2 w-4 h-4 bg-white border-r border-b border-slate-100 rotate-45"></div>
        </div>
      )}

      {/* Primary Floating Pulsing Button */}
      <button
        onClick={handleClick}
        className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20ba5a] transition-transform duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 animate-bounce-subtle"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={28} className="fill-white stroke-none" />
        {/* Pulsing ring indicator */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-30 animate-ping -z-10"></span>
      </button>

      <style jsx global>{`
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
