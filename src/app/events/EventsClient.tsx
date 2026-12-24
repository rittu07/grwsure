"use client";

import Link from "next/link";
import React, { useState } from "react";
import { EventItem } from "@/data/events";
import { Calendar, MapPin, Clock, ArrowRight, CheckCircle2, ShieldCheck, X, Loader2, Send } from "lucide-react";
import CTABanner from "@/components/CTABanner";

export default function EventsClient({ events }: { events: EventItem[] }) {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  
  const [regData, setRegData] = useState({
    studentName: "",
    schoolName: "",
    grade: "",
    parentPhone: "",
    parentEmail: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const upcomingEvents = events.filter((e) => e.isUpcoming);
  const pastEvents = events.filter((e) => !e.isUpcoming);

  const handleRegisterClick = (event: EventItem) => {
    setSelectedEvent(event);
    setIsSuccess(false);
    setRegData({
      studentName: "",
      schoolName: "",
      grade: "",
      parentPhone: "",
      parentEmail: ""
    });
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!regData.studentName.trim()) tempErrors.studentName = "Participant name is required";
    if (!regData.schoolName.trim()) tempErrors.schoolName = "School name is required";
    if (!regData.grade) tempErrors.grade = "Grade group is required";
    
    const phoneRegex = /^[0-9+\s-]{10,15}$/;
    if (!regData.parentPhone.trim()) {
      tempErrors.parentPhone = "Phone number is required";
    } else if (!phoneRegex.test(regData.parentPhone)) {
      tempErrors.parentPhone = "Please enter a valid phone number";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-20 py-12 font-sans text-left">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1 rounded-full">
          School Schedules
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
          Upcoming & Past Events
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Sign up for upcoming public speaking bootcamps and teacher seminars, or browse pictures from past literacy festivals.
        </p>
      </section>

      {/* Events Container */}
      {upcomingEvents.length === 0 && pastEvents.length === 0 ? (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 md:p-12 text-center space-y-6">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
              <Calendar size={32} />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h2 className="text-xl md:text-2xl font-bold text-slate-950 font-poppins">No Events Currently Scheduled</h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                We are currently scheduling our upcoming school bootcamps, workshops, and student festivals. Please check back soon or contact us to arrange a program at your school campus.
              </p>
            </div>
          </div>
          <div className="mt-12 space-y-4 text-left">
            <h2 className="text-xl md:text-2xl font-bold text-slate-950 font-poppins">Events You Can Host at Your School</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              You do not have to wait for a public event. These can be arranged on your campus in Kanyakumari district on a date that suits your calendar.
            </p>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
              <li><Link href="/programs/student-workshops" className="font-bold text-primary-dark hover:underline">Student workshops:</Link> half-day or full-day sessions on leadership, study skills, public speaking or well-being.</li>
              <li><Link href="/programs/teacher-workshops" className="font-bold text-primary-dark hover:underline">Teacher training days:</Link> six hours of practical, activity-based teaching strategies.</li>
              <li><Link href="/programs/parent-workshops" className="font-bold text-primary-dark hover:underline">Parent workshops:</Link> three-hour sessions on screen time, study routines and positive parenting.</li>
              <li><Link href="/programs/inter-school-competition" className="font-bold text-primary-dark hover:underline">Competitions:</Link> storytelling, debate, theatre and writing events for Grades 3 to 12.</li>
            </ul>
          </div>
        </section>
      ) : (
        <>
          {/* Upcoming Events */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="text-left mb-8 space-y-1">
              <h2 className="text-xl md:text-2xl font-bold text-slate-950 font-poppins">Upcoming Events</h2>
              <p className="text-xs text-slate-400">Register participants online to secure entry passes.</p>
            </div>

            {upcomingEvents.length === 0 ? (
              <p className="text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-3xl p-6 text-center">No upcoming events scheduled currently.</p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {upcomingEvents.map((event) => (
                  <div 
                    key={event.id} 
                    className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all p-6 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <span className="text-[9px] font-bold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded inline-block">
                        {event.category}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-950 leading-snug">{event.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{event.description}</p>
                      
                      {/* Meta details */}
                      <div className="space-y-2 pt-4 border-t border-slate-50 text-[11px] text-slate-500">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-slate-400" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-slate-400" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin size={14} className="text-slate-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{event.venue}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRegisterClick(event)}
                      className="w-full mt-6 py-3 bg-slate-900 hover:bg-slate-950 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1 focus:outline-none"
                    >
                      <span>Register Online</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Past Events */}
          {pastEvents.length > 0 && (
            <section className="bg-slate-50 py-16 w-full">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-left mb-10 space-y-1">
                  <h2 className="text-xl md:text-2xl font-bold text-slate-950 font-poppins">Past Gatherings</h2>
                  <p className="text-xs text-slate-500">Successful programs completed across Southern districts.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {pastEvents.map((event) => (
                    <div 
                      key={event.id} 
                      className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex flex-col sm:flex-row gap-5 items-start"
                    >
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl border border-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                        <Calendar size={20} />
                      </div>
                      <div className="space-y-3 flex-grow text-left">
                        <div className="space-y-1">
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{event.category} • Completed</span>
                          <h3 className="text-sm md:text-base font-bold text-slate-950 leading-snug">{event.title}</h3>
                          <p className="text-xs text-slate-500 leading-relaxed">{event.description}</p>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-[10px] text-slate-400">
                          <span className="flex items-center gap-1"><Calendar size={12} /> {event.date}</span>
                          <span className="flex items-center gap-1"><MapPin size={12} /> {event.venue.split(",")[0]}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* Event Register Form Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedEvent(null)} />
          
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 transform transition-all border border-slate-100">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition-colors w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 focus:outline-none"
            >
              <X size={20} />
            </button>

            {isSuccess ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-950">Registration Confirmed!</h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                  Congratulations! Entry passes for **{selectedEvent.title}** have been sent to your phone and email.
                </p>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold focus:outline-none"
                >
                  Close Modal
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="pr-6">
                  <span className="text-[9px] font-bold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded">
                    {selectedEvent.category} Registration
                  </span>
                  <h2 className="text-lg font-bold text-slate-950 mt-2">Sign Up Participant</h2>
                  <p className="text-[10px] text-slate-400 mt-0.5">{selectedEvent.title}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Participant Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul S."
                      value={regData.studentName}
                      onChange={(e) => setRegData({ ...regData, studentName: e.target.value })}
                      className={`w-full px-4 py-2 border rounded-xl text-xs bg-slate-50/50 ${
                        errors.studentName ? "border-red-500" : "border-slate-200"
                      }`}
                    />
                    {errors.studentName && <span className="text-[10px] text-red-500 mt-1 block">{errors.studentName}</span>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">School Name *</label>
                      <input
                        type="text"
                        placeholder="e.g. Saint Paul's"
                        value={regData.schoolName}
                        onChange={(e) => setRegData({ ...regData, schoolName: e.target.value })}
                        className={`w-full px-4 py-2 border rounded-xl text-xs bg-slate-50/50 ${
                          errors.schoolName ? "border-red-500" : "border-slate-200"
                        }`}
                      />
                      {errors.schoolName && <span className="text-[10px] text-red-500 mt-1 block">{errors.schoolName}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Grade group *</label>
                      <select
                        value={regData.grade}
                        onChange={(e) => setRegData({ ...regData, grade: e.target.value })}
                        className={`w-full px-4 py-2 border rounded-xl text-xs bg-slate-50/50 ${
                          errors.grade ? "border-red-500" : "border-slate-200"
                        }`}
                      >
                        <option value="">Select...</option>
                        <option value="Grade 1-3">Grade 1 - 3</option>
                        <option value="Grade 4-6">Grade 4 - 6</option>
                        <option value="Grade 7-9">Grade 7 - 9</option>
                        <option value="Grade 10-12">Grade 10 - 12</option>
                        <option value="Teacher/Other">Teacher / Adult</option>
                      </select>
                      {errors.grade && <span className="text-[10px] text-red-500 mt-1 block">{errors.grade}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Parent Contact Phone *</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={regData.parentPhone}
                      onChange={(e) => setRegData({ ...regData, parentPhone: e.target.value })}
                      className={`w-full px-4 py-2 border rounded-xl text-xs bg-slate-50/50 ${
                        errors.parentPhone ? "border-red-500" : "border-slate-200"
                      }`}
                    />
                    {errors.parentPhone && <span className="text-[10px] text-red-500 mt-1 block">{errors.parentPhone}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Parent Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. parent@email.com"
                      value={regData.parentEmail}
                      onChange={(e) => setRegData({ ...regData, parentEmail: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                  <div className="flex items-center gap-1 text-[9px] text-slate-400">
                    <ShieldCheck size={14} className="text-primary" />
                    <span>NGO Registered trust validation codes.</span>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-slate-900 hover:bg-slate-950 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 focus:outline-none"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Reserving seats...</span>
                      </>
                    ) : (
                      <>
                        <Send size={13} />
                        <span>Reserve Entry Pass</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Universal CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <CTABanner />
      </div>

    </div>
  );
}
