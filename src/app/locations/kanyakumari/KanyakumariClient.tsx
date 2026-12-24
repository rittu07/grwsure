"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Award, BookOpen, Users, CheckCircle2, ChevronRight } from "lucide-react";
import CTABanner from "@/components/CTABanner";
import FAQAccordion from "@/components/FAQAccordion";
import { programsData } from "@/data/programs";

const localFAQs = [
  {
    question: "Which student development programs are available in Kanyakumari district?",
    answer: "HappyMinds IN offers ChatCircle (Grades 4–8), Story Carpet (Grades 1–8), Reading Club (Grades 3–8), Creative Writing Studio (Grades 4–8), Theatre Classroom (Grades 3–9), Public Speaking (Grades 5–10) and Student Workshops (Grades 6–12), plus teacher and parent workshops."
  },
  {
    question: "How long is each session?",
    answer: "Weekly sessions last 45 to 90 minutes depending on the program. Student workshops run for a half or full day, parent workshops for 3 hours and teacher workshops for 6 hours."
  },
  {
    question: "How much do the programs cost for a school?",
    answer: "The cost depends on the number of grades, student strength, chosen modules and length of the partnership. HappyMinds prepares a customised proposal for each school."
  },
  {
    question: "How can a school in Nagercoil or Marthandam book a workshop?",
    answer: "Call or WhatsApp +91 63801 11799, or send the proposal form on this website with your school name, student strength and preferred programs."
  },
  {
    question: "Do you offer in-person classes in Kanyakumari district?",
    answer: "Yes, our trainers are based locally in Kuzhithurai. We conduct direct, face-to-face weekly activity sessions and bootcamps inside school premises across Nagercoil, Kuzhithurai, Marthandam, and Kanyakumari."
  },
  {
    question: "Are your programs available in both English and Tamil?",
    answer: "Yes. In Kanyakumari district, we often deliver bilingual instruction (English & Tamil) for early cohorts to make sure students build confidence before transitioning to English-only fluency."
  },
  {
    question: "Where is your local office located?",
    answer: "Our main administrative office is at R.K. Nadar Building, Post Office Junction, Court Road, Kuzhithurai, Kanyakumari - 629163. School administrators are welcome to visit or schedule a physical consultation."
  }
];

export default function KanyakumariLocation() {
  return (
    <div className="flex flex-col gap-20 py-12 font-sans">
      
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          Kanyakumari Educational Initiatives
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Student Development Programs in Kanyakumari
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Bringing activity-based soft skills training, storytelling, and professional teacher training to schools across Kuzhithurai, Nagercoil, and Marthandam.
        </p>
      </section>

      {/* Target Keywords Copy blocks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <h2 className="text-2xl font-bold text-slate-900 leading-tight">
              Syllabus Enrichment for Schools in Southern Tamil Nadu
            </h2>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              HappyMinds IN brings student development programs in Kanyakumari district directly into school classrooms. From our office in Kuzhithurai, our trainers run weekly sessions and one-day school workshops that support the NEP 2020 focus on experiential learning and fit into your existing timetable.
            </p>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              We also run teacher training in Kanyakumari district, helping local educators use activity-based lessons, positive classroom management and Socratic questioning in everyday teaching.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Local Coverage</h3>
                <ul className="text-xs text-slate-500 space-y-1">
                  <li>• Kuzhithurai & Court Road</li>
                  <li>• Nagercoil School Clusters</li>
                  <li>• Marthandam Education Hub</li>
                  <li>• Kanyakumari Town & Surrounds</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Local Offerings</h3>
                <ul className="text-xs text-slate-500 space-y-1">
                  <li>• Weekly ChatCircle Periods</li>
                  <li>• Story Carpet Competitions</li>
                  <li>• Summer Literacy Festivals</li>
                  <li>• NEP 2020 Teacher Seminars</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Info card */}
          <div className="lg:col-span-5 bg-slate-50 p-8 rounded-3xl border border-slate-100 space-y-6 text-left">
            <h2 className="text-lg font-bold text-slate-950">Local Head Office</h2>
            
            <div className="space-y-4 text-xs text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  R.K. Nadar Building,<br />
                  Post Office Junction, Court Road,<br />
                  Kuzhithurai, Kanyakumari – 629163
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={18} className="text-primary shrink-0" />
                <span>
                  <a href="tel:+916380111799" className="hover:text-primary">+91 63801 11799</a> /{" "}
                  <a href="tel:+917902998534" className="hover:text-primary">+91 79029 98534</a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={18} className="text-primary shrink-0" />
                <span>indriyanalamarakattalai@gmail.com</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/50">
              <Link 
                href="/contact"
                className="px-5 py-3 bg-slate-900 hover:bg-slate-950 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <span>View Office Location Map</span>
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Programs offered locally */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6 text-left">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Programs for Schools in Nagercoil, Marthandam &amp; Kuzhithurai</h2>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed max-w-3xl">
            Choose one weekly program, combine several into a year-long plan, or start with a single workshop. Sessions can begin bilingually in Tamil and English so that every student takes part.
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {programsData.map((program) => (
            <li key={program.slug}>
              <Link
                href={`/programs/${program.slug}`}
                className="group block h-full p-5 rounded-2xl border border-slate-100 hover:border-primary/30 hover:shadow-md transition-all"
              >
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">{program.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-1">{program.tagline}</p>
                <p className="text-[11px] text-slate-500 mt-3">{program.duration} • {program.frequency}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Local FAQs accordion */}
      <section className="bg-slate-50 py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion 
            items={localFAQs} 
            title="Kanyakumari Programs - FAQ"
            subtitle="Programs, session length, cost, languages and booking for local schools."
          />
        </div>
      </section>

      {/* Universal CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <CTABanner />
      </div>

    </div>
  );
}
