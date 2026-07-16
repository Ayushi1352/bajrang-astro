"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Calendar, MessageCircle, Search, 
  Sun, Moon, Star, Clock, Heart, Briefcase, 
  DollarSign, Activity, X, ChevronRight, Compass, Flame, Droplets, Wind
} from "lucide-react";
import Head from "next/head";

// Mock Data for Zodiacs
const zodiacs = [
  { id: "aries", name: "Aries", date: "Mar 21 - Apr 19", element: "Fire", symbol: "♈", icon: Flame, color: "Red" },
  { id: "taurus", name: "Taurus", date: "Apr 20 - May 20", element: "Earth", symbol: "♉", icon: Compass, color: "Green" },
  { id: "gemini", name: "Gemini", date: "May 21 - Jun 20", element: "Air", symbol: "♊", icon: Wind, color: "Yellow" },
  { id: "cancer", name: "Cancer", date: "Jun 21 - Jul 22", element: "Water", symbol: "♋", icon: Droplets, color: "Silver" },
  { id: "leo", name: "Leo", date: "Jul 23 - Aug 22", element: "Fire", symbol: "♌", icon: Flame, color: "Gold" },
  { id: "virgo", name: "Virgo", date: "Aug 23 - Sep 22", element: "Earth", symbol: "♍", icon: Compass, color: "Brown" },
  { id: "libra", name: "Libra", date: "Sep 23 - Oct 22", element: "Air", symbol: "♎", icon: Wind, color: "Pink" },
  { id: "scorpio", name: "Scorpio", date: "Oct 23 - Nov 21", element: "Water", symbol: "♏", icon: Droplets, color: "Black" },
  { id: "sagittarius", name: "Sagittarius", date: "Nov 22 - Dec 21", element: "Fire", symbol: "♐", icon: Flame, color: "Purple" },
  { id: "capricorn", name: "Capricorn", date: "Dec 22 - Jan 19", element: "Earth", symbol: "♑", icon: Compass, color: "Grey" },
  { id: "aquarius", name: "Aquarius", date: "Jan 20 - Feb 18", element: "Air", symbol: "♒", icon: Wind, color: "Blue" },
  { id: "pisces", name: "Pisces", date: "Feb 19 - Mar 20", element: "Water", symbol: "♓", icon: Droplets, color: "Sea Green" },
];

const timeFilters = ["Today", "Tomorrow", "Weekly", "Monthly", "Yearly"];

