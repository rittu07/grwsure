"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, ShieldAlert, Sparkles, Target, Users, Lightbulb, MessageSquare, Heart, Crown, BookOpen } from "lucide-react";
import { teamMembers } from "@/data/team";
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

const coreValues = [
  {
    title: "Creativity",
    desc: "Encouraging imagination, innovation, and original thinking to approach challenges with confidence.",
    icon: Lightbulb
  },
  {
    title: "Communication",
    desc: "Building the ability to express ideas clearly, logically, and confidently through effective speaking and listening.",
    icon: MessageSquare
  },
  {
    title: "Empathy",
    desc: "Developing respect, emotional awareness, and appreciation for diverse perspectives.",
    icon: Heart
  },
  {
    title: "Leadership",
    desc: "Strengthening self-discipline, responsibility, decision-making, and the ability to inspire others.",
    icon: Crown
  },
  {
    title: "Collaboration",
    desc: "Promoting teamwork, mutual support, and collective problem-solving for shared success.",
    icon: Users
  },
  {
    title: "Lifelong Learning",
    desc: "Cultivating curiosity, reading habits, and a mindset of continuous growth and self-improvement.",
    icon: BookOpen
  }
];

export default function About() {
  return (
    <div className="flex flex-col gap-20 py-12 font-sans">
      
      {/* Hero Header */}
      <motion.section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4"
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          About HappyMinds
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          About HappyMinds: Our Story, Mission & Vision
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Learn how HappyMinds is transforming English language learning through creativity, confidence, and communication.
        </p>
      </motion.section>

      {/* Our Story Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            className="lg:col-span-6 space-y-5"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-2xl font-bold text-slate-900">HappyMinds</h2>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              HappyMinds is an educational initiative by Grwsure, created with a simple belief: every child deserves the confidence to communicate, think creatively, and express themselves without fear. Through engaging English language programs, we help schools nurture lifelong learners equipped for the future.
            </p>
            <h2 className="text-2xl font-bold text-slate-900 pt-2">About Grwsure</h2>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              Grwsure is an education-focused organization committed to developing innovative learning solutions for schools. Through research-driven programs, curriculum development, teacher support, and student engagement initiatives, Grwsure works to make quality education more practical, interactive, and meaningful.
            </p>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              Recognizing that many students understand English but hesitate to communicate confidently, Grwsure launched HappyMinds to transform English learning into an enjoyable and immersive classroom experience. By combining storytelling, public speaking, creative writing, collaborative activities, and performance-based learning, HappyMinds helps students build confidence, communication skills, creativity, and a lifelong love for learning.
            </p>
          </motion.div>
          <motion.div 
            className="lg:col-span-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 space-y-6">
              {/* Mission */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
                  <Target size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-950 text-sm md:text-base leading-none">Our Mission</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    To empower every student with the confidence to communicate effectively, think critically, and express themselves creatively through engaging, activity-based English language education.
                  </p>
                </div>
              </div>

              {/* Vision */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                  <Compass size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-950 text-sm md:text-base leading-none">Our Vision</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    To become a trusted educational partner for schools by creating confident communicators, independent learners, and future-ready students through innovative and impactful learning experiences.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-50 py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider bg-secondary/10 px-3 py-1 rounded-full">
              Our Compass
            </span>
            <h2 className="text-2xl font-bold text-slate-900 font-poppins">Core Values</h2>
            <p className="text-xs text-slate-500">
              The foundational principles that guide our pedagogy, curriculum, and student development initiatives.
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div 
                  key={idx} 
                  variants={fadeInUp}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-3 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm md:text-base">{val.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{val.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Trainer Resource Persons Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
              Professional Staff
            </span>
            <h2 className="text-2xl font-bold text-slate-900 font-poppins">Resource Persons</h2>
            <p className="text-xs text-slate-500 max-w-sm">
              Our qualified, certified trainers conduct activity sessions and teacher inductions.
            </p>
          </div>
          <Link
            href="/team"
            className="px-4 py-2 border border-slate-200 hover:border-primary hover:text-primary rounded-xl text-xs font-bold transition-all flex items-center gap-1 shrink-0"
          >
            <span>Meet All Educators</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {teamMembers.map((member, i) => (
            <motion.div 
              key={i} 
              variants={fadeInUp}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col hover:shadow-lg transition-all"
            >
              <div className="w-full aspect-[4/3] bg-slate-50 relative overflow-hidden flex items-center justify-center p-3">
                <img loading="lazy"
                  src={member.image}
                  alt={member.name}
                  className="max-w-full max-h-full object-contain rounded-2xl shadow-sm bg-white"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex flex-col">
                  <h3 className="font-extrabold text-slate-950 text-sm md:text-base leading-tight">{member.name}</h3>
                  <span className="text-xs text-primary font-bold mt-1 leading-none uppercase tracking-wider">
                    {member.role} • {member.specialty}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Project Experience Block */}
      <section className="bg-slate-50 py-16 w-full text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
              Key Collaborations
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-poppins">Project Experience</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              HappyMinds has contributed to educational video documentation projects in collaboration with <strong>AS Power Solution</strong>, supporting the development of learning resources for government institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex gap-5 items-start">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <BookOpen size={24} />
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 font-poppins">Tiruchirappalli City Corporation</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Educational video documentation project for student learning. Developed high-quality visual resources to assist municipal schools and students in their educational path.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex gap-5 items-start">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <Compass size={24} />
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 font-poppins">Chennai Metro Water – Kilpauk Water Treatment Plant</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Educational video documentation project showcasing water treatment processes and infrastructure, serving as an interactive learning guide for student educational visits.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-primary/5 rounded-2xl p-6 border border-primary/10 text-slate-700 text-xs sm:text-sm leading-relaxed">
            💡 <strong>Collaboration Impact:</strong> Through our collaboration with <strong>AS Power Solution</strong>, the HappyMinds team was involved in developing educational video documentation projects for Chennai City Corporation and Chennai Metro Water (Kilpauk Water Treatment Plant), creating learning resources for student educational visits.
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
