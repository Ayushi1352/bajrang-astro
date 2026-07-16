"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  ShieldCheck,
  Star,
  Lock,
  Award,
  Calendar,
  MessageCircle,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

const Instagram = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Facebook = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Youtube = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
  </svg>
);

const Linkedin = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Footer() {
  const quickLinks = ["Home", "About", "Services", "Horoscope", "Kundli", "Blog", "Contact"];
  const astrologyServices = ["Love Marriage", "Career", "Business", "Health", "Numerology", "Tarot", "Gemstones", "Vastu"];
  const resources = ["Daily Horoscope", "Weekly Horoscope", "Monthly Horoscope", "Festival Calendar", "Panchang", "Muhurat", "FAQs", "Privacy Policy"];

  return (
    <footer className="relative w-full pt-20 pb-8 overflow-hidden bg-[var(--color-brand-bg-primary)]">
      
      {/* Cosmic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[250px] opacity-[0.03]"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[var(--color-brand-accent-purple)] rounded-full mix-blend-screen filter blur-[250px] opacity-[0.04]"></div>
        
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-[0.05] mix-blend-luminosity"></div>

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute rounded-full bg-[var(--color-brand-accent-gold)]"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{ opacity: [0, 0.4, 0], scale: [0.5, 1.2, 0.5] }}
            transition={{ duration: Math.random() * 4 + 4, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP CTA BANNER */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full glass-panel rounded-[32px] p-10 md:p-14 border border-[var(--color-brand-accent-gold)] mb-20 relative overflow-hidden shadow-[0_30px_60px_rgba(229,118,97,0.1)] text-center group"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,118,97,0.15),transparent_70%)] opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <Sparkles size={32} className="text-[var(--color-brand-accent-gold)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Your Journey Begins Today</h2>
            <p className="text-[var(--color-brand-text-secondary)] text-lg mb-10 max-w-2xl">
              Take the first step toward clarity, confidence, and positive transformation with trusted Vedic astrology guidance.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
              <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(229,118,97,0.4)] hover:-translate-y-1 transition-all duration-300">
                <Calendar size={18} /> Book Consultation
              </button>
              <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-all duration-300">
                <MessageCircle size={18} className="text-[#25D366]" /> Chat on WhatsApp
              </button>
            </div>
          </div>
        </motion.div>

        {/* 5-COLUMN FOOTER GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16 border-b border-[var(--color-brand-border)] pb-16">
          
          {/* COLUMN 1: Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full border border-[var(--color-brand-accent-gold)] flex items-center justify-center bg-[rgba(229,118,97,0.1)] shadow-[0_0_15px_rgba(229,118,97,0.2)]">
                <Sparkles size={20} className="text-[var(--color-brand-accent-gold)]" />
              </div>
              <div>
                <span className="font-heading font-bold text-xl tracking-wider text-[var(--color-brand-text-primary)]">BAJRANG</span>
                <span className="font-heading font-light text-xl tracking-wider text-[var(--color-brand-text-secondary)] block -mt-1">ASTRO</span>
              </div>
            </Link>
            <p className="text-[12px] font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-3">Trusted Vedic Astrology Platform</p>
            <p className="text-sm text-[var(--color-brand-text-secondary)] leading-relaxed">
              Helping people with career, marriage, business, finance, health, relationships, and spiritual guidance.
            </p>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div>
            <h4 className="text-[var(--color-brand-text-primary)] font-heading font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link}>
                  <Link href="#" className="text-sm text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-accent-gold)] transition-colors duration-300 flex items-center gap-2 group">
                    <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span className="group-hover:underline underline-offset-4 decoration-[rgba(229,118,97,0.3)]">{link}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Astrology Services */}
          <div>
            <h4 className="text-[var(--color-brand-text-primary)] font-heading font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {astrologyServices.map(service => (
                <li key={service}>
                  <Link href="#" className="text-sm text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-accent-gold)] transition-colors duration-300 flex items-center gap-2 group">
                    <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span className="group-hover:underline underline-offset-4 decoration-[rgba(229,118,97,0.3)]">{service}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Resources */}
          <div>
            <h4 className="text-[var(--color-brand-text-primary)] font-heading font-bold text-lg mb-6">Resources</h4>
            <ul className="space-y-3">
              {resources.map(resource => (
                <li key={resource}>
                  <Link href="#" className="text-sm text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-accent-gold)] transition-colors duration-300 flex items-center gap-2 group">
                    <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span className="group-hover:underline underline-offset-4 decoration-[rgba(229,118,97,0.3)]">{resource}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 5: Contact & Social */}
          <div>
            <h4 className="text-[var(--color-brand-text-primary)] font-heading font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-[var(--color-brand-accent-gold)] mt-0.5 shrink-0" />
                <span className="text-sm text-[var(--color-brand-text-secondary)]">+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-[var(--color-brand-accent-gold)] mt-0.5 shrink-0" />
                <span className="text-sm text-[var(--color-brand-text-secondary)]">guidance@bajrangastro.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[var(--color-brand-accent-gold)] mt-0.5 shrink-0" />
                <span className="text-sm text-[var(--color-brand-text-secondary)]">Level 5, Astro Tower,<br/>Andheri West, Mumbai 400053</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-[var(--color-brand-accent-gold)] mt-0.5 shrink-0" />
                <span className="text-sm text-[var(--color-brand-text-secondary)]">Mon - Sun: 9:00 AM - 9:00 PM</span>
              </li>
            </ul>

            <h4 className="text-[var(--color-brand-text-primary)] font-heading font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {[Instagram, Facebook, Youtube, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass-panel border border-[var(--color-brand-border)] flex items-center justify-center text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-text-primary)] hover:border-[var(--color-brand-accent-gold)] hover:bg-[rgba(229,118,97,0.1)] hover:-translate-y-1 transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION: Newsletter & Trust Badges */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10 mb-12 border-b border-[var(--color-brand-border)] pb-12">
          
          {/* Newsletter Form */}
          <div className="w-full lg:w-1/2">
            <h4 className="text-[var(--color-brand-text-primary)] font-heading font-bold text-xl mb-2">Receive Daily Horoscope & Astrology Updates</h4>
            <p className="text-[var(--color-brand-text-secondary)] text-sm mb-4">Join our community of cosmic explorers.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full sm:max-w-md glass-panel border border-[var(--color-brand-border)] px-4 py-3 rounded-xl text-[var(--color-brand-text-primary)] text-sm outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors bg-[var(--color-brand-bg-secondary)]"
              />
              <button className="bg-black/5 border border-[var(--color-brand-border)] text-[var(--color-brand-text-primary)] px-6 py-3 rounded-xl font-bold text-sm hover:border-[var(--color-brand-accent-gold)] hover:text-[var(--color-brand-accent-gold)] transition-all shrink-0">
                Subscribe
              </button>
            </div>
            <p className="text-[10px] text-[var(--color-brand-text-secondary)] mt-2 opacity-70">By subscribing, you agree to our Privacy Policy.</p>
          </div>

          {/* Trust Badges */}
          <div className="w-full lg:w-1/2 flex flex-wrap justify-center lg:justify-end gap-6">
            {[
              { icon: Lock, label: "100% Confidential" },
              { icon: Star, label: "Trusted by Thousands" },
              { icon: ShieldCheck, label: "Secure Consultation" },
              { icon: Award, label: "Experienced Astrologers" }
            ].map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-2 text-center max-w-[100px] group cursor-default">
                <div className="w-12 h-12 rounded-full glass-panel border border-[rgba(229,118,97,0.3)] flex items-center justify-center text-[var(--color-brand-accent-gold)] group-hover:bg-[rgba(229,118,97,0.1)] transition-colors duration-300 shadow-[0_0_15px_rgba(229,118,97,0.05)] group-hover:shadow-[0_0_25px_rgba(229,118,97,0.2)]">
                  <badge.icon size={20} strokeWidth={1.5} />
                </div>
                <span className="text-[10px] font-bold text-[var(--color-brand-text-primary)] uppercase tracking-wider leading-tight">{badge.label}</span>
              </div>
            ))}
          </div>
          
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-[var(--color-brand-text-secondary)]">
          <div className="flex items-center gap-1">
            &copy; {new Date().getFullYear()} Bajrang Astro. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5 opacity-60">
            Made with <Sparkles size={12} className="text-[var(--color-brand-accent-gold)]"/> Ancient Wisdom & Modern Technology
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-[var(--color-brand-text-primary)] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[var(--color-brand-text-primary)] transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-[var(--color-brand-text-primary)] transition-colors">Cookie Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
