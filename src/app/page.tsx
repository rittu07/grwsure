"use client";

import React from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  CheckCircle2, 
  MessageSquare, 
  Brain, 
  Award, 
  BookOpen, 
  Users, 
  TrendingUp, 
  HelpCircle,
  Play,
  HeartHandshake,
  Handshake,
  Image,
  Calendar,
  Newspaper,
  Phone
} from "lucide-react";
import Counter from "@/components/Counter";
import Testimonials from "@/components/Testimonials";
import FAQAccordion from "@/components/FAQAccordion";
import { openProposalModal } from "@/utils/modal";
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

const partnerSchools = [
  { name: "St. Joseph's Higher Secondary School", location: "Kanyakumari" },
  { name: "Matriculation Academy", location: "Kuzhithurai" },
  { name: "V.N.S. Memorial Trust Schools", location: "Tamil Nadu" },
  { name: "Saint Mary's School", location: "Nagercoil" },
  { name: "Kanyakumari Public School", location: "Kanyakumari" }
];

const homeFAQs = [
  {
    question: "What is HappyMinds IN?",
    answer: "HappyMinds IN is a student development initiative by Grwsure. We focus on building key life skills—communication, creativity, critical thinking, and leadership—through activity-based classroom programs rather than traditional tests or rote lecturing."
  },
  {
    question: "How do your programs fit into the school academic timetable?",
    answer: "Our core programs, such as HappyMinds ChatCircle, are designed as 45-minute modular periods. We work with administrators to fit these sessions into the school's weekly co-curricular (CCA) or language laboratory slots, ensuring zero disruption to board syllabus schedules."
  },
  {
    question: "Is the curriculum aligned with the National Education Policy (NEP 2020)?",
    answer: "Yes, entirely. NEP 2020 strongly advocates for experiential learning and formative assessment of soft skills. HappyMinds programs act as a plug-and-play solution for schools to meet these new guidelines."
  },
  {
    question: "How do you measure student impact?",
    answer: "We conduct baseline and endline evaluations of student communication confidence, vocabulary range, and group participation. Schools receive detailed term-wise impact assessment reports containing qualitative metrics."
  },
  {
    question: "How can our school schedule a proposal or consultation?",
    answer: "Simply click 'Request School Proposal' anywhere on our website, fill out the quick contact form, and our Project Head will coordinate an online or physical meeting to present our syllabus and customized package plans."
  }
];

