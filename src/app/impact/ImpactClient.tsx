"use client";

import React from "react";
import Counter from "@/components/Counter";
import { CheckCircle2, TrendingUp, Users, HeartHandshake, Award, Star } from "lucide-react";
import CTABanner from "@/components/CTABanner";

interface ImpactStat {
  value: number;
  suffix: string;
  label: string;
  desc: string;
  isRating?: boolean;
}

const impactStats: ImpactStat[] = [
  { value: 1000, suffix: "+", label: "Students Impacted", desc: "Across Southern Tamil Nadu school districts." },
  { value: 50, suffix: "+", label: "Workshops Conducted", desc: "Interactive student skill bootcamps." },
  { value: 10, suffix: "+", label: "Development Programs", desc: "Custom structured weekly courses." },
  { value: 4.5, suffix: "/5", label: "Average School Rating", desc: "Highly rated by school heads and parents.", isRating: true }
];

const milestones = [
  {
    title: "1. Baseline Assessment",
    desc: "Every student completes an initial assessment to identify their current English communication level. This enables us to create a structured learning pathway and accurately measure progress over time."
  },
  {
    title: "2. Continuous Progress Tracking",
    desc: "Students are evaluated regularly through classroom observations, speaking activities, reading tasks, creative assignments, presentations, and participation records. Schools receive periodic progress updates throughout the program."
  },
  {
    title: "3. Comprehensive Impact Report",
    desc: "At the end of the program, partner schools receive a detailed impact report highlighting improvements in communication, confidence, literacy, creativity, and overall student engagement, along with recommendations for continued development."
  }
];

export default function Impact() {
  return (
    <div className="flex flex-col gap-20 py-12 font-sans">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          IMPACT & ASSESSMENT
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          How We Measure Student Growth
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          At HappyMinds, we believe meaningful learning goes beyond examinations. Our continuous assessment framework helps schools track every student’s progress in communication, creativity, confidence, and classroom participation throughout the academic year.
        </p>
      </section>

      {/* Numerical Stats Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="sr-only">HappyMinds Impact in Numbers</h2>
        <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center space-y-2">
                <div className="text-3xl md:text-4xl font-extrabold text-primary font-poppins flex items-center justify-center gap-1">
                  {stat.isRating ? (
                    <>
                      <span>4.5</span>
                      <span className="text-xs text-slate-400 font-normal">{stat.suffix}</span>
                      <Star className="fill-accent stroke-accent text-accent inline-block" size={20} />
                    </>
                  ) : (
                    <Counter target={stat.value} suffix={stat.suffix} />
                  )}
                </div>
                <h3 className="font-bold text-slate-900 text-sm md:text-base leading-none">{stat.label}</h3>
                <p className="text-xs text-slate-400 leading-normal">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies and Milestones details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Five Key Assessment Areas</h2>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              We assess students across five key areas:
            </p>
            <ul className="space-y-3 text-xs md:text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                <span><strong>Communication Skills</strong> – Speaking confidence, pronunciation, vocabulary, and fluency.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                <span><strong>Reading & Literacy</strong> – Reading habits, comprehension, expression, and vocabulary growth.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                <span><strong>Writing Skills</strong> – Grammar, creative writing, sentence construction, and written communication.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                <span><strong>Presentation & Performance</strong> – Public speaking, storytelling, theatre activities, and stage confidence.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                <span><strong>Collaboration & Leadership</strong> – Teamwork, critical thinking, problem-solving, and classroom participation.</span>
              </li>
            </ul>
          </div>
          
          <div className="lg:col-span-6 space-y-6">
            {milestones.map((m, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <h3 className="font-extrabold text-slate-900 text-sm md:text-base">{m.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsoring Trust Impact Context */}
      <section className="bg-slate-900 text-white py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="text-xs font-bold text-primary-light uppercase tracking-wider bg-primary/20 border border-primary/30 px-3.5 py-1 rounded-full">
                Trust Milestones
              </span>
              <h2 className="text-2xl md:text-3xl font-bold font-poppins text-white">Supported by Grwsure</h2>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                As an initiative focused on accessible education and student development, HappyMinds works towards creating meaningful learning opportunities for students through activity-based programs, learning resources, and skill development initiatives.
              </p>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                Through our collaborations with schools, educational institutions, and community partners, we aim to support students with communication skills, creative learning experiences, and confidence-building opportunities.
              </p>
            </div>
            
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 text-center space-y-1">
                <HeartHandshake className="text-primary-light mx-auto" size={24} />
                <div className="text-lg font-bold font-mono">100%</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wide font-semibold">Community-Focused Initiative</div>
              </div>
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 text-center space-y-1">
                <Users className="text-secondary-light mx-auto" size={24} />
                <div className="text-lg font-bold font-mono">15+</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wide font-semibold">Partner Schools</div>
              </div>
            </div>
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
