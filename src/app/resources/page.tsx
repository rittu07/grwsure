"use client";

import React, { useState } from "react";
import { Download, FileText, BookOpen, FileCheck, ArrowRight, MessageCircle } from "lucide-react";
import { openProposalModal } from "@/utils/modal";

const downloadables = [
  {
    title: "HappyMinds School Program Brochure",
    desc: "A comprehensive PDF summary of all co-curricular student packages, timelines, NEP 2020 alignments, and pricing guides.",
    fileSize: "2.4 MB",
    type: "Brochure PDF",
    icon: FileText
  },
  {
    title: "ChatCircle Sample Curriculum Sheet",
    desc: "Get a look at our Grade 5 ChatCircle syllabus, detailing session topics, debate prompts, and Socratic evaluation metrics.",
    fileSize: "1.8 MB",
    type: "Syllabus Preview",
    icon: BookOpen
  },
  {
    title: "HappyMinds Vocabulary Journal Template",
    desc: "Our printable vocabulary collector sheet that students use to track new contextual words during our Reading Club hours.",
    fileSize: "950 KB",
    type: "Printable Template",
    icon: FileCheck
  },
  {
    title: "Positive Parenting Digital Guideline",
    desc: "A concise 4-page guide for parents on establishing healthy smartphone limits, setting tech agreements, and modeling screen balance.",
    fileSize: "1.2 MB",
    type: "Parenting Guide",
    icon: FileText
  }
];

export default function Resources() {
  const [downloadingIndex, setDownloadingIndex] = useState<number | null>(null);

  const handleDownload = (index: number, title: string) => {
    setDownloadingIndex(index);
    // Simulate compilation of PDF
    setTimeout(() => {
      setDownloadingIndex(null);
      // Programmatically trigger a printable layout or print trigger, or save a mock text file
      const blob = new Blob([`HappyMinds IN - Document: ${title}\nThis is a placeholder for the PDF file download.\nThank you for requesting school documents! Please contact us at +91 63801 11799 for physical hardcopies.`], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, "_")}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-20 py-12 font-sans">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          Downloads & Files
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Document Resources
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Download our brochures, sample curricula, parenting checklists, and printable student activities for preview.
        </p>
      </section>

      {/* Grid of files */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {downloadables.map((doc, idx) => {
            const Icon = doc.icon;
            const isDownloading = downloadingIndex === idx;

            return (
              <div 
                key={idx} 
                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-start"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-50 text-primary flex items-center justify-center shrink-0 border border-slate-100">
                  <Icon size={24} />
                </div>

                <div className="space-y-4 flex-grow text-left">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                      {doc.type} • {doc.fileSize}
                    </span>
                    <h3 className="font-bold text-slate-950 text-sm md:text-base leading-snug">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {doc.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDownload(idx, doc.title)}
                    disabled={isDownloading}
                    className="px-4 py-2.5 bg-slate-50 border border-slate-200 hover:bg-primary hover:text-white hover:border-transparent rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Download size={13} className={isDownloading ? "animate-bounce" : ""} />
                    <span>{isDownloading ? "Downloading PDF..." : "Download PDF File"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Consultative Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white text-center space-y-6 max-w-4xl mx-auto relative overflow-hidden border border-white/10">
          <h3 className="text-xl md:text-2xl font-bold font-poppins">Looking for a Customized Proposal?</h3>
          <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
            Every school has specific needs. We design bespoke co-curricular modules that fit your precise class hours, student counts, and budgets. Let&rsquo;s schedule a call to build your proposal.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => openProposalModal()}
              className="px-5 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-primary/20 flex items-center justify-center gap-1.5"
            >
              <span>Request Custom Proposal</span>
              <ArrowRight size={13} />
            </button>
            <a
              href="https://wa.me/916380111799"
              target="_blank"
              className="px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/15 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
            >
              <MessageCircle size={14} className="text-[#25D366] fill-[#25D366] stroke-none" />
              <span>WhatsApp Chat Desk</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
