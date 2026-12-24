"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Program } from "@/data/programs";
import CTABanner from "@/components/CTABanner";
import { motion, Variants } from "framer-motion";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const filterCategories = [
  { label: "All Programs", key: "all" },
  { label: "Student Modules", key: "student" },
  { label: "Workshops & Training", key: "workshop" },
  { label: "Consultancy & Other", key: "other" }
];

export default function ProgramsClient({ programs }: { programs: Program[] }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const getCategory = (slug: string) => {
    if (["chatcircle", "story-carpet", "reading-club", "theatre-communication", "creative-writing-studio", "public-speaking-academy"].includes(slug)) {
      return "student";
    }
    if (["student-workshops", "teacher-workshops", "parent-workshops"].includes(slug)) {
      return "workshop";
    }
    return "other";
  };

  const filteredPrograms = programs.filter((prog) => {
    if (activeFilter === "all") return true;
    return getCategory(prog.slug) === activeFilter;
  });

  return (
    <div className="flex flex-col gap-16 py-12 font-sans">
      
      {/* Header */}
      <motion.section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4"
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          Curriculum Overview
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          School Enrichment & Life Skills Programs
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          From weekly classroom speaking circles to professional teacher development modules, explore our full spectrum of educational services.
        </p>
      </motion.section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-wrap justify-center gap-2 border-b border-slate-100 pb-4">
          {filterCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveFilter(cat.key)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all focus:outline-none ${
                activeFilter === cat.key
                  ? "bg-primary text-white shadow-md shadow-primary/10"
                  : "bg-slate-50 text-slate-600 border border-slate-200/50 hover:bg-slate-100"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Programs Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {filteredPrograms.map((prog) => {
            const cat = getCategory(prog.slug);
            return (
              <motion.div 
                key={prog.slug} 
                variants={fadeInUp}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="p-6 space-y-4">
                  {/* Category Pill */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      cat === "student" 
                        ? "bg-primary/10 text-primary" 
                        : cat === "workshop" 
                        ? "bg-secondary/10 text-secondary" 
                        : "bg-accent/10 text-accent-dark"
                    }`}>
                      {cat === "student" ? "Student Module" : cat === "workshop" ? "Workshop" : "Consultancy"}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {prog.grades}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h2 className="text-base md:text-lg font-bold text-slate-950 group-hover:text-primary transition-colors">
                    {prog.title}
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {prog.shortDescription}
                  </p>

                  {/* Quick specs */}
                  <div className="pt-3 border-t border-slate-50 space-y-1 text-[11px] text-slate-400">
                    <div>Duration: <span className="font-semibold text-slate-600">{prog.duration}</span></div>
                    <div>Methodology: <span className="font-semibold text-slate-600">{prog.methodology}</span></div>
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="p-6 pt-0 border-t border-slate-50/50 mt-auto flex justify-between items-center">
                  <Link 
                    href={`/programs/${prog.slug}`}
                    className="text-xs font-bold text-primary hover:text-primary-dark transition-colors flex items-center gap-1 group-link"
                  >
                    <span>View Full Syllabus</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Comparison */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left space-y-5">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Compare Programs by Grade and Duration</h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Start with the skill your students need most. ChatCircle and Story Carpet suit hesitant speakers, Reading Club builds fluency, and Public Speaking gives confident students more structure. Workshops are the quickest way to begin.
          </p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-slate-100">
          <table className="w-full min-w-[640px] text-xs md:text-sm">
            <thead className="bg-slate-50 text-slate-900">
              <tr>
                {["Program", "For", "Duration", "Frequency"].map((label) => (
                  <th key={label} scope="col" className="px-4 py-3 text-left font-bold">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="text-slate-600">
              {programs.map((program) => (
                <tr key={program.slug} className="border-t border-slate-100">
                  <th scope="row" className="px-4 py-3 text-left font-semibold">
                    <Link href={`/programs/${program.slug}`} className="text-primary-dark hover:underline">{program.title}</Link>
                  </th>
                  <td className="px-4 py-3">{program.grades}</td>
                  <td className="px-4 py-3">{program.duration}</td>
                  <td className="px-4 py-3">{program.frequency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Universal CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <CTABanner />
      </div>

    </div>
  );
}
