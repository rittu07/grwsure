"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { openProposalModal } from "@/utils/modal";

// Listed here rather than imported so the full program data stays out of the client bundle.
const programLinks = [
  { name: "ChatCircle Speaking Program", href: "/programs/chatcircle" },
  { name: "Public Speaking", href: "/programs/public-speaking-academy" },
  { name: "Story Carpet", href: "/programs/story-carpet" },
  { name: "Reading Club", href: "/programs/reading-club" },
  { name: "Creative Writing", href: "/programs/creative-writing-studio" },
  { name: "Theatre Classroom", href: "/programs/theatre-communication" },
  { name: "Student Workshops", href: "/programs/student-workshops" },
  { name: "Teacher Training", href: "/programs/teacher-workshops" },
  { name: "Parent Workshops", href: "/programs/parent-workshops" },
  { name: "Inter-School Competitions", href: "/programs/inter-school-competition" },
  { name: "School Design Consultancy", href: "/programs/school-design-consultancy" },
  { name: "Our Trainers", href: "/team" },
  { name: "Testimonials", href: "/testimonials" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;

    setIsSubmitting(true);
    // Simulate subscribe API
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setIsSubscribed(true);
      setEmail("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Organization Intro */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img loading="lazy" src="/logo.jpeg" className="h-14 w-auto object-contain rounded-xl bg-white p-1.5" alt="HappyMinds IN" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              An initiative of Grwsure focusing on building communication, critical thinking, creative expression, and student leadership through activity-based learning.
            </p>
            <div className="text-[10px] text-slate-500 border-t border-slate-900 pt-3">
              Trust Reg No: Book IV 195/2018 <br />
              Kanyakumari District, Tamil Nadu
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5">Quick Links</h3>
            <ul className="space-y-3 text-xs">
              <li>
                <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={10} className="text-slate-700 group-hover:text-primary transition-colors" />
                  <span>Home Page</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={10} className="text-slate-700 group-hover:text-primary transition-colors" />
                  <span>About & Team</span>
                </Link>
              </li>
              <li>
                <Link href="/impact" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={10} className="text-slate-700 group-hover:text-primary transition-colors" />
                  <span>Our Student Impact</span>
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={10} className="text-slate-700 group-hover:text-primary transition-colors" />
                  <span>Featured Programs</span>
                </Link>
              </li>
              <li>
                <Link href="/partnership" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={10} className="text-slate-700 group-hover:text-primary transition-colors" />
                  <span>School Partnerships</span>
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={10} className="text-slate-700 group-hover:text-primary transition-colors" />
                  <span>Educational Blog</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Address */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5">Contact Details</h3>
            <div className="space-y-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-400">
                  R.K. Nadar Building,<br />
                  Post Office Junction, Court Road,<br />
                  Kuzhithurai, Kanyakumari – 629163
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-primary shrink-0" />
                <div className="flex flex-col text-slate-400">
                  <a href="tel:+916380111799" className="hover:text-primary transition-colors">+91 63801 11799</a>
                  <a href="tel:+917902998534" className="hover:text-primary transition-colors">+91 79029 98534</a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-primary shrink-0" />
                <a href="mailto:indriyanalamarakattalai@gmail.com" className="hover:text-primary transition-colors text-slate-400">
                  indriyanalamarakattalai@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5">Newsletter</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Stay updated with pedagogical insights, storytelling resources, and program launches in Kanyakumari.
            </p>

            {isSubscribed ? (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-2.5 text-xs text-primary-light">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>Thank you! You are subscribed.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-4 pr-10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="absolute right-1 top-1 bottom-1 px-3 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors flex items-center justify-center"
                    aria-label="Subscribe"
                  >
                    {isSubmitting ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      <Send size={12} />
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Program links */}
        <nav aria-label="Programs" className="mt-12 pt-8 border-t border-slate-900">
          <ul className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-slate-400">
            {programLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-primary transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} HappyMinds IN. All rights reserved.
          </div>
          <div className="flex items-center gap-5">
            <span className="cursor-pointer hover:text-slate-300" onClick={() => openProposalModal()}>
              Request Proposal
            </span>
            <Link href="/contact" className="hover:text-slate-300">
              Office Map
            </Link>
            <Link href="/locations/kanyakumari" className="hover:text-slate-300">
              Programs in Kanyakumari
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
