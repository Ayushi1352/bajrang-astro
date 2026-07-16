"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Star, 
  Play, 
  ArrowDown, 
  Quote, 
  Calendar, 
  MessageCircle,
  Users,
  Award,
  ThumbsUp,
  MapPin
} from "lucide-react";

// Animated Counter Hook
const AnimatedCounter = ({ value, suffix = "", prefix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value.replace(/,/g, ""));
    if (start === end) return;

    let totalMilSecDur = 2000;
    let incrementTime = (totalMilSecDur / end) * 15;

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

const timelines = [
  {
    id: 1,
    category: "Marriage Delay",
    before: "Continuous rejections and family pressure causing anxiety.",
    analysis: "Identified Manglik Dosha and weak 7th house lord.",
    remedy: "Performed Kumbh Vivah and suggested specific Jupiter mantras.",
    outcome: "Happily married within 8 months. Peace restored in family.",
  },
  {
    id: 2,
    category: "Career Growth",
    before: "Stuck in the same role for 5 years despite hard work.",
    analysis: "Saturn transit was causing delays; weak Sun affecting recognition.",
    remedy: "Advised Ruby gemstone and specific timing for job switch.",
    outcome: "Secured a senior leadership role with a 60% hike.",
  },
  {
    id: 3,
    category: "Business Success",
    before: "Consistent losses and disputes with business partners.",
    analysis: "Mercury retrograde affecting decisions; 11th house blocked.",
    remedy: "Vyapar Vridhi Yantra installed at workplace and Vastu tweaks.",
    outcome: "Profits doubled in 6 months; partnerships stabilized.",
  }
];

const reviews = [
  {
    name: "Ramesh Iyer",
    location: "Chennai, India",
    text: "The transformation in my financial stability after following their remedies has been nothing short of miraculous. Truly grateful.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Megha Gupta",
    location: "Dubai, UAE",
    text: "I was extremely stressed about my marriage delays. The consultation gave me hope, and their timing predictions were spot on.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Arjun Singh",
    location: "Toronto, Canada",
    text: "I was facing visa rejections repeatedly. The astrological guidance and simple remedies helped me get my PR without hurdles.",
    image: "https://randomuser.me/api/portraits/men/85.jpg"
  },
  {
    name: "Pooja Verma",
    location: "Delhi, India",
    text: "My health was deteriorating with no medical explanation. Medical astrology insights here changed my life completely.",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

export default function TransformationStories() {
  return (
    <section className="relative w-full py-24 overflow-hidden bg-gradient-to-b from-[#0F172A] to-[#050816]">
      
      {/* Cosmic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.05]"></div>
        <div className="absolute bottom-1/3 left-1/4 w-[600px] h-[600px] bg-[var(--color-brand-accent-purple)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.05]"></div>
        
        {/* Constellation Overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
          <pattern id="constellation" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1.5" fill="#D4AF37" />
            <circle cx="80" cy="50" r="1.5" fill="#D4AF37" />
            <circle cx="40" cy="80" r="1.5" fill="#D4AF37" />
            <path d="M20,20 L80,50 L40,80 Z" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#constellation)" />
        </svg>

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{ opacity: [0.1, 0.6, 0.1], y: [0, -30, 0] }}
            transition={{ duration: Math.random() * 5 + 3, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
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
            <span className="text-xs font-semibold tracking-widest uppercase">Real Stories. Real Transformations.</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--color-brand-text-primary)]"
          >
            Thousands Have Found Clarity Through <span className="text-gradient-gold">Vedic Astrology</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-brand-text-secondary)] text-lg"
          >
            Every consultation is a personal journey. Explore how our guidance has helped people overcome challenges and move forward with confidence.
          </motion.p>
        </div>

        {/* SECTION 1: Featured Video Story & Google Rating */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          
          {/* Featured Video */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass-panel rounded-[28px] p-2 border border-[var(--color-brand-border)] relative group cursor-pointer overflow-hidden hover:border-[var(--color-brand-accent-gold)] transition-colors duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent z-10 rounded-[26px]"></div>
            
            <div className="w-full h-full min-h-[400px] rounded-[24px] relative overflow-hidden bg-[var(--color-brand-bg-secondary)]">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-50 mix-blend-luminosity group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"></div>
            </div>

            {/* Play Button */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-20 h-20 rounded-full bg-[rgba(229,118,97,0.9)] flex items-center justify-center pl-2 shadow-[0_0_40px_rgba(229,118,97,0.5)] group-hover:scale-110 transition-transform duration-300">
              <Play fill="black" size={32} className="text-white" />
            </div>

            {/* Video Info Overlay */}
            <div className="absolute bottom-8 left-8 right-8 z-20 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="bg-black/50 backdrop-blur-md px-3 py-1 rounded-md text-[10px] text-[var(--color-brand-text-primary)] font-medium mb-3 inline-block uppercase tracking-widest border border-[var(--color-brand-border)]">04:12 • Transformation Story</span>
                <h3 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">Overcoming 5 Years of Business Stagnation</h3>
                <div className="flex items-center gap-3 text-sm text-[var(--color-brand-text-secondary)]">
                  <div className="flex items-center gap-1"><Sparkles size={14} className="text-[var(--color-brand-accent-gold)]" /> Aditya K.</div>
                  <span>•</span>
                  <div className="flex items-center gap-1"><MapPin size={14} /> Bangalore, India</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* SECTION 4: Google Review Summary */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-[28px] p-8 md:p-10 border border-[var(--color-brand-accent-gold)] flex flex-col justify-center items-center text-center shadow-[0_20px_50px_rgba(229,118,97,0.1)] relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(229,118,97,0.15),transparent_70%)] opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-6 z-10 shadow-lg">
              <svg viewBox="0 0 24 24" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            </div>
            
            <h3 className="text-6xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2 z-10">4.9<span className="text-3xl text-[var(--color-brand-text-secondary)]">/5</span></h3>
            
            <div className="flex gap-1.5 text-[var(--color-brand-accent-gold)] mb-6 z-10">
              {[...Array(5)].map((_, i) => <Star key={i} size={28} fill="currentColor" />)}
            </div>
            
            <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-1 z-10">Google Reviews</h4>
            <p className="text-sm text-[var(--color-brand-text-secondary)] z-10 mb-6">Based on thousands of verified client experiences.</p>
            
            <div className="inline-flex items-center gap-2 bg-black/5 border border-[var(--color-brand-border)] px-4 py-2 rounded-full text-xs font-semibold text-[var(--color-brand-text-primary)] z-10">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> Verified Vedic Astrology
            </div>
          </motion.div>
        </div>

        {/* SECTION 2: Transformation Timeline */}
        <div className="mb-20">
          <h3 className="text-2xl font-heading font-bold text-center text-[var(--color-brand-text-primary)] mb-10">Real Client Journeys</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {timelines.map((timeline, index) => (
              <motion.div 
                key={timeline.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel rounded-[28px] p-8 border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-colors duration-500 relative"
              >
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-[var(--color-brand-bg-primary)] border border-[var(--color-brand-accent-gold)] px-3 py-1 rounded-full text-[10px] font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider">
                  {timeline.category}
                </div>

                <div className="relative pl-6 space-y-6 before:absolute before:inset-y-2 before:left-[11px] before:w-[2px] before:bg-gradient-to-b before:from-[rgba(255,255,255,0.1)] before:via-[var(--color-brand-accent-gold)] before:to-[rgba(255,255,255,0.1)]">
                  
                  <div className="relative">
                    <div className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-[var(--color-brand-bg-primary)] border-2 border-[var(--color-brand-border)] z-10"></div>
                    <h5 className="text-xs font-bold text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-1">Before Consultation</h5>
                    <p className="text-sm text-[var(--color-brand-text-primary)]">{timeline.before}</p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-[var(--color-brand-bg-primary)] border-2 border-[var(--color-brand-accent-gold)] shadow-[0_0_10px_rgba(229,118,97,0.5)] z-10 flex items-center justify-center">
                      <div className="w-1 h-1 rounded-full bg-[var(--color-brand-accent-gold)]"></div>
                    </div>
                    <h5 className="text-xs font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-1">Astrology Analysis</h5>
                    <p className="text-sm text-[var(--color-brand-text-secondary)]">{timeline.analysis}</p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-[var(--color-brand-bg-primary)] border-2 border-[var(--color-brand-accent-gold)] z-10 flex items-center justify-center">
                      <div className="w-1 h-1 rounded-full bg-[var(--color-brand-accent-gold)]"></div>
                    </div>
                    <h5 className="text-xs font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-1">Recommended Remedies</h5>
                    <p className="text-sm text-[var(--color-brand-text-secondary)]">{timeline.remedy}</p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-[var(--color-brand-accent-gold)] border-2 border-[var(--color-brand-accent-gold)] shadow-[0_0_15px_rgba(229,118,97,0.6)] z-10"></div>
                    <h5 className="text-xs font-bold text-[var(--color-brand-text-primary)] uppercase tracking-wider mb-1">Positive Outcome</h5>
                    <p className="text-sm text-[var(--color-brand-accent-gold)] font-medium">{timeline.outcome}</p>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION 5: Interactive Success Metrics */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
        >
          {[
            { icon: Users, count: "50000", suffix: "+", text: "Happy Clients" },
            { icon: Calendar, count: "100000", suffix: "+", text: "Consultations" },
            { icon: Award, count: "25", suffix: "+", text: "Years Experience" },
            { icon: ThumbsUp, count: "98", suffix: "%", text: "Client Satisfaction" },
          ].map((stat, i) => (
            <div key={i} className="glass-panel rounded-2xl p-6 text-center border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-colors duration-300 group">
              <stat.icon size={24} className="mx-auto mb-3 text-[var(--color-brand-text-secondary)] group-hover:text-[var(--color-brand-accent-gold)] transition-colors" />
              <div className="text-3xl lg:text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] group-hover:text-gradient-gold mb-1">
                <AnimatedCounter value={stat.count} suffix={stat.suffix} />
              </div>
              <div className="text-[10px] md:text-xs text-[var(--color-brand-text-secondary)] uppercase tracking-wider">{stat.text}</div>
            </div>
          ))}
        </motion.div>

        {/* SECTION 3: Premium Review Carousel */}
        <div className="mb-24 relative overflow-hidden group">
          <h3 className="text-2xl font-heading font-bold text-center text-[var(--color-brand-text-primary)] mb-10">Words From Our Clients</h3>
          
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0F172A] to-transparent z-10 mt-16 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0F172A] to-transparent z-10 mt-16 pointer-events-none"></div>
          
          <div className="flex gap-6 pb-4">
            <motion.div 
              className="flex gap-6 min-w-max group-hover:[animation-play-state:paused]"
              animate={{ x: [0, -1500] }}
              transition={{ duration: 30, ease: "linear", repeat: Infinity }}
            >
              {[...reviews, ...reviews].map((review, i) => (
                <div key={i} className="w-[400px] glass-panel rounded-[28px] p-8 border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-colors duration-300 relative bg-black/5">
                  <Quote size={60} className="absolute top-4 right-4 text-[rgba(229,118,97,0.05)]" />
                  
                  <div className="flex gap-1 text-[var(--color-brand-accent-gold)] mb-6">
                    {[...Array(5)].map((_, idx) => <Star key={idx} size={16} fill="currentColor" />)}
                  </div>
                  
                  <p className="text-base text-[var(--color-brand-text-secondary)] mb-8 leading-relaxed italic relative z-10">
                    "{review.text}"
                  </p>
                  
                  <div className="flex items-center gap-4 relative z-10 pt-6 border-t border-[var(--color-brand-border)]">
                    <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover border-2 border-[rgba(229,118,97,0.3)]" />
                    <div>
                      <h5 className="text-sm font-bold text-[var(--color-brand-text-primary)]">{review.name}</h5>
                      <p className="text-xs text-[var(--color-brand-text-secondary)] flex items-center gap-1"><MapPin size={10} /> {review.location}</p>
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
          className="max-w-5xl mx-auto glass-panel rounded-[32px] p-10 md:p-16 border border-[var(--color-brand-accent-gold)] text-center relative overflow-hidden shadow-[0_20px_60px_rgba(229,118,97,0.15)]"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(229,118,97,0.15)] to-transparent"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[rgba(229,118,97,0.1)] border border-[rgba(229,118,97,0.3)] mb-6">
              <Sparkles size={24} className="text-[var(--color-brand-accent-gold)]" />
            </div>
            
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6">Your Success Story Could Be Next</h3>
            <p className="text-[var(--color-brand-text-secondary)] max-w-2xl mx-auto mb-10 text-lg">
              Take the first step towards clarity and peace. Book your confidential consultation today and receive personalized guidance from experienced Vedic astrologers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_10px_30px_rgba(229,118,97,0.4)] hover:-translate-y-1 transition-all duration-300">
                <Calendar size={18} /> Book Consultation
              </button>
              <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-10 py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] hover:shadow-[0_5px_20px_rgba(37,211,102,0.2)] transition-all duration-300">
                <MessageCircle size={18} className="text-[#25D366]" /> Chat on WhatsApp
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
