"use client";

import React, { useState } from "react";
import { Send, Download, CheckCircle2, ShieldCheck, Loader2, Calendar, FileText } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import { submitToWeb3Forms } from "@/utils/forms";

const packages = [
  {
    title: "Basic Curriculum Package",
    desc: "Everything your school needs to successfully implement the HappyMinds program in the classroom.",
    features: [
      "Grade-Specific Student Workbooks (Grades 4–8), developed according to the HappyMinds curriculum framework.",
      "Teacher’s Implementation Guide with detailed lesson plans, teaching strategies, classroom activities, and facilitation tips.",
      "Curriculum Blueprint outlining learning objectives, monthly themes, and expected outcomes.",
      "Student Assessment & Progress Tracking tools.",
      "Activity Resources for classroom engagement and performance-based learning.",
      "Official HappyMinds Student Certificates upon successful completion of the program.",
      "Implementation Support from the HappyMinds academic team."
    ]
  },
  {
    title: "Standard Active Integration",
    desc: "A fully supported implementation model where certified HappyMinds trainers deliver engaging classroom sessions while partnering with your school throughout the academic year.",
    features: [
      "Weekly 45-minute classroom sessions conducted by certified HappyMinds trainers.",
      "Direct implementation of the HappyMinds curriculum within your school’s timetable.",
      "Delivery of ChatCircle, Story Carpet, Reading Club, and other HappyMinds learning modules.",
      "Grade-specific student workbooks for every learner.",
      "Teacher implementation guides and curriculum resources.",
      "Baseline, continuous, and endline student assessments to measure communication, confidence, and language development.",
      "Progress reports with regular feedback for the school.",
      "Official HappyMinds Certificates for participating students.",
      "Eligibility to participate in HappyMinds Inter-School Competitions, Literary Festivals, and Showcase Events.",
      "Ongoing academic and implementation support from the HappyMinds team."
    ],
    isPopular: true
  },
  {
    title: "Comprehensive Enrichment Suite",
    desc: "The complete package including weekly student circles, termly parent parenting webinars, teacher pedagogy workshops, and space designs.",
    features: [
      "Full Weekly Student circles (ChatCircle, Theatre, Story Carpet).",
      "Termly Parent webinars on smartphone limits & exam stress.",
      "Quarterly Socratic Teacher training workshops.",
      "Full Campus spatial accessibility & design consultancies."
    ]
  }
];

const partnershipFAQs = [
  {
    question: "How do you coordinate with our school teachers?",
    answer: "Our trainers operate independently, bringing all session resources. We coordinate with school language teachers to align our speech focus with their English and Tamil vocabulary goals."
  },
  {
    question: "What is the cost of implementing HappyMinds?",
    answer: "Implementation costs depend on student count and package choices. We offer highly cost-effective per-student resource pricing for schools to make sure these soft skills programs are highly accessible."
  },
  {
    question: "Do you provide physical study materials?",
    answer: "Yes. Every student enrolled receives a physical Activity Circle booklet and Socratic reading packets designed by our curriculum project heads."
  }
];