export default function Home() {
  return (
    <div className="flex flex-col gap-20 overflow-hidden font-sans">
      
      {/* 1. HERO SECTION WITH VIDEO BACKGROUND OR HIGH-END MOCKUP */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-950 text-white overflow-hidden py-20">
        {/* Background Video Loop (Royalty-free CDN loop for school environment) */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-20 pointer-events-none"
            poster="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1920&q=80"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-children-in-a-classroom-studying-with-a-tablet-42686-large.mp4" type="video/mp4" />
          </video>
          {/* Subtle colored gradients */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-slate-950 via-slate-950/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            className="max-w-3xl space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Big Logo in Hero Section */}
            <div className="bg-white p-4 rounded-3xl border border-white/20 shadow-2xl inline-block mb-2 text-left">
              <img 
                src="/happyminds/logo.jpeg" 
                alt="HappyMinds IN Logo" 
                className="h-28 sm:h-36 md:h-44 w-auto object-contain rounded-2xl"
              />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-white font-poppins">
              Empowering Young Minds <br className="hidden sm:inline" />
              <span className="text-primary-light">for Tomorrow</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              Building confidence, communication, creativity, and leadership skills among school students through progressive activity-based learning programs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/programs"
                className="px-6 py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-lg hover:shadow-primary/20 flex items-center justify-center gap-2"
              >
                <span>Explore Programs</span>
                <ArrowRight size={14} />
              </Link>
              <button
                onClick={() => openProposalModal()}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <span>Partner With Us</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Mouse indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block text-slate-500 animate-bounce">
          <div className="w-5 h-8 border-2 border-slate-500 rounded-full flex justify-center pt-1">
            <span className="w-1.5 h-1.5 bg-slate-500 rounded-full"></span>
          </div>
        </div>
      </section>

      {/* 2. IMPACT SECTION: ANIMATED STATS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-28 relative z-20">
        <motion.div 
          className="glass-panel shadow-2xl rounded-3xl p-6 md:p-10 border border-slate-100"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
            <div className="p-4 space-y-1">
              <div className="text-2xl md:text-4xl font-extrabold text-primary font-poppins">
                <Counter target={1000} suffix="+" />
              </div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Students Impacted</p>
            </div>
            <div className="p-4 pt-8 lg:pt-4 space-y-1">
              <div className="text-2xl md:text-4xl font-extrabold text-secondary font-poppins">
                <Counter target={50} suffix="+" />
              </div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Workshops Conducted</p>
            </div>
            <div className="p-4 pt-8 lg:pt-4 space-y-1">
              <div className="text-2xl md:text-4xl font-extrabold text-accent font-poppins">
                <Counter target={10} suffix="+" />
              </div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Development Programs</p>
            </div>
            <div className="p-4 pt-8 lg:pt-4 space-y-1">
              <div className="text-2xl md:text-4xl font-extrabold text-slate-900 font-poppins">
                <Counter target={100} suffix="%" />
              </div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Student Engagement</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. ABOUT HAPPYMINDS BRIEF */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80"
                alt="Students learning and speaking in school circle"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Absolute accent card */}
            <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-5 rounded-2xl shadow-xl max-w-xs border border-white/10 hidden sm:block">
              <HeartHandshake className="text-primary-light mb-2" size={24} />
              <div className="text-xs font-bold font-poppins">Registered Trust Initiative</div>
              <p className="text-[10px] text-slate-400 mt-1">
                HappyMinds IN is a certified educational platform sponsored by Grwsure.
              </p>
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-7 space-y-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
              Our Identity
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">
              Activity-Based Growth Over Classroom Monotony
            </h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              HappyMinds IN is a specialized educational initiative of Grwsure focused on developing communication, creativity, critical thinking, leadership, and emotional intelligence among school students. 
            </p>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              We understand that standard classroom settings leave little room for students to present ideas, deal with social anxiety, or build reading focus. Through structured circles, debates, theatre exercises, and professional workshops, we make learning active and confidence accessible.
            </p>
            <div className="flex gap-4 pt-3">
              <Link
                href="/about"
                className="text-xs font-bold text-primary hover:text-primary-dark transition-colors flex items-center gap-1 group"
              >
                <span>Read Our Full Story</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. WHY CHOOSE HAPPYMINDS (6 CARD GRID) */}
      <section className="bg-slate-50 py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider bg-secondary/10 px-3 py-1 rounded-full">
              Key Focus Areas
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Core Competencies We Develop
            </h3>
            <p className="text-xs md:text-sm text-slate-500">
              Traditional education trains memory. We train the critical skills that actually build leaders.
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Card 1 */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <MessageSquare size={20} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Communication Skills</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Building public speaking capabilities, structured debates, vocal projection, and elimination of stage fear.
              </p>
            </motion.div>
            {/* Card 2 */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                <Brain size={20} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Creative Thinking</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Inspiring imagination through structured storytelling, acting improvisation, and design-thinking exercises.
              </p>
            </motion.div>
            {/* Card 3 */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                <Award size={20} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Leadership Development</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Teaching decision-making, team negotiation, active listening, and responsibilities via group roleplay.
              </p>
            </motion.div>
            {/* Card 4 */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-900/10 text-slate-900 flex items-center justify-center">
                <BookOpen size={20} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Reading Habits</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Cultivating independent reading, vocabulary collection, Socratic discussions, and textual analysis.
              </p>
            </motion.div>
            {/* Card 5 */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Users size={20} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Parent Engagement</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Facilitating workshops on positive parenting, managing screen time, and fostering growth mindsets at home.
              </p>
            </motion.div>
            {/* Card 6 */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Teacher Development</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Empowering staff with classroom activities, formative assessment structures, and active learning models.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. FEATURED PROGRAMS (CARDS WITH ROUTING) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
              Syllabus Modules
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Featured Programs
            </h3>
            <p className="text-xs text-slate-500 max-w-md">
              Explore our core school programs designed for grades 1-12, teachers, and school promoters.
            </p>
          </div>
          <Link
            href="/programs"
            className="px-5 py-2.5 border border-slate-200 hover:border-primary hover:text-primary rounded-xl text-xs font-bold transition-all flex items-center gap-1 shrink-0"
          >
            <span>View All Programs</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Program 1 */}
          <motion.div 
            variants={fadeInUp}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 transition-all flex flex-col justify-between"
          >
            <div className="p-6 space-y-4">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-2.5 py-1 rounded inline-block">
                Grades 4-8 • Weekly
              </div>
              <h4 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">HappyMinds ChatCircle</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Activity-based classroom circle sessions focused on fluent dialogue, public speaking confidence, and structured logical arguments.
              </p>
            </div>
            <div className="p-6 pt-0 border-t border-slate-50/50 flex justify-between items-center mt-auto">
              <Link href="/programs/chatcircle" className="text-xs font-bold text-primary hover:text-primary-dark transition-colors flex items-center gap-1">
                <span>Learn Details</span>
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
          
          {/* Program 2 */}
          <motion.div 
            variants={fadeInUp}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 transition-all flex flex-col justify-between"
          >
            <div className="p-6 space-y-4">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-2.5 py-1 rounded inline-block">
                Grades 1-8 • Creative
              </div>
              <h4 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">Story Carpet</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                A public speaking and storytelling course training children in vocal project, pitch modification, and narrative setup.
              </p>
            </div>
            <div className="p-6 pt-0 border-t border-slate-50/50 flex justify-between items-center mt-auto">
              <Link href="/programs/story-carpet" className="text-xs font-bold text-primary hover:text-primary-dark transition-colors flex items-center gap-1">
                <span>Learn Details</span>
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Program 3 */}
          <motion.div 
            variants={fadeInUp}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 transition-all flex flex-col justify-between"
          >
            <div className="p-6 space-y-4">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-2.5 py-1 rounded inline-block">
                Grades 3-8 • Focus
              </div>
              <h4 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">Reading Club</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Guided literature circles designed to build independent reading habits, vocabulary mapping, and critical analytical debate.
              </p>
            </div>
            <div className="p-6 pt-0 border-t border-slate-50/50 flex justify-between items-center mt-auto">
              <Link href="/programs/reading-club" className="text-xs font-bold text-primary hover:text-primary-dark transition-colors flex items-center gap-1">
                <span>Learn Details</span>
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 6. PROCESS SECTION */}
      <section className="bg-slate-900 text-white py-16 w-full relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-primary-light uppercase tracking-wider bg-primary/20 border border-primary/30 px-3 py-1 rounded-full">
              How We Work
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold font-poppins">
              Program Implementation Process
            </h3>
            <p className="text-xs text-slate-400">
              A structured implementation model designed to ensure smooth execution, active student participation, and measurable learning outcomes.
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Step 1 */}
            <motion.div variants={fadeInUp} className="space-y-4 relative">
              <div className="text-5xl font-extrabold text-primary/30 font-mono">01</div>
              <h4 className="text-base font-bold text-white">School Consultation</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                We begin by understanding your school’s vision, academic goals, timetable, and student requirements. Together, we identify the most suitable implementation strategy.
              </p>
            </motion.div>
            
            {/* Step 2 */}
            <motion.div variants={fadeInUp} className="space-y-4 relative">
              <div className="text-5xl font-extrabold text-secondary/30 font-mono">02</div>
              <h4 className="text-base font-bold text-white">Program Planning</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Our academic team prepares a customized implementation plan, including class schedules, learning resources, teacher coordination, and assessment timelines.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div variants={fadeInUp} className="space-y-4 relative">
              <div className="text-5xl font-extrabold text-accent/30 font-mono">03</div>
              <h4 className="text-base font-bold text-white">Student Engagement</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Through interactive classroom sessions, creative activities, storytelling, public speaking, and collaborative learning, students actively develop their English communication and essential life skills.
              </p>
            </motion.div>

            {/* Step 4 */}
            <motion.div variants={fadeInUp} className="space-y-4 relative">
              <div className="text-5xl font-extrabold text-white/10 font-mono">04</div>
              <h4 className="text-base font-bold text-white">Impact Assessment</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                We measure student progress through continuous assessments, performance reports, vocabulary tracking, participation records, and comprehensive feedback shared with the school.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 7. PARTNER SCHOOLS LOGOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-4">
        <div className="text-center mb-8">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Trusted by Schools Across Tamil Nadu</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center justify-items-center">
          {partnerSchools.map((school, i) => (
            <div key={i} className="p-4 rounded-xl border border-slate-100 bg-slate-50 text-center w-full max-w-[180px] hover:bg-slate-100 transition-colors">
              <div className="text-[10px] font-bold text-slate-900 leading-snug">{school.name}</div>
              <div className="text-[9px] text-slate-400 mt-1">{school.location}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS SECTION */}
      <section className="bg-white py-6 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6 space-y-2">
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
              Voices of Trust
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              What School Heads and Parents Say
            </h3>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* 9. SCHOOL PARTNERSHIP CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-4">
        <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-left">
            <h4 className="text-2xl md:text-3xl font-extrabold font-poppins">Bring HappyMinds to Your School</h4>
            <p className="text-xs md:text-sm text-slate-100 leading-relaxed">
              Schedule a consultation with our soft skills trainers and receive a comprehensive curriculum blueprint and quote.
            </p>
          </div>
          <button
            onClick={() => openProposalModal()}
            className="px-6 py-3.5 bg-white text-slate-900 hover:bg-slate-50 rounded-xl text-xs font-bold shadow-lg transition-all shrink-0 hover:-translate-y-0.5"
          >
            Request School Proposal
          </button>
        </div>
      </section>

      {/* 9.5 EXPLORE OUR RESOURCE DIRECTORY / NAVIGATION HUB */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
            Quick Directory
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight font-poppins">
            Explore More of HappyMinds
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
            Navigate to our specialized sections to learn more about our partnerships, events, school galleries, educational articles, and contact details.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Card 1: Partnership */}
          <motion.div variants={fadeInUp} whileHover={{ y: -5 }} className="h-full">
            <Link href="/partnership" className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-primary/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full text-left">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Handshake size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-950 text-sm sm:text-base group-hover:text-primary transition-colors">Partnership</h4>
                  <p className="text-xs text-slate-505 leading-relaxed">Bring activity-based programs, syllabus, and trainer modules to your school campus.</p>
                </div>
              </div>
              <div className="text-xs font-bold text-primary pt-4 flex items-center gap-1 group/btn mt-auto">
                <span>View Packages</span>
                <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>

          {/* Card 2: Gallery */}
          <motion.div variants={fadeInUp} whileHover={{ y: -5 }} className="h-full">
            <Link href="/gallery" className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-secondary/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full text-left">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <Image size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-950 text-sm sm:text-base group-hover:text-secondary transition-colors">Media Gallery</h4>
                  <p className="text-xs text-slate-505 leading-relaxed">Browse photos of classroom circles, student debates, and storytelling sessions.</p>
                </div>
              </div>
              <div className="text-xs font-bold text-secondary pt-4 flex items-center gap-1 group/btn mt-auto">
                <span>Browse Photos</span>
                <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>

          {/* Card 3: Events */}
          <motion.div variants={fadeInUp} whileHover={{ y: -5 }} className="h-full">
            <Link href="/events" className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-accent/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full text-left">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-accent/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <Calendar size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-950 text-sm sm:text-base group-hover:text-accent transition-colors">Upcoming Events</h4>
                  <p className="text-xs text-slate-505 leading-relaxed">Check and register for upcoming bootcamps, teacher seminars, and student festivals.</p>
                </div>
              </div>
              <div className="text-xs font-bold text-accent pt-4 flex items-center gap-1 group/btn mt-auto">
                <span>View Calendar</span>
                <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>

          {/* Card 4: Blog */}
          <motion.div variants={fadeInUp} whileHover={{ y: -5 }} className="h-full">
            <Link href="/blog" className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-slate-900/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full text-left">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-slate-900/10 text-slate-900 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                  <Newspaper size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-950 text-sm sm:text-base group-hover:text-slate-900 transition-colors">Insights Blog</h4>
                  <p className="text-xs text-slate-505 leading-relaxed">Read about positive parenting tips, screen-time habits, and active pedagogy templates.</p>
                </div>
              </div>
              <div className="text-xs font-bold text-slate-950 pt-4 flex items-center gap-1 group/btn mt-auto">
                <span>Read Articles</span>
                <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>

          {/* Card 5: Contact */}
          <motion.div variants={fadeInUp} whileHover={{ y: -5 }} className="h-full">
            <Link href="/contact" className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-primary/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full text-left">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Phone size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-950 text-sm sm:text-base group-hover:text-primary transition-colors">Get in Touch</h4>
                  <p className="text-xs text-slate-550 leading-relaxed">Find office locations, direct helpline numbers, email details, and maps direction.</p>
                </div>
              </div>
              <div className="text-xs font-bold text-primary pt-4 flex items-center gap-1 group/btn mt-auto">
                <span>Contact Us</span>
                <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="bg-slate-50 py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={homeFAQs} />
        </div>
      </section>

    </div>
  );
}
