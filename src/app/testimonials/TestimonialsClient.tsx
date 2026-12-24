"use client";

import React from "react";
import Testimonials from "@/components/Testimonials";
import { MessageSquare, Star, Quote, Award } from "lucide-react";
import CTABanner from "@/components/CTABanner";

const writtenReviews = [
  {
    quote: "Our school was looking for a practical way to meet the NEP 2020 active-learning mandates. The HappyMinds team provided a complete package: student booklets, weekly circle logs, and professional teacher training. The student confidence shifts have been outstanding.",
    author: "Rev. Father Justin",
    role: "Correspondent",
    school: "St. James Matriculation School, Southern Tamil Nadu"
  },
  {
    quote: "Story Carpet sessions have become the most popular hour in our school. The trainers are warm, extremely patient, and know how to encourage even the most introverted children to step up and tell stories. Excellent public speaking foundation.",
    author: "Mrs. Shalini Mohan",
    role: "Primary School Coordinator",
    school: "Royal Academy of Learning, Kanyakumari"
  },
  {
    quote: "I was highly concerned about my son's digital screen addiction and speaking hesitation. The Parent positive parenting workshops gave me simple, concrete strategies to introduce tech-free dinner tables and reading hours. I can see a real growth in his attention.",
    author: "Mr. G. Nagarajan",
    role: "Parent Representative",
    school: "Parent Council, Court Road"
  },
  {
    quote: "HappyMinds ChatCircle taught me how to summarize viewpoints before speaking and structure my opinions using PEEL. It helped me clear my school prefect debate interview with absolute confidence!",
    author: "Adarsh S. V.",
    role: "Grade 8 Student Leader",
    school: "Matriculation Higher Secondary School"
  }
];

export default function TestimonialsPage() {
  return (
    <div className="flex flex-col gap-20 py-12 font-sans">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          Voices of Success
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Testimonials & Reviews
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Read what principals, teachers, parents, and students say about the impact of HappyMinds interactive programs.
        </p>
      </section>

      {/* Main slider */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Testimonials />
      </section>

      {/* Grid of reviews */}
      <section className="bg-slate-50 py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-poppins">More Feedback from Partner Schools</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {writtenReviews.map((rev, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative space-y-4 flex flex-col justify-between">
                <Quote size={24} className="text-primary/25 absolute top-6 right-6" />
                
                <div className="space-y-3">
                  <div className="flex gap-0.5 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>
                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed italic">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-50/80 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-none">{rev.author}</div>
                    <div className="text-[10px] text-slate-500 mt-1">
                      {rev.role}, <span className="text-primary font-semibold">{rev.school}</span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Universal CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <CTABanner />
      </div>

    </div>
  );
}