export default function Partnership() {
  const [formData, setFormData] = useState({
    schoolName: "",
    contactPerson: "",
    phone: "",
    email: "",
    studentCount: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.schoolName.trim()) tempErrors.schoolName = "School name is required";
    if (!formData.contactPerson.trim()) tempErrors.contactPerson = "Contact person is required";
    
    const phoneRegex = /^[0-9+\s-]{10,15}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      tempErrors.phone = "Please enter a valid phone number";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    if (!formData.studentCount) tempErrors.studentCount = "Estimated student count is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitToWeb3Forms(formData, `Partnership Inquiry from ${formData.schoolName}`);
      setIsSuccess(true);
      setFormData({
        schoolName: "",
        contactPerson: "",
        phone: "",
        email: "",
        studentCount: "",
        message: ""
      });
    } catch (err) {
      console.error(err);
      const errMsg = err instanceof Error ? err.message : "Failed to submit request. Please try again later.";
      setSubmitError(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      const blob = new Blob([`HappyMinds IN - Proposal & Program Brochure\nThis document details the co-curricular active learning syllabus structures and pricing frameworks for school partnerships.\nFor hardcopies and consultations, contact the Trust Project Head at +91 63801 11799.`], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "happyminds_proposal_brochure.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-20 py-12 font-sans text-left">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          School Administrative Desk
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Bring HappyMinds to Your School
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Partner with Southern Tamil Nadu&rsquo;s leading student development initiative. Build confident speakers, active readers, and Socratic classrooms.
        </p>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 font-poppins">Integration Benefits</h3>
          <p className="text-xs text-slate-400">Why progressive school leaders trust HappyMinds IN.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
            <CheckCircle2 className="text-primary" size={24} />
            <h4 className="font-bold text-slate-900 text-sm md:text-base">NEP 2020 Alignment</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Plug-and-play active learning and formative soft-skill assessment modules meeting the experiential learning directives of the National Education Policy.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
            <CheckCircle2 className="text-secondary" size={24} />
            <h4 className="font-bold text-slate-900 text-sm md:text-base">Verified Progress Metrics</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every term, principals and correspondents receive detailed confidence charts, speaking project scores, and vocabulary logs for each student.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
            <CheckCircle2 className="text-accent-dark" size={24} />
            <h4 className="font-bold text-slate-900 text-sm md:text-base">Community Trust Credibility</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              As a registered Trust project (Grwsure), we focus on high-quality delivery, professional trainer monitoring, and local support.
            </p>
          </div>
        </div>
      </section>

      {/* Custom Packages */}
      <section className="bg-slate-50 py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 font-poppins">Integration Packages</h3>
            <p className="text-xs text-slate-500">Bespoke syllabus setups tailored for your campus capacity.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <div 
                key={idx} 
                className={`bg-white rounded-3xl p-6 border relative flex flex-col justify-between ${
                  pkg.isPopular 
                    ? "border-primary shadow-lg ring-1 ring-primary/20" 
                    : "border-slate-200/50 shadow-sm"
                }`}
              >
                {pkg.isPopular && (
                  <span className="absolute top-0 right-6 -translate-y-1/2 bg-primary text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Recommended Fit
                  </span>
                )}

                <div className="space-y-4">
                  <h4 className="text-base font-extrabold text-slate-900 leading-none">{pkg.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{pkg.desc}</p>
                  
                  <ul className="space-y-2 pt-4 border-t border-slate-50 text-xs text-slate-600">
                    {pkg.features.map((feat, fidx) => (
                      <li key={fidx} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-primary shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposal Request split layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Text & brochure */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900">Request a Proposal</h3>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
              Complete our administrative inquiry form. Our project coordinators will draft a custom syllabus booklet, schedule guidelines, and fee proposals tailored for your school cohort.
            </p>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-4">
              <div className="flex gap-3 items-center">
                <FileText className="text-primary" size={24} />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Download Information Deck</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Brochure PDF detailing program frameworks.</p>
                </div>
              </div>
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="w-full py-3 bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 focus:outline-none"
              >
                <Download size={13} className={isDownloading ? "animate-bounce" : ""} />
                <span>{isDownloading ? "Downloading Brochure..." : "Download Proposal PDF"}</span>
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 shadow-xl p-8">
            {isSuccess ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="text-xl font-bold text-slate-900">Thank You!</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                  Your school partnership proposal request has been received. Our project head will contact you within 24 hours.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2.5 bg-primary text-white rounded-xl text-xs font-bold"
                >
                  Request Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">School Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. St. Joseph's School"
                      value={formData.schoolName}
                      onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                      className={`w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50/50 ${
                        errors.schoolName ? "border-red-500" : "border-slate-200"
                      }`}
                    />
                    {errors.schoolName && <span className="text-[10px] text-red-500 mt-1 block">{errors.schoolName}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Person Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Dr. A. Mohan"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className={`w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50/50 ${
                        errors.contactPerson ? "border-red-500" : "border-slate-200"
                      }`}
                    />
                    {errors.contactPerson && <span className="text-[10px] text-red-500 mt-1 block">{errors.contactPerson}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Phone *</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50/50 ${
                        errors.phone ? "border-red-500" : "border-slate-200"
                      }`}
                    />
                    {errors.phone && <span className="text-[10px] text-red-500 mt-1 block">{errors.phone}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Email *</label>
                    <input
                      type="email"
                      placeholder="e.g. principal@school.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50/50 ${
                        errors.email ? "border-red-500" : "border-slate-200"
                      }`}
                    />
                    {errors.email && <span className="text-[10px] text-red-500 mt-1 block">{errors.email}</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Student Count *</label>
                  <select
                    value={formData.studentCount}
                    onChange={(e) => setFormData({ ...formData, studentCount: e.target.value })}
                    className={`w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50/50 ${
                      errors.studentCount ? "border-red-500" : "border-slate-200"
                    }`}
                  >
                    <option value="">Select range...</option>
                    <option value="Under 100">Under 100 students</option>
                    <option value="100-300">100 - 300 students</option>
                    <option value="300-600">300 - 600 students</option>
                    <option value="600+">600+ students</option>
                  </select>
                  {errors.studentCount && <span className="text-[10px] text-red-500 mt-1 block">{errors.studentCount}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Message Details</label>
                  <textarea
                    rows={3}
                    placeholder="Provide any specific timing requests or custom requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50/50"
                  />
                </div>

                <div className="pt-2 border-t border-slate-100 flex flex-col gap-3">
                  {submitError && (
                    <div className="text-xs text-red-500 text-center font-semibold bg-red-50 py-2.5 rounded-xl border border-red-100/50">
                      {submitError}
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                    <ShieldCheck size={14} className="text-primary" />
                    <span>NGO Registered trust validation parameters.</span>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <Send size={13} />
                        <span>Request School Proposal</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* FAQs */}
      <section className="bg-slate-50 py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion 
            items={partnershipFAQs} 
            title="Partnership - FAQ" 
            subtitle="Implementation structures, billing terms, and administrative support."
          />
        </div>
      </section>

    </div>
  );
}
