"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2, ShieldCheck, Loader2, MessageCircle } from "lucide-react";
import { submitToWeb3Forms } from "@/utils/forms";
import FAQAccordion from "@/components/FAQAccordion";

const contactFAQs = [
  {
    question: "What should I include when I contact HappyMinds?",
    answer: "Tell us your school name and location, the grades and approximate number of students, the program or skill you are interested in, and the month you would like to begin."
  },
  {
    question: "What happens after a school sends an enquiry?",
    answer: "Our team first discusses your goals, timetable and student needs. We then suggest suitable programs and prepare a customised proposal for your school."
  },
  {
    question: "Which areas do you serve?",
    answer: "Our office is in Kuzhithurai, and we conduct in-person sessions in schools across Kanyakumari district, including Marthandam, Nagercoil and Kanyakumari. Schools elsewhere in Tamil Nadu are welcome to ask about availability."
  },
  {
    question: "Can we visit the office?",
    answer: "Yes. School administrators can visit us at R.K. Nadar Building, Post Office Junction, Court Road, Kuzhithurai. Please call +91 63801 11799 first to arrange a time."
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    const phoneRegex = /^[0-9+\s-]{10,15}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      tempErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitToWeb3Forms(formData, `Contact Form: ${formData.subject}`);
      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch (err) {
      console.error(err);
      const errMsg = err instanceof Error ? err.message : "Failed to send message. Please try again later.";
      setSubmitError(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello! I am contacting you from the HappyMinds IN website contact page. I'd like to get in touch with you."
    );
    window.open(`https://wa.me/916380111799?text=${message}`, "_blank");
  };

  return (
    <div className="flex flex-col gap-20 py-12 font-sans text-left">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          Get in Touch
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Contact HappyMinds, Kuzhithurai
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Questions about curriculum modules, pricing packages, or sponsoring? Send us a message or visit our office.
        </p>
      </section>

      {/* Grid of contact details & form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100/50 space-y-6">
              <h2 className="text-lg font-bold text-slate-950 font-poppins">Office Details</h2>
              
              <div className="space-y-5 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-bold text-slate-900">Physical Address</div>
                    <p className="leading-relaxed">
                      R.K. Nadar Building,<br />
                      Post Office Junction, Court Road,<br />
                      Kuzhithurai, Kanyakumari – 629163
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={20} className="text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-bold text-slate-900">Phone Contacts</div>
                    <p>+91 63801 11799</p>
                    <p>+91 79029 98534</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail size={20} className="text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-bold text-slate-900">Email Correspondence</div>
                    <a href="mailto:indriyanalamarakattalai@gmail.com" className="hover:text-primary transition-colors">
                      indriyanalamarakattalai@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/50 flex flex-col gap-3">
                <button
                  onClick={handleWhatsApp}
                  className="w-full py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 focus:outline-none"
                >
                  <MessageCircle size={15} className="fill-white stroke-none" />
                  <span>Chat on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 shadow-xl p-8">
            {isSuccess ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Message Sent!</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                  Thank you for writing. Our trust representatives will review your query and reply back shortly.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2.5 bg-primary text-white rounded-xl text-xs font-bold focus:outline-none"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Anand R."
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50/50 focus:outline-none ${
                        errors.name ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:ring-primary"
                      }`}
                    />
                    {errors.name && <span className="text-[10px] text-red-500 mt-1 block">{errors.name}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50/50 focus:outline-none ${
                        errors.phone ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:ring-primary"
                      }`}
                    />
                    {errors.phone && <span className="text-[10px] text-red-500 mt-1 block">{errors.phone}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      placeholder="e.g. contact@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50/50 focus:outline-none ${
                        errors.email ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:ring-primary"
                      }`}
                    />
                    {errors.email && <span className="text-[10px] text-red-500 mt-1 block">{errors.email}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Subject Topic *</label>
                    <input
                      type="text"
                      placeholder="e.g. Syllabus book details"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50/50 focus:outline-none ${
                        errors.subject ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:ring-primary"
                      }`}
                    />
                    {errors.subject && <span className="text-[10px] text-red-500 mt-1 block">{errors.subject}</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Message Detail</label>
                  <textarea
                    rows={3}
                    placeholder="Provide detailed query information here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50/50 focus:outline-none"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                  {submitError && (
                    <div className="text-xs text-red-500 text-center font-semibold bg-red-50 py-2.5 rounded-xl border border-red-100/50">
                      {submitError}
                    </div>
                  )}
                  <div className="flex items-center gap-1 text-[9px] text-slate-400">
                    <ShieldCheck size={14} className="text-primary" />
                    <span>NGO Registered trust validation parameters.</span>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 focus:outline-none"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={13} />
                        <span>Send Contact Form</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* Embedded Map section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-[350px]">
        <div className="w-full h-full rounded-3xl overflow-hidden border border-slate-200/50 shadow-inner">
          <iframe
            title="HappyMinds Kuzhithurai Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.7483756285437!2d77.19830567605929!3d8.328325699411985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05a6ef67e804f9%3A0xc3c9451d074e5088!2sKuzhithurai%20Post%20Office!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>


      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <FAQAccordion
          items={contactFAQs}
          title="Before You Get in Touch"
          subtitle="What to tell us, what happens next and where we work."
        />
      </section>

    </div>
  );
}
