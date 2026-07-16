"use client";

import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { 
  Sparkles, 
  Star, 
  Users, 
  Calendar, 
  Globe, 
  Lock, 
  Play, 
  ArrowDown, 
  ShieldCheck, 
  MessageCircle,
  Quote
} from "lucide-react";

// Simple counter component that animates from 0 to target value
const AnimatedCounter = ({ value, suffix = "", prefix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value.replace(/,/g, ""));
    if (start === end) return;

    let totalMilSecDur = 2000;
    let incrementTime = (totalMilSecDur / end) * 15; // adjust for speed

    let timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
};

const reviews = [
  {
    name: "Priya Sharma",
    location: "Mumbai, India",
    text: "The guidance I received completely changed my perspective on my career. The remedies were simple but incredibly effective.",
  },
  {
    name: "Rajesh Kumar",
    location: "London, UK",
    text: "Accurate predictions about my business expansion. I was hesitant at first, but everything unfolded exactly as told.",
  },
  {
    name: "Anita Desai",
    location: "New York, USA",
    text: "Helped resolve long-standing family disputes through Vastu adjustments and specific poojas. Highly recommended.",
  },
  {
    name: "Vikram Singh",
    location: "Delhi, India",
    text: "The Kundli matching insights were profound. It gave us the confidence to move forward with our marriage.",
  },
  {
    name: "Sneha Patel",
    location: "Toronto, Canada",
    text: "I was struggling with anxiety, but the spiritual remedies and gemstone recommendation brought immense mental peace.",
  }
];

