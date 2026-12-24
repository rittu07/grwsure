"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  title?: string;
  subtitle?: string;
}

export default function FAQAccordion({ 
  items, 
  title = "Frequently Asked Questions", 
  subtitle = "Have questions about our programs, implementation process, or partnership model? Find answers here." 
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Generate Google FAQPage Schema
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-10 font-sans">
      {/* Schema injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">
          {title}
        </h2>
        <p className="text-xs md:text-sm text-slate-500 mt-2">
          {subtitle}
        </p>
      </div>

      <div className="space-y-3">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className={`rounded-2xl border transition-all duration-300 ${
                isOpen 
                  ? "border-primary bg-slate-50 shadow-sm" 
                  : "border-slate-100 bg-white hover:border-slate-200"
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none"
                aria-expanded={isOpen}
              >
                <span className="text-xs md:text-sm font-bold text-slate-900 pr-4">
                  {item.question}
                </span>
                <span className={`p-1.5 rounded-lg shrink-0 transition-colors ${
                  isOpen ? "bg-primary text-white" : "bg-slate-100 text-slate-500"
                }`}>
                  {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>

              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? "max-h-80 border-t border-slate-100" : "max-h-0"
                }`}
              >
                <p className="px-5 py-4 text-xs md:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