export default function HoroscopePage() {
  const [activeFilter, setActiveFilter] = useState("Today");
  const [selectedZodiac, setSelectedZodiac] = useState(null);
  const [isFocused, setIsFocused] = useState(false);

  // SEO Schema
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Horoscope Hub | Bajrang Astro",
    "description": "Accurate daily, weekly, and monthly horoscopes based on authentic Vedic astrology."
  };

  return (
    <>
      <Head>
        <title>Horoscope Hub | Bajrang Astro - Premium Predictions</title>
        <meta name="description" content="Explore accurate daily, weekly, monthly, and yearly horoscope predictions based on authentic Vedic astrology." />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Head>

      <div className="flex flex-col min-h-screen bg-[var(--color-brand-bg-primary)]">
        
        {/* HERO SECTION */}
        <section className="relative w-full pt-32 pb-24 overflow-hidden bg-[var(--color-brand-bg-primary)]">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[250px] opacity-[0.06]"></div>
            
            {/* Animated Moon Glow */}
            <motion.div 
              className="absolute top-20 left-1/4 w-[400px] h-[400px] rounded-full bg-white mix-blend-screen filter blur-[150px]"
              animate={{ opacity: [0.02, 0.05, 0.02], scale: [1, 1.1, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Constellation SVGs */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
              <pattern id="stars-hero" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1.5" fill="#D4AF37" />
                <circle cx="80" cy="50" r="1.5" fill="#FFFFFF" />
                <circle cx="40" cy="100" r="1.5" fill="#D4AF37" />
                <path d="M20,20 L80,50 L40,100 Z" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
              </pattern>
              <rect x="0" y="0" width="100%" height="100%" fill="url(#stars-hero)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 mb-6 text-[var(--color-brand-accent-gold)] px-4 py-1.5 rounded-full border border-[rgba(229,118,97,0.2)] bg-[rgba(229,118,97,0.05)] backdrop-blur-sm"
            >
              <Star size={16} />
              <span className="text-xs font-semibold tracking-widest uppercase">Horoscope Hub</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6 max-w-4xl mx-auto leading-tight"
            >
              Discover What the Stars Have <span className="text-gradient-gold">Planned for You</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[var(--color-brand-text-secondary)] text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
            >
              Explore accurate daily, weekly, monthly, and yearly horoscope predictions based on authentic Vedic astrology calculations.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(229,118,97,0.4)] hover:-translate-y-1 transition-all duration-300">
                <Sun size={18} /> Check Today's Horoscope
              </button>
              <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[var(--color-brand-border)] px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:border-[var(--color-brand-accent-gold)] transition-all duration-300">
                <Calendar size={18} /> Book Consultation
              </button>
            </motion.div>
          </div>
        </section>

        {/* SEARCH & FILTERS */}
        <section className="relative w-full py-8 bg-[var(--color-brand-bg-secondary)] border-y border-[var(--color-brand-border)] sticky top-[80px] z-40 backdrop-blur-md bg-opacity-90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            
            <div className="flex overflow-x-auto gap-3 w-full md:w-auto hide-scrollbar pb-2 md:pb-0">
              {timeFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`shrink-0 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                    activeFilter === filter 
                      ? "bg-[rgba(229,118,97,0.15)] border-[var(--color-brand-accent-gold)] text-[var(--color-brand-accent-gold)] shadow-[0_0_15px_rgba(229,118,97,0.3)]" 
                      : "glass-panel text-[var(--color-brand-text-primary)] border-[var(--color-brand-border)] hover:border-[rgba(229,118,97,0.3)] hover:text-[var(--color-brand-accent-gold)]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72 group">
              <div className={`absolute inset-0 bg-gradient-gold rounded-full blur-md opacity-0 transition-opacity duration-300 ${isFocused ? 'opacity-20' : 'group-hover:opacity-10'}`}></div>
              <div className={`relative glass-panel rounded-full flex items-center px-4 py-2.5 border transition-colors duration-300 ${isFocused ? 'border-[var(--color-brand-accent-gold)] bg-[rgba(229,118,97,0.05)]' : 'border-[var(--color-brand-border)]'}`}>
                <Search size={16} className={`${isFocused ? 'text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-secondary)]'} mr-3 transition-colors`} />
                <input 
                  type="text" 
                  placeholder="Search your zodiac sign..." 
                  className="bg-transparent border-none outline-none text-[var(--color-brand-text-primary)] text-sm w-full placeholder:text-[var(--color-brand-text-secondary)]"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                />
              </div>
            </div>

          </div>
        </section>

        {/* INTERACTIVE ZODIAC SELECTOR */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-primary)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Select Your Sign</h2>
              <p className="text-[var(--color-brand-text-secondary)]">Click on your zodiac sign to reveal your personalized {activeFilter.toLowerCase()} reading.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {zodiacs.map((zodiac, i) => (
                <motion.div 
                  key={zodiac.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedZodiac(zodiac)}
                  className="glass-panel rounded-3xl p-6 border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(229,118,97,0.15)] group"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 group-hover:text-[var(--color-brand-accent-gold)] transition-all duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">{zodiac.symbol}</div>
                  <h3 className="text-lg font-heading font-bold text-[var(--color-brand-text-primary)] group-hover:text-[var(--color-brand-accent-gold)] transition-colors">{zodiac.name}</h3>
                  <p className="text-[10px] text-[var(--color-brand-text-secondary)] mt-1 uppercase tracking-wider">{zodiac.date}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HOROSCOPE MODAL */}
        <AnimatePresence>
          {selectedZodiac && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
            >
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 30 }} 
                animate={{ scale: 1, opacity: 1, y: 0 }} 
                exit={{ scale: 0.95, opacity: 0, y: 30 }} 
                className="w-full max-w-5xl max-h-[90vh] overflow-y-auto hide-scrollbar glass-panel rounded-[32px] border border-[var(--color-brand-accent-gold)] shadow-[0_30px_60px_rgba(229,118,97,0.2)] relative bg-[var(--color-brand-bg-primary)]"
              >
                <div className="sticky top-0 right-0 left-0 p-6 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-[var(--color-brand-border)] z-20">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{selectedZodiac.symbol}</span>
                    <div>
                      <h2 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)]">{selectedZodiac.name} Horoscope</h2>
                      <p className="text-xs text-[var(--color-brand-accent-gold)] uppercase tracking-widest">{activeFilter} • {selectedZodiac.date}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedZodiac(null)} 
                    className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-[var(--color-brand-text-primary)] hover:bg-[var(--color-brand-accent-gold)] hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                
                <div className="p-8 md:p-12">
                  <p className="text-lg text-[var(--color-brand-text-secondary)] mb-10 leading-relaxed first-letter:text-5xl first-letter:font-heading first-letter:text-[var(--color-brand-accent-gold)] first-letter:float-left first-letter:mr-3">
                    The planetary alignments suggest a period of significant emotional and professional transformation. The cosmic energy is pushing you to step out of your comfort zone. Trust your intuition today, as unexpected opportunities may arise from casual conversations. Maintain balance between your personal ambitions and family commitments.
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {[
                      { l: "Lucky Number", v: "7, 14, 21" },
                      { l: "Lucky Color", v: selectedZodiac.color },
                      { l: "Lucky Time", v: "02:00 PM - 04:00 PM" },
                      { l: "Mood", v: "Optimistic" }
                    ].map((item, i) => (
                      <div key={i} className="bg-black/5 border border-[var(--color-brand-border)] rounded-2xl p-4 text-center">
                        <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-1">{item.l}</p>
                        <p className="text-sm font-bold text-[var(--color-brand-accent-gold)]">{item.v}</p>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6">Detailed Forecast</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="glass-panel p-6 rounded-2xl border border-[var(--color-brand-border)]">
                      <Heart size={24} className="text-pink-500 mb-4" />
                      <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-2">Love & Relationships</h4>
                      <p className="text-sm text-[var(--color-brand-text-secondary)]">Communication is key today. Single individuals might find unexpected connections, while couples should focus on active listening to resolve lingering minor conflicts.</p>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl border border-[var(--color-brand-border)]">
                      <Briefcase size={24} className="text-blue-500 mb-4" />
                      <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-2">Career & Business</h4>
                      <p className="text-sm text-[var(--color-brand-text-secondary)]">A favorable time for negotiations. Your leadership qualities will be noticed by superiors. Avoid hasty financial investments; focus on long-term strategy.</p>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl border border-[var(--color-brand-border)]">
                      <Activity size={24} className="text-green-500 mb-4" />
                      <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-2">Health & Wellness</h4>
                      <p className="text-sm text-[var(--color-brand-text-secondary)]">Mental fatigue might slow you down. Incorporate a 15-minute meditation session into your routine. Pay attention to your digestive health today.</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[rgba(229,118,97,0.1)] to-transparent border-l-4 border-[var(--color-brand-accent-gold)] p-8 rounded-r-3xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <h4 className="text-xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">Need Deeper Insights?</h4>
                      <p className="text-sm text-[var(--color-brand-text-secondary)] max-w-xl">General horoscopes provide an overview. For a highly accurate reading based on your exact birth time and date, consult our expert astrologers.</p>
                    </div>
                    <button className="shrink-0 bg-gradient-gold text-white px-8 py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(229,118,97,0.4)] transition-shadow">
                      <Calendar size={18} /> Book Consultation
                    </button>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* TODAY'S PANCHANG (Dashboard Layout) */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-secondary)] border-t border-[var(--color-brand-border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 mb-4 text-[var(--color-brand-accent-gold)] px-4 py-1.5 rounded-full border border-[rgba(229,118,97,0.2)] bg-[rgba(229,118,97,0.05)] backdrop-blur-sm"
                >
                  <Clock size={16} />
                  <span className="text-xs font-semibold tracking-widest uppercase">Daily Cosmic Data</span>
                </motion.div>
                <h2 className="text-4xl font-heading font-bold text-[var(--color-brand-text-primary)]">Today's Panchang</h2>
              </div>
              <p className="text-sm text-[var(--color-brand-text-secondary)] mt-4 md:mt-0">Accurate Vedic timing for {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { l: "Tithi", v: "Krishna Paksha Ashtami", d: "Favorable for inner work" },
                { l: "Nakshatra", v: "Rohini", d: "Auspicious for beginnings" },
                { l: "Yoga", v: "Dhriti", d: "Brings patience and stability" },
                { l: "Karana", v: "Balava", d: "Good for spiritual practices" }
              ].map((item, i) => (
                <div key={i} className="glass-panel p-6 rounded-3xl border border-[var(--color-brand-border)] relative overflow-hidden group hover:border-[var(--color-brand-accent-gold)] transition-colors duration-300">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[40px] opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-2">{item.l}</p>
                  <p className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-2">{item.v}</p>
                  <p className="text-xs text-[var(--color-brand-accent-gold)]">{item.d}</p>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="glass-panel p-8 rounded-3xl border border-[var(--color-brand-border)] flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
                    <Sun size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-1">Sunrise & Sunset</p>
                    <p className="text-sm font-bold text-[var(--color-brand-text-primary)]">06:14 AM - 07:22 PM</p>
                  </div>
                </div>
              </div>
              <div className="glass-panel p-8 rounded-3xl border border-red-500/20 bg-red-500/5 flex items-center justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-500 rounded-full filter blur-[50px] opacity-10"></div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-red-400 uppercase tracking-wider mb-1 font-bold">Rahu Kaal (Inauspicious)</p>
                    <p className="text-sm font-bold text-[var(--color-brand-text-primary)]">04:30 PM - 06:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* RECOMMENDED REMEDIES */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-primary)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-heading font-bold text-center text-[var(--color-brand-text-primary)] mb-16">Cosmic Remedies for Today</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Gemstones", desc: "Wear Yellow Sapphire to boost Jupiter's positive influence today.", icon: Flame, color: "text-yellow-500", bg: "bg-yellow-500/10" },
                { title: "Mantras", desc: "Chant 'Om Namah Shivaya' 108 times for mental clarity.", icon: Sparkles, color: "text-[var(--color-brand-accent-gold)]", bg: "bg-[rgba(229,118,97,0.1)]" },
                { title: "Charity", desc: "Donate green items or food to balance Mercury.", icon: Heart, color: "text-green-500", bg: "bg-green-500/10" }
              ].map((remedy, i) => (
                <div key={i} className="glass-panel p-8 rounded-[32px] border border-[var(--color-brand-border)] hover:border-[rgba(229,118,97,0.3)] transition-all duration-300 hover:-translate-y-2">
                  <div className={`w-14 h-14 rounded-2xl ${remedy.bg} ${remedy.color} flex items-center justify-center mb-6`}>
                    <remedy.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--color-brand-text-primary)] mb-3">{remedy.title}</h3>
                  <p className="text-sm text-[var(--color-brand-text-secondary)]">{remedy.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative w-full py-24 bg-gradient-to-t from-[var(--color-brand-bg-primary)] to-[var(--color-brand-bg-secondary)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-panel rounded-[32px] p-10 md:p-16 border border-[var(--color-brand-accent-gold)] text-center relative overflow-hidden shadow-[0_20px_60px_rgba(229,118,97,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(229,118,97,0.15)] to-transparent pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[rgba(229,118,97,0.1)] border border-[rgba(229,118,97,0.3)] mb-6">
                  <Sparkles size={24} className="text-[var(--color-brand-accent-gold)]" />
                </div>
                
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6">Need Personal Guidance?</h3>
                <p className="text-[var(--color-brand-text-secondary)] max-w-2xl mx-auto mb-10 text-lg">
                  General horoscopes provide an overview. For highly accurate predictions based on your exact birth time, book a private consultation.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_10px_30px_rgba(229,118,97,0.4)] hover:-translate-y-1 transition-all duration-300">
                    <Calendar size={18} /> Book Consultation
                  </button>
                  <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-all duration-300">
                    <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp Now
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

      </div>
    </>
  );
}