export default function TrustSection() {
  return (
    <section className="relative w-full py-24 overflow-hidden bg-gradient-to-b from-[#050816] to-[#0F172A]">
      
      {/* Cosmic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.05]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[var(--color-brand-accent-purple)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.05]"></div>
        
        {/* Constellation overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="inline-flex items-center gap-2 mb-4 text-[var(--color-brand-accent-gold)] px-4 py-1.5 rounded-full border border-[rgba(229,118,97,0.2)] bg-[rgba(229,118,97,0.05)] backdrop-blur-sm"
          >
            <Sparkles size={16} />
            <span className="text-xs font-semibold tracking-widest uppercase">Why Thousands Trust Bajrang Astro</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--color-brand-text-primary)]"
          >
            Trusted Guidance Backed by <span className="text-gradient-gold">Experience & Results</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-brand-text-secondary)] text-lg"
          >
            Thousands of individuals and families have trusted Bajrang Astro for accurate Vedic astrology guidance, practical remedies, and confidential consultations.
          </motion.p>
        </div>

        {/* TOP ROW: Large Animated Statistics */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16"
        >
          {[
            { icon: Star, count: "25", suffix: "+", text: "Years Experience" },
            { icon: Users, count: "50000", suffix: "+", text: "Happy Clients" },
            { icon: Calendar, count: "100000", suffix: "+", text: "Consultations" },
            { icon: Globe, count: "50", suffix: "+", text: "Countries Served" },
            { icon: Lock, count: "100", suffix: "%", text: "Confidential" },
          ].map((stat, i) => (
            <div key={i} className="glass-panel rounded-2xl p-6 text-center border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-all duration-300 group">
              <stat.icon size={24} className="mx-auto mb-3 text-[var(--color-brand-text-secondary)] group-hover:text-[var(--color-brand-accent-gold)] transition-colors" />
              <div className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] group-hover:text-gradient-gold mb-1">
                <AnimatedCounter value={stat.count} suffix={stat.suffix} />
              </div>
              <div className="text-xs text-[var(--color-brand-text-secondary)] uppercase tracking-wider">{stat.text}</div>
            </div>
          ))}
        </motion.div>

        {/* SECOND ROW: Google Rating, Video, Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Google Rating Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-[24px] p-8 border border-[var(--color-brand-accent-gold)] flex flex-col justify-center shadow-[0_15px_40px_rgba(229,118,97,0.1)] relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-accent-gold)] blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <div className="flex gap-1 text-[var(--color-brand-accent-gold)] mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
            </div>
            <h3 className="text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">4.9/5</h3>
            <p className="text-lg font-medium text-[var(--color-brand-text-secondary)] mb-6">Excellent Rating</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <span className="text-sm text-[var(--color-brand-text-secondary)]">Based on Verified Reviews</span>
            </div>
          </motion.div>

          {/* Video Testimonial Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-[24px] p-2 border border-[var(--color-brand-border)] relative group cursor-pointer overflow-hidden hover:border-[var(--color-brand-accent-gold)] transition-colors duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 rounded-[22px]"></div>
            
            {/* Fake Video Thumbnail (using gradient/blur) */}
            <div className="w-full h-full min-h-[250px] rounded-[20px] bg-[#1E293B] relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"></div>
            </div>

            {/* Play Button */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-[rgba(229,118,97,0.9)] flex items-center justify-center pl-1 shadow-[0_0_30px_rgba(229,118,97,0.5)] group-hover:scale-110 transition-transform duration-300">
              <Play fill="black" size={24} className="text-white" />
            </div>

            {/* Video Info */}
            <div className="absolute bottom-6 left-6 z-20">
              <span className="bg-black/50 backdrop-blur-md px-2 py-1 rounded-md text-[10px] text-[var(--color-brand-text-primary)] font-medium mb-2 inline-block">03:45</span>
              <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-1">Business Recovery Story</h4>
              <p className="text-xs text-[var(--color-brand-text-secondary)]">Karan V., Entrepreneur</p>
            </div>
          </motion.div>

          {/* Client Success Timeline */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-[24px] p-8 border border-[var(--color-brand-border)] relative overflow-hidden"
          >
            <h4 className="text-lg font-heading font-bold text-[var(--color-brand-text-primary)] mb-6">Real Results</h4>
            
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[rgba(255,255,255,0.1)] via-[var(--color-brand-accent-gold)] to-[rgba(255,255,255,0.1)]"></div>
              
              <div className="flex gap-4 mb-6 relative">
                <div className="w-6 h-6 rounded-full bg-[var(--color-brand-bg-primary)] border border-[var(--color-brand-border)] flex items-center justify-center shrink-0 mt-0.5 z-10">
                  <div className="w-2 h-2 rounded-full bg-[rgba(255,255,255,0.5)]"></div>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-[var(--color-brand-text-primary)] mb-1">Before Consultation</h5>
                  <p className="text-xs text-[var(--color-brand-text-secondary)]">Facing continuous losses and severe mental stress.</p>
                </div>
              </div>

              <div className="flex gap-4 mb-6 relative">
                <div className="w-6 h-6 rounded-full bg-[var(--color-brand-bg-primary)] border border-[var(--color-brand-accent-gold)] flex items-center justify-center shrink-0 mt-0.5 z-10 shadow-[0_0_10px_rgba(229,118,97,0.5)]">
                  <Sparkles size={10} className="text-[var(--color-brand-accent-gold)]" />
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-[var(--color-brand-accent-gold)] mb-1">Astrology Guidance</h5>
                  <p className="text-xs text-[var(--color-brand-text-secondary)]">Identified Saturn dosha; applied simple remedies.</p>
                </div>
              </div>

              <div className="flex gap-4 relative">
                <div className="w-6 h-6 rounded-full bg-[var(--color-brand-accent-gold)] flex items-center justify-center shrink-0 mt-0.5 z-10">
                  <ShieldCheck size={12} className="text-white" />
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-[var(--color-brand-text-primary)] mb-1">Positive Result</h5>
                  <p className="text-xs text-[var(--color-brand-text-secondary)]">Business recovered within 3 months. Mental peace restored.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* TRUST BADGES */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 md:gap-8 mb-20"
        >
          {[
            "Verified Vedic Astrology", 
            "Secure Consultation", 
            "Confidential Guidance", 
            "Trusted by Thousands", 
            "Responsive Support"
          ].map((badge, i) => (
            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 border border-[var(--color-brand-border)] text-xs text-[var(--color-brand-text-secondary)]">
              <ShieldCheck size={14} className="text-[var(--color-brand-accent-gold)]" />
              {badge}
            </div>
          ))}
        </motion.div>

        {/* THIRD ROW: Review Carousel */}
        <div className="mb-24 relative">
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#050816] to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#050816] to-transparent z-10"></div>
          
          <div className="overflow-hidden flex gap-6 pb-8" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
            <motion.div 
              className="flex gap-6 min-w-max"
              animate={{ x: [0, -1500] }}
              transition={{ duration: 30, ease: "linear", repeat: Infinity }}
            >
              {[...reviews, ...reviews].map((review, i) => (
                <div key={i} className="w-[350px] glass-panel rounded-[24px] p-6 border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-colors duration-300 relative group">
                  <Quote size={40} className="absolute top-6 right-6 text-[rgba(229,118,97,0.1)] group-hover:text-[rgba(229,118,97,0.2)] transition-colors" />
                  
                  <div className="flex gap-1 text-[var(--color-brand-accent-gold)] mb-4">
                    {[...Array(5)].map((_, idx) => <Star key={idx} size={14} fill="currentColor" />)}
                  </div>
                  
                  <p className="text-sm text-[var(--color-brand-text-secondary)] mb-6 leading-relaxed min-h-[80px]">
                    "{review.text}"
                  </p>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center font-bold text-[var(--color-brand-text-primary)]">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-[var(--color-brand-text-primary)]">{review.name}</h5>
                      <p className="text-xs text-[var(--color-brand-text-secondary)]">{review.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto glass-panel rounded-3xl p-10 md:p-14 border border-[var(--color-brand-accent-gold)] text-center relative overflow-hidden shadow-[0_20px_50px_rgba(229,118,97,0.1)]"
        >
          {/* Background Glow inside CTA */}
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(229,118,97,0.1)] to-transparent"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Ready to Discover Your Path?</h3>
            <p className="text-[var(--color-brand-text-secondary)] max-w-2xl mx-auto mb-10 text-base">
              Book your confidential consultation today and receive personalized guidance from experienced Vedic astrologers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_10px_30px_rgba(229,118,97,0.4)] hover:-translate-y-1 transition-all duration-300">
                <Calendar size={18} /> Book Consultation
              </button>
              <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-10 py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] hover:shadow-[0_5px_20px_rgba(37,211,102,0.2)] transition-all duration-300">
                <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp Now
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
