"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, X, Phone, MessageCircle, ArrowRight, ChevronDown, 
  Heart, Briefcase, TrendingUp, Activity, BookOpen, Globe, 
  Home, Eye, Hand, Hash, Diamond, Sparkles 
} from "lucide-react";
import Link from "next/link";

const AnnouncementBar = () => {
  return (
    <div className="h-[40px] w-full bg-gradient-to-r from-[#4C1D95] to-[#2E1065] flex items-center overflow-hidden border-b border-[rgba(255,255,255,0.08)]">
      <div className="animate-marquee whitespace-nowrap text-sm text-[var(--color-brand-text-secondary)] font-medium flex gap-8 w-full">
        <span className="mx-4">✨ Free Daily Horoscope Available</span>
        <span className="mx-4">|</span>
        <span className="mx-4">Book Online Consultation</span>
        <span className="mx-4">|</span>
        <span className="mx-4">100% Confidential Guidance</span>
        <span className="mx-4">|</span>
        <span className="mx-4">Trusted Vedic Astrology</span>
        
        <span className="mx-4">✨ Free Daily Horoscope Available</span>
        <span className="mx-4">|</span>
        <span className="mx-4">Book Online Consultation</span>
        <span className="mx-4">|</span>
        <span className="mx-4">100% Confidential Guidance</span>
        <span className="mx-4">|</span>
        <span className="mx-4">Trusted Vedic Astrology</span>
      </div>
    </div>
  );
};

const servicesList = [
  { name: "Love & Marriage", desc: "Relationship & Kundli matching", icon: Heart },
  { name: "Career Guidance", desc: "Find your true professional path", icon: Briefcase },
  { name: "Business Astrology", desc: "Timing & strategy for success", icon: TrendingUp },
  { name: "Health Astrology", desc: "Medical astrology & wellness", icon: Activity },
  { name: "Education", desc: "Study prospects & concentration", icon: BookOpen },
  { name: "Foreign Settlement", desc: "Visa, PR & relocation chances", icon: Globe },
  { name: "Vastu", desc: "Harmonize your living space", icon: Home },
  { name: "Tarot Reading", desc: "Intuitive card reading", icon: Eye },
  { name: "Palm Reading", desc: "Insights from your hand lines", icon: Hand },
  { name: "Numerology", desc: "Power of numbers in your life", icon: Hash },
  { name: "Gemstone Recommendation", desc: "Lucky stones for success", icon: Diamond },
  { name: "Pooja & Remedies", desc: "Spiritual solutions & rituals", icon: Sparkles },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Horoscope", href: "/horoscope" },
  { name: "Kundli", href: "/kundli" },
  { name: "Services", href: "/services", hasMegaMenu: true },
  { name: "Remedies", href: "/remedies" },
  { name: "Blog", href: "/knowledge" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Handle Glassmorphism state
      if (currentScrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Handle hide/show on scroll
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -120 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex flex-col transition-all duration-300 ${
        isScrolled ? "glass-panel" : "bg-transparent"
      }`}
    >
      <AnnouncementBar />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[76px]">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-[var(--color-brand-accent-gold)] flex items-center justify-center bg-[var(--color-brand-bg-secondary)] group-hover:shadow-[0_0_15px_rgba(229,118,97,0.4)] transition-all duration-300">
              <span className="text-[var(--color-brand-accent-gold)] font-heading font-bold text-xl">B</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl tracking-wider text-[var(--color-brand-accent-gold)] leading-none">
                BAJRANG ASTRO
              </span>
              <span className="text-[10px] text-[var(--color-brand-text-secondary)] tracking-widest mt-1 uppercase">
                Vedic Astrology & Spiritual Guidance
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 relative">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative group"
                onMouseEnter={() => link.hasMegaMenu && setMegaMenuOpen(true)}
                onMouseLeave={() => link.hasMegaMenu && setMegaMenuOpen(false)}
              >
                <Link
                  href={link.href}
                  className="px-4 py-6 text-sm font-medium text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-text-primary)] transition-colors flex items-center gap-1"
                >
                  {link.name}
                  {link.hasMegaMenu && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />}
                </Link>
                
                {/* Gold Underline Animation */}
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[var(--color-brand-accent-gold)] group-hover:w-3/4 transition-all duration-300 opacity-0 group-hover:opacity-100 rounded-full"></span>

                {/* Mega Menu */}
                {link.hasMegaMenu && (
                  <AnimatePresence>
                    {megaMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] pt-0"
                      >
                        <div className="glass-panel rounded-2xl p-6 grid grid-cols-3 gap-4 shadow-2xl">
                          {servicesList.map((service, idx) => (
                            <Link
                              key={idx}
                              href={`/services/${service.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                              className="group/item flex items-start gap-4 p-3 rounded-xl hover:bg-black/5 transition-colors"
                            >
                              <div className="mt-1 w-8 h-8 rounded-full border border-[var(--color-brand-border)] flex items-center justify-center bg-[var(--color-brand-bg-primary)] group-hover/item:border-[var(--color-brand-accent-gold)] transition-colors">
                                <service.icon size={16} className="text-[var(--color-brand-text-secondary)] group-hover/item:text-[var(--color-brand-accent-gold)] transition-colors" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-[var(--color-brand-text-primary)] group-hover/item:text-[var(--color-brand-accent-gold)] transition-colors">
                                  {service.name}
                                </div>
                                <div className="text-xs text-[var(--color-brand-text-secondary)] mt-1">
                                  {service.desc}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="w-10 h-10 rounded-full border border-[var(--color-brand-border)] flex items-center justify-center hover:border-[var(--color-brand-accent-gold)] hover:text-[var(--color-brand-accent-gold)] transition-all text-[var(--color-brand-text-secondary)]">
              <Phone size={18} />
            </button>
            <button className="w-10 h-10 rounded-full border border-[var(--color-brand-border)] flex items-center justify-center hover:border-[#25D366] hover:text-[#25D366] transition-all text-[var(--color-brand-text-secondary)]">
              <MessageCircle size={18} />
            </button>
            <button className="bg-gradient-gold text-white px-6 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 hover:scale-105 hover:shadow-[0_0_20px_rgba(229,118,97,0.4)] transition-all duration-300">
              Book Consultation
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-text-primary)]"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Slide Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-[var(--color-brand-bg-primary)] border-l border-[var(--color-brand-border)] z-50 flex flex-col p-6 shadow-2xl lg:hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <div className="font-heading font-bold text-lg text-gradient-gold">
                  BAJRANG ASTRO
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 rounded-full border border-[var(--color-brand-border)] flex items-center justify-center text-[var(--color-brand-text-secondary)]"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="px-4 py-3 rounded-xl text-lg font-medium text-[var(--color-brand-text-secondary)] hover:bg-black/5 hover:text-[var(--color-brand-text-primary)] transition-all"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <button className="w-full border border-[var(--color-brand-border)] text-[var(--color-brand-text-primary)] px-6 py-3 rounded-full font-medium text-sm flex items-center justify-center gap-2 hover:bg-black/5 transition-all">
                  <Phone size={18} />
                  Call Now
                </button>
                <button className="w-full border border-[#25D366]/30 text-[#25D366] px-6 py-3 rounded-full font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 transition-all">
                  <MessageCircle size={18} />
                  WhatsApp
                </button>
                <button className="w-full bg-gradient-gold text-white px-6 py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(229,118,97,0.3)] transition-all">
                  Book Consultation
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
