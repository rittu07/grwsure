"use client";

import React from "react";
import { teamMembers } from "@/data/team";
import { Mail, GraduationCap, Award, Compass, Send } from "lucide-react";
import { openProposalModal } from "@/utils/modal";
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

export default function Team() {
  return (
    <div className="flex flex-col gap-20 py-12 font-sans">
      
      {/* Header */}
      <motion.section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4"
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          Resource Persons
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Meet Our Communication & Language Trainers
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Our specialized team combines soft skills certifications, language teaching credentials, and child psychology training to deliver outstanding co-curricular growth.
        </p>
      </motion.section>

      {/* Profiles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {teamMembers.map((member, idx) => (
            <motion.div 
              key={idx} 
              variants={fadeInUp}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Photo */}
                <div className="w-full aspect-[4/3] bg-slate-50 relative overflow-hidden flex items-center justify-center p-3">
                  <img loading="lazy"
                    src={member.image}
                    alt={member.name}
                    className="max-w-full max-h-full object-contain rounded-2xl shadow-sm bg-white"
                  />
                  <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-xl border border-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
                    {member.specialty}
                  </div>
                </div>

                {/* Profile info */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <h2 className="text-lg font-extrabold text-slate-950 leading-tight">
                      {member.name}
                    </h2>
                    <div className="text-xs text-primary font-bold">
                      {member.role}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {member.bio}
                  </p>

                  <div className="pt-4 border-t border-slate-50/50 space-y-2.5 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <GraduationCap size={15} className="text-slate-400" />
                      <span>Certified Soft Skills & Language Trainer</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award size={15} className="text-slate-400" />
                      <span>Grwsure Resource Specialist</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Action */}
              <div className="p-6 pt-0 mt-auto">
                <button
                  onClick={() => openProposalModal(member.name)}
                  className="w-full py-3 border border-slate-200 hover:border-primary hover:text-primary rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 focus:outline-none"
                >
                  <Send size={12} />
                  <span>Book Session with {member.name.split(" ")[0]}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Trust credentials block */}
      <section className="bg-slate-50 py-16 w-full">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <Compass className="text-primary mx-auto" size={32} />
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-poppins">Our Standards of Instruction</h2>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-2xl mx-auto">
            All HappyMinds resource persons undergo background checks, child protection instruction, and systematic curriculum audits by Grwsure. We focus on building a safe, inclusive, and positive growth environment in every classroom circle.
          </p>
        </div>
      </section>

      {/* Universal CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <CTABanner />
      </div>

    </div>
  );
}
