"use client";

import React, { useState, useEffect } from "react";
import { X, Send, CheckCircle2, Loader2, Calendar, ShieldCheck } from "lucide-react";
import { submitToWeb3Forms } from "@/utils/forms";

interface ProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProgram?: string;
}

export default function ProposalModal({ isOpen, onClose, defaultProgram = "" }: ProposalModalProps) {
  const [formData, setFormData] = useState({
    schoolName: "",
    contactPerson: "",
    phone: "",
    email: "",
    studentCount: "",
    programInterest: defaultProgram,
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (defaultProgram) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFormData((prev) => ({ ...prev, programInterest: defaultProgram }));
      }
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, defaultProgram]);

  if (!isOpen) return null;

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.schoolName.trim()) tempErrors.schoolName = "School name is required";
    if (!formData.contactPerson.trim()) tempErrors.contactPerson = "Contact person is required";
    
    // Simple phone check
    const phoneRegex = /^[0-9+\s-]{10,15}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      tempErrors.phone = "Please enter a valid phone number (10-15 digits)";
    }

    // Email check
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
      await submitToWeb3Forms(formData, `New Proposal Request from ${formData.schoolName}`);
      setIsSuccess(true);
      // Reset form
      setFormData({
        schoolName: "",
        contactPerson: "",
        phone: "",
        email: "",
        studentCount: "",
        programInterest: "",
        message: ""
      });
    } catch (err) {
      console.error(err);
      const errMsg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setSubmitError(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark overlay backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 transform transition-all animate-scale-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition-colors w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 z-10"
        >
          <X size={20} />
        </button>

        {isSuccess ? (
          // Success Response State
          <div className="p-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6 animate-pulse-slow">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Proposal Requested!</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6 max-w-sm">
              Thank you for reaching out to HappyMinds IN. Our Project Head will compile a customized activity program proposal and contact you within 24 hours.
            </p>
            <div className="w-full bg-slate-50 rounded-2xl p-4 mb-6 text-left border border-slate-100 flex items-start gap-3">
              <Calendar size={18} className="text-secondary mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-slate-900">What happens next?</div>
                <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  We will schedule a brief 10-minute online consultation to review class sizes, timing fits, and budget structures.
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                setIsSuccess(false);
                onClose();
              }}
              className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl font-medium transition-colors shadow-lg hover:shadow-primary/25"
            >
              Back to Website
            </button>
          </div>
        ) : (
          // Main Form State
          <form onSubmit={handleSubmit} className="p-8">
            <div className="mb-6 pr-6">
              <span className="text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 px-3 py-1 rounded-full">
                Partnership Request
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-2">Bring HappyMinds to School</h3>
              <p className="text-xs text-slate-500 mt-1">
                Enter your details to receive a customized curriculum proposal and budget sheet.
              </p>
            </div>

            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1 no-scrollbar">
              {/* School Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  School / Organization Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Saint Mary's Matriculation School"
                  value={formData.schoolName}
                  onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border ${
                    errors.schoolName ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:ring-primary"
                  } focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-slate-50/50`}
                />
                {errors.schoolName && <span className="text-xs text-red-500 mt-1 block">{errors.schoolName}</span>}
              </div>

              {/* Grid Contact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. K. Ramesh"
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      errors.contactPerson ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:ring-primary"
                    } focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-slate-50/50`}
                  />
                  {errors.contactPerson && <span className="text-xs text-red-500 mt-1 block">{errors.contactPerson}</span>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Student Count *
                  </label>
                  <select
                    value={formData.studentCount}
                    onChange={(e) => setFormData({ ...formData, studentCount: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      errors.studentCount ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:ring-primary"
                    } focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-slate-50/50`}
                  >
                    <option value="">Select range...</option>
                    <option value="Under 100">Under 100 students</option>
                    <option value="100-300">100 - 300 students</option>
                    <option value="300-600">300 - 600 students</option>
                    <option value="600+">600+ students</option>
                  </select>
                  {errors.studentCount && <span className="text-xs text-red-500 mt-1 block">{errors.studentCount}</span>}
                </div>
              </div>

              {/* Contact Credentials */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      errors.phone ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:ring-primary"
                    } focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-slate-50/50`}
                  />
                  {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone}</span>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. principal@school.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      errors.email ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:ring-primary"
                    } focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-slate-50/50`}
                  />
                  {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email}</span>}
                </div>
              </div>

              {/* Program selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Primary Program of Interest (Optional)
                </label>
                <select
                  value={formData.programInterest}
                  onChange={(e) => setFormData({ ...formData, programInterest: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-primary focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-slate-50/50"
                >
                  <option value="">Full School Development Suite</option>
                  <option value="chatcircle">HappyMinds ChatCircle</option>
                  <option value="story-carpet">Story Carpet (Public Speaking)</option>
                  <option value="reading-club">Reading Club (Critical Literacy)</option>
                  <option value="theatre-communication">Theatre & Confidence Building</option>
                  <option value="student-workshops">Student workshops</option>
                  <option value="teacher-workshops">Teacher Professional Development</option>
                  <option value="parent-workshops">Parent Positive Parenting Workshops</option>
                  <option value="school-design-consultancy">School Space Design Consulting</option>
                  <option value="inter-school-competition">Inter-School Arts Competitions</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Special requests or comments
                </label>
                <textarea
                  placeholder="e.g. We want to run ChatCircle starting next semester for Grade 5 and 6..."
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-primary focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-slate-50/50"
                ></textarea>
              </div>
            </div>

            {/* Footer submit details */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-3">
              {submitError && (
                <div className="text-xs text-red-500 text-center font-semibold bg-red-50 py-2.5 rounded-xl border border-red-100/50">
                  {submitError}
                </div>
              )}
              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck size={14} className="text-primary" />
                <span>Your data is protected under Grwsure privacy guidelines.</span>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl font-medium transition-colors shadow-lg hover:shadow-primary/25 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Processing proposal...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Proposal Request</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>

      <style jsx global>{`
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-up {
          animation: scale-up 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
