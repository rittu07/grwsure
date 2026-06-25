"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Award, BookOpen, Users, CheckCircle2, ChevronRight } from "lucide-react";
import CTABanner from "@/components/CTABanner";
import FAQAccordion from "@/components/FAQAccordion";

const localFAQs = [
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
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Student Development Programs in Kanyakumari
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Bringing activity-based soft skills training, storytelling, and professional teacher training to schools across Kuzhithurai, Nagercoil, and Marthandam.
        </p>
      </section>

      {/* Target Keywords Copy blocks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <h3 className="text-2xl font-bold text-slate-900 leading-tight">
              Syllabus Enrichment for Schools in Southern Tamil Nadu
            </h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              If you are looking for professional **student development programs in Kanyakumari**, or seeking custom **school workshops in Kanyakumari** that align with NEP 2020 guidelines, HappyMinds IN is your local partner. Sponsored by Grwsure, our team conducts in-person classes that fit directly into your school timetable.
            </p>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              We also host certified **teacher training in Kanyakumari**, helping local educators adopt experiential science and humanities teaching templates, non-punitive classroom management skills, and Socratic questioning methods.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Local Coverage</h4>
                <ul className="text-xs text-slate-500 space-y-1">
                  <li>• Kuzhithurai & Court Road</li>
                  <li>• Nagercoil School Clusters</li>
                  <li>• Marthandam Education Hub</li>
                  <li>• Kanyakumari Town & Surrounds</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Local Offerings</h4>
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
            <h3 className="text-lg font-bold text-slate-950">Local Head Office</h3>
            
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
                <span>+91 63801 11799 / +91 79029 98534</span>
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

      {/* Local FAQs accordion */}
      <section className="bg-slate-50 py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion 
            items={localFAQs} 
            title="Kanyakumari Programs - FAQ"
            subtitle="Local curriculum execution, fees, and travel details."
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
