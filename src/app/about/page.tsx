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
    desc: "Unlocking imagination as a path to learning and problem-solving.",
    icon: Lightbulb
  },
  {
    title: "Communication",
    desc: "Enabling clear, logical, and confident self-expression.",
    icon: MessageSquare
  },
  {
    title: "Empathy",
    desc: "Fostering respect, active listening, and peer-to-peer appreciation.",
    icon: Heart
  },
  {
    title: "Leadership",
    desc: "Developing self-regulation, accountability, and group coordination.",
    icon: Crown
  },
  {
    title: "Collaboration",
    desc: "Encouraging group problem-solving and collective growth.",
    icon: Users
  },
  {
    title: "Lifelong Learning",
    desc: "Inspiring curiosity, reading focus, and continuous self-improvement.",
    icon: BookOpen
  }
];

export default function About() {
  return (
    <div className="flex flex-col gap-20 py-12 font-sans">
      
      {/* Hero Header */}
      <motion.section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          About HappyMinds IN
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Our Story, Mission, & Team
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Learn how our parenting company Grwsure built HappyMinds to make confidence and creative expression accessible to every school child.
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
            <h3 className="text-2xl font-bold text-slate-900">Grwsure</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              HappyMinds IN is a specialized student development initiative founded and sponsored by **Grwsure**, a registered non-governmental organization (NGO) dedicated to educational welfare and community advancement in Southern Tamil Nadu (Trust Reg Book IV 195/2018).
            </p>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              Recognizing that standard rote-learning syllabus methods often leave students with communication barriers and stage anxiety, the trust launched HappyMinds. Our goal is to transform classrooms into interactive labs where children learn by doing—building speech fluency, logical confidence, reading stamina, and positive emotional skills.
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
                  <h4 className="font-bold text-slate-950 text-sm md:text-base leading-none">Our Mission</h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    To cultivate 21st-century soft skills—fluency, creative thinking, collaborative leadership, and reading habits—in students through structured activity-based modules.
                  </p>
                </div>
              </div>

              {/* Vision */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                  <Compass size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-950 text-sm md:text-base leading-none">Our Vision</h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    To build a progressive school ecosystem across South India where youth are empowered, resilient, and ready to lead future societies with emotional intelligence.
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
            <h3 className="text-2xl font-bold text-slate-900 font-poppins">Core Values</h3>
            <p className="text-xs text-slate-500">
              The foundational ideas that direct our pedagogy and student workshops.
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
                  <h4 className="font-bold text-slate-900 text-sm md:text-base">{val.title}</h4>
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
            <h3 className="text-2xl font-bold text-slate-900 font-poppins">Resource Persons</h3>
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
                <img
                  src={member.image}
                  alt={member.name}
                  className="max-w-full max-h-full object-contain rounded-2xl shadow-sm bg-white"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex flex-col">
                  <h4 className="font-extrabold text-slate-950 text-sm md:text-base leading-tight">{member.name}</h4>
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

      {/* Universal CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <CTABanner />
      </div>

    </div>
  );
}
