"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
  rating: number;
  image?: string;
}

const testimonials: TestimonialItem[] = [
  {
    quote: "HappyMinds ChatCircle has completely transformed our morning assemblies. Students who used to hide in the back are now eagerly raising their hands to speak in public.",
    author: "Dr. Sr. Celina Mary",
    role: "Principal",
    organization: "St. Joseph's Higher Secondary School, Kanyakumari",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    quote: "The Story Carpet pedagogy is exceptional. As an educator, I appreciate how seamlessly they integrate vocal modulation and body language exercises without stressing the kids.",
    author: "Mr. R. Bijoy Bose",
    role: "Senior English Teacher",
    organization: "Matriculation Academy, Kuzhithurai",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    quote: "My daughter’s reading habits shifted dramatically after joining the Reading Club. She now maintains a vocabulary journal and is excited to share books at home.",
    author: "Mrs. Anitha Kumar",
    role: "Parent of Grade 5 Student",
    organization: "Parent Representative, Kanyakumari",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    quote: "The teacher training module on NEP 2020 experiential learning gave our staff practical classroom management templates that we implemented the very next day.",
    author: "Mr. M. Sathyadas",
    role: "Correspondent",
    organization: "V.N.S. Memorial Trust Schools, Tamil Nadu",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 font-sans">
      <div className="relative bg-slate-50 rounded-3xl p-8 md:p-12 shadow-inner border border-slate-100/50 overflow-hidden">
        {/* Decorative Quote Icon */}
        <div className="absolute -top-4 -left-4 text-primary/10 select-none pointer-events-none">
          <Quote size={160} className="rotate-180 fill-current" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Rating stars */}
          <div className="flex gap-1 mb-6 text-accent">
            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
              <Star key={i} size={18} className="fill-current" />
            ))}
          </div>

          {/* Testimonial Quote */}
          <blockquote className="text-sm md:text-base lg:text-lg font-medium text-slate-800 italic leading-relaxed max-w-2xl min-h-[100px] flex items-center justify-center">
            "{testimonials[currentIndex].quote}"
          </blockquote>

          {/* Profile Details */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
            {testimonials[currentIndex].image && (
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].author}
                className="w-14 h-14 rounded-full object-cover border-2 border-primary/20 shadow-md"
              />
            )}
            <div className="text-left">
              <div className="font-extrabold text-slate-900 text-sm md:text-base leading-none">
                {testimonials[currentIndex].author}
              </div>
              <div className="text-xs text-slate-500 font-medium mt-1 leading-normal">
                {testimonials[currentIndex].role}, <span className="text-primary font-semibold">{testimonials[currentIndex].organization}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-center gap-3 mt-8 relative z-10">
          <button
            onClick={prevSlide}
            className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-primary hover:border-primary transition-all shadow-sm focus:outline-none"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={16} />
          </button>
          
          <div className="flex gap-1.5">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index ? "bg-primary w-5" : "bg-slate-300"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-primary hover:border-primary transition-all shadow-sm focus:outline-none"
            aria-label="Next testimonial"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
