"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Users, 
  BookOpen, 
  Send, 
  MessageCircle,
  Plus,
  Minus
} from "lucide-react";
import { Program } from "@/data/programs";
import type { ProgramGuide } from "@/data/programGuides";
import { openProposalModal } from "@/utils/modal";
import FAQAccordion from "./FAQAccordion";
import CTABanner from "./CTABanner";

interface ProgramDetailsPageProps {
  program: Program;
  guide?: ProgramGuide;
}

export default function ProgramDetailsPage({ program, guide }: ProgramDetailsPageProps) {
  const [openModule, setOpenModule] = useState<number | null>(0);

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hello! I am viewing your program "${program.title}" and would like to get scheduling details for my school.`
    );
    window.open(`https://wa.me/916380111799?text=${msg}`, "_blank");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-left space-y-16">
      
      {/* 1. Breadcrumbs & Back link */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Link href="/programs" className="hover:text-primary transition-colors flex items-center gap-1">
          <ArrowLeft size={12} />
          <span>Back to Programs</span>
        </Link>
        <span>/</span>
        <span className="text-slate-900 font-semibold">{program.title}</span>
      </div>

      {/* 2. Hero Info block */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-6">
          <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
            {program.grades}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight font-poppins">
            {program.title}
          </h1>
          <p className="text-base md:text-lg font-semibold text-primary-dark">{program.tagline}</p>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed whitespace-pre-line">
            {program.longDescription}
          </p>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="flex items-start gap-2.5">
              <Clock size={18} className="text-primary mt-0.5" />
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Duration</div>
                <div className="text-xs font-bold text-slate-900">{program.duration}</div>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar size={18} className="text-secondary mt-0.5" />
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Frequency</div>
                <div className="text-xs font-bold text-slate-900">{program.frequency}</div>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Users size={18} className="text-accent mt-0.5" />
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Target</div>
                <div className="text-xs font-bold text-slate-900">{program.grades}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Action card */}
        <div className="lg:col-span-4 bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-5">
          <div className="space-y-1">
            <h2 className="font-bold text-slate-900 text-sm md:text-base">Implement in Your Campus</h2>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Contact us to receive syllabus books, schedules, and custom school quotes.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <button
              onClick={() => openProposalModal(program.slug)}
              className="w-full py-3 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold shadow-md hover:shadow-primary/20 transition-all flex items-center justify-center gap-1.5 focus:outline-none"
            >
              <Send size={12} />
              <span>Request School Proposal</span>
            </button>
            <button
              onClick={handleWhatsApp}
              className="w-full py-3 bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 focus:outline-none"
            >
              <MessageCircle size={14} className="text-[#25D366] fill-[#25D366] stroke-none" />
              <span>WhatsApp Consultation</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Core Features & Outcomes */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Features Card */}
        <div className="bg-slate-50/50 p-8 rounded-3xl border border-slate-100 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Program Features</h2>
          <ul className="space-y-3.5 text-xs md:text-sm text-slate-600">
            {program.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Outcomes Card */}
        <div className="bg-slate-50/50 p-8 rounded-3xl border border-slate-100 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Learning Outcomes</h2>
          <ul className="space-y-3.5 text-xs md:text-sm text-slate-600">
            {program.outcomes.map((out, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-secondary shrink-0 mt-0.5" />
                <span>{out}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Curriculum Modules Accordion */}
      <section className="space-y-6">
        <div className="text-left space-y-1">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-poppins">Curriculum Blueprint</h2>
          <p className="text-xs text-slate-400">Step-by-step modular progression designed for classroom learning.</p>
        </div>

        <div className="space-y-2 max-w-4xl">
          {program.modules.map((mod, idx) => {
            const isOpen = openModule === idx;
            return (
              <div 
                key={idx} 
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen ? "border-primary bg-slate-50" : "border-slate-100 bg-white"
                }`}
              >
                <button
                  onClick={() => setOpenModule(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="text-xs md:text-sm font-bold text-slate-900">
                    {mod.title}
                  </span>
                  <span className={`p-1 rounded shrink-0 ${
                    isOpen ? "text-primary" : "text-slate-400"
                  }`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-40 border-t border-slate-100" : "max-h-0"
                  }`}
                >
                  <p className="px-5 py-4 text-xs md:text-sm text-slate-600 leading-relaxed">
                    {mod.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why this program, and what a session looks like */}
      {guide && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-poppins">{guide.whyTitle}</h2>
            {guide.why.map((paragraph) => (
              <p key={paragraph} className="text-sm md:text-base text-slate-600 leading-relaxed">{paragraph}</p>
            ))}
          </div>
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-poppins">{guide.planTitle}</h2>
            <ol className="space-y-3">
              {guide.plan.map((item) => (
                <li key={item.step} className="rounded-2xl border border-slate-100 bg-slate-50/50 px-5 py-3 text-xs md:text-sm">
                  <strong className="block text-slate-900">{item.step}</strong>
                  <span className="text-slate-600 leading-relaxed">{item.detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 5. FAQs Specific Section */}
      <section>
        <FAQAccordion 
          items={[...program.faqs, ...(guide?.faqs ?? [])].map(faq => ({ question: faq.q, answer: faq.a }))} 
          title={`${program.title} - FAQs`}
          subtitle="Common questions from schools about this program."
        />
      </section>

      {/* 6. Consultation Bannering */}
      <CTABanner />

    </div>
  );
}
