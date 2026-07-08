"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Award, Sparkles, Send } from "lucide-react";
import { openProposalModal } from "@/utils/modal";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Impact", path: "/impact" },
  { name: "Programs", path: "/programs" },
  { name: "Partnership", path: "/partnership" },
  { name: "Gallery", path: "/gallery" },
  { name: "Events", path: "/events" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when page changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsOpen(false);
  }, [pathname]);

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? "glass-panel shadow-md py-1 bg-white/80" 
            : "bg-transparent py-2"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo Removed */}

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      active
                        ? "text-primary bg-primary/10"
                        : "text-slate-700 hover:text-primary hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* CTA Button and Hamburger */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => openProposalModal()}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Send size={13} />
                <span>Partner With Us</span>
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-1.5 rounded-xl text-slate-700 hover:text-primary hover:bg-slate-100 transition-colors focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay Drawer */}
      <div
        className={`fixed inset-0 z-30 lg:hidden transition-all duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
        
        {/* Drawer Panel */}
        <div
          className={`absolute top-0 right-0 w-80 h-full bg-white shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 transform ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mt-12">
            <div className="flex items-center pb-6 border-b border-slate-100">
              <img src="/logo.jpeg" className="h-12 w-auto object-contain rounded-lg" alt="HappyMinds IN" />
            </div>

            <nav className="flex flex-col gap-1 mt-6">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-between ${
                      active
                        ? "text-primary bg-primary/10 font-bold"
                        : "text-slate-700 hover:text-primary hover:bg-slate-50"
                    }`}
                  >
                    <span>{link.name}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="pb-6">
            <button
              onClick={() => {
                setIsOpen(false);
                openProposalModal();
              }}
              className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-bold shadow-lg hover:shadow-primary/20 flex items-center justify-center gap-2"
            >
              <Send size={15} />
              <span>Request School Proposal</span>
            </button>
            <div className="text-center text-[10px] text-slate-400 mt-4 leading-relaxed">
              Grwsure Initiative
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
