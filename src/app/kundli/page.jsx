"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Calendar, MessageCircle, Star, Compass, AlertTriangle, 
  CheckCircle2, Download, Share2, Mail, Printer, Heart, ChevronDown
} from "lucide-react";
import Head from "next/head";

const faqs = [
  { q: "How accurate is the Kundli?", a: "Our Kundli engine uses highly precise NASA ephemeris data combined with authentic Lahiri Ayanamsa, ensuring mathematically perfect planetary positions down to the second." },
  { q: "What if I don't know my exact birth time?", a: "Even an approximate time can provide insights. However, for complete accuracy (especially for D-9 Navamsa), we recommend booking a 'Birth Time Rectification' consultation with our experts." },
  { q: "How is Kundli Matching calculated?", a: "We use the traditional Ashtakoot Milan system analyzing 8 categories (Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi) to calculate the Guna score out of 36." },
  { q: "Can I consult an astrologer after generating my Kundli?", a: "Absolutely. Our free Kundli gives you the raw data and overview. You can instantly book a 1-on-1 consultation for deep analysis and actionable remedies." },
];

export default function KundliPage() {
  const [activeTab, setActiveTab] = useState("kundli"); // "kundli" or "matching"
  const [openFaq, setOpenFaq] = useState(null);

  // SEO Schema
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Free Janam Kundli & Matching | Bajrang Astro",
    "description": "Generate your personalized Vedic Janam Kundli, check compatibility, and receive expert guidance."
  };

  return (
    <>
      <Head>
        <title>Free Janam Kundli & Kundli Matching | Bajrang Astro</title>
        <meta name="description" content="Generate your personalized Vedic Janam Kundli, check compatibility, understand planetary influences, and receive expert guidance." />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Head>

      <div className="flex flex-col min-h-screen bg-[var(--color-brand-bg-primary)]">
        
        {/* HERO SECTION */}
        <section className="relative w-full pt-32 pb-24 overflow-hidden bg-[var(--color-brand-bg-primary)]">
          <div className="absolute inset-0 pointer-events-none">
            {/* Animated Zodiac Wheel Background */}
            <motion.div 
              className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] rounded-full border border-[rgba(229,118,97,0.05)] opacity-50"
              animate={{ rotate: 360 }}
              transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
            >
              {[...Array(12)].map((_, i) => (
                <div key={i} className="absolute top-0 left-1/2 w-[1px] h-full bg-[rgba(229,118,97,0.05)]" style={{ transform: `rotate(${i * 30}deg)` }}></div>
              ))}
            </motion.div>

            {/* Glowing Moon */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.1]"></div>
            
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
                animate={{ opacity: [0.1, 0.6, 0.1], scale: [1, 1.5, 1] }}
                transition={{ duration: Math.random() * 3 + 3, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 mb-6 text-[var(--color-brand-accent-gold)] px-4 py-1.5 rounded-full border border-[rgba(229,118,97,0.2)] bg-[rgba(229,118,97,0.05)] backdrop-blur-sm"
            >
              <Compass size={16} />
              <span className="text-xs font-semibold tracking-widest uppercase">Cosmic Blueprint</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6 max-w-4xl mx-auto leading-tight"
            >
              Discover the Secrets Hidden in Your <span className="text-gradient-gold">Birth Chart</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[var(--color-brand-text-secondary)] text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
            >
              Generate your highly accurate Vedic Janam Kundli, check deep compatibility, understand planetary influences, and decode your life's exact purpose.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <button onClick={() => setActiveTab("kundli")} className={`px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${activeTab === 'kundli' ? 'bg-gradient-gold text-white shadow-[0_0_30px_rgba(229,118,97,0.4)]' : 'glass-panel text-[var(--color-brand-text-primary)] border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)]'}`}>
                <Sparkles size={18} /> Generate Free Kundli
              </button>
              <button onClick={() => setActiveTab("matching")} className={`px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${activeTab === 'matching' ? 'bg-gradient-gold text-white shadow-[0_0_30px_rgba(229,118,97,0.4)]' : 'glass-panel text-[var(--color-brand-text-primary)] border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)]'}`}>
                <Heart size={18} className={activeTab === 'matching' ? 'text-white' : 'text-pink-500'} /> Match Kundli
              </button>
            </motion.div>
          </div>
        </section>

        {/* CONDITIONAL RENDER: KUNDLI OR MATCHING FORMS */}
        <section className="relative w-full py-16 bg-[var(--color-brand-bg-secondary)] z-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatePresence mode="wait">
              {activeTab === "kundli" ? (
                <motion.div 
                  key="kundli"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="glass-panel rounded-[32px] p-8 md:p-12 border border-[rgba(229,118,97,0.3)] shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
                >
                  <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-8 text-center">Enter Birth Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative group">
                      <input type="text" id="name" className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" placeholder=" " />
                      <label htmlFor="name" className="absolute left-4 top-4 text-[var(--color-brand-text-secondary)] text-xs transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[var(--color-brand-accent-gold)] uppercase tracking-wider">Full Name</label>
                    </div>
                    <div className="relative group">
                      <select id="gender" className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors appearance-none">
                        <option value="" className="bg-[var(--color-brand-bg-primary)]"></option>
                        <option value="male" className="bg-[var(--color-brand-bg-primary)]">Male</option>
                        <option value="female" className="bg-[var(--color-brand-bg-primary)]">Female</option>
                      </select>
                      <label htmlFor="gender" className="absolute left-4 top-2 text-[var(--color-brand-accent-gold)] text-[10px] uppercase tracking-wider">Gender</label>
                    </div>
                    <div className="relative group">
                      <input type="date" id="dob" className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" />
                      <label htmlFor="dob" className="absolute left-4 top-2 text-[var(--color-brand-accent-gold)] text-[10px] uppercase tracking-wider">Date of Birth</label>
                    </div>
                    <div className="relative group">
                      <input type="time" id="tob" className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" />
                      <label htmlFor="tob" className="absolute left-4 top-2 text-[var(--color-brand-accent-gold)] text-[10px] uppercase tracking-wider">Time of Birth</label>
                    </div>
                    <div className="relative group md:col-span-2">
                      <input type="text" id="pob" className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" placeholder=" " />
                      <label htmlFor="pob" className="absolute left-4 top-4 text-[var(--color-brand-text-secondary)] text-xs transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[var(--color-brand-accent-gold)] uppercase tracking-wider">Birth Place (City, State, Country)</label>
                    </div>
                  </div>
                  <button className="w-full mt-8 bg-gradient-gold text-white py-4 rounded-xl font-bold text-sm hover:shadow-[0_0_25px_rgba(229,118,97,0.4)] transition-shadow">
                    Generate My Kundli Now
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  key="matching"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                >
                  <div className="glass-panel rounded-[32px] p-8 border border-pink-500/30 relative">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500 rounded-full mix-blend-screen filter blur-[40px] opacity-10"></div>
                    <h3 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6 flex items-center gap-2"><span className="text-pink-500">♀</span> Bride Details</h3>
                    <div className="space-y-4">
                      <input type="text" className="w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 py-3 text-[var(--color-brand-text-primary)] outline-none focus:border-pink-500 placeholder:text-[var(--color-brand-text-secondary)] text-sm" placeholder="Full Name" />
                      <input type="date" className="w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 py-3 text-[var(--color-brand-text-secondary)] outline-none focus:border-pink-500 text-sm" />
                      <input type="time" className="w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 py-3 text-[var(--color-brand-text-secondary)] outline-none focus:border-pink-500 text-sm" />
                      <input type="text" className="w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 py-3 text-[var(--color-brand-text-primary)] outline-none focus:border-pink-500 placeholder:text-[var(--color-brand-text-secondary)] text-sm" placeholder="Birth Place" />
                    </div>
                  </div>

                  <div className="glass-panel rounded-[32px] p-8 border border-blue-500/30 relative">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500 rounded-full mix-blend-screen filter blur-[40px] opacity-10"></div>
                    <h3 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6 flex items-center gap-2"><span className="text-blue-500">♂</span> Groom Details</h3>
                    <div className="space-y-4">
                      <input type="text" className="w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 py-3 text-[var(--color-brand-text-primary)] outline-none focus:border-blue-500 placeholder:text-[var(--color-brand-text-secondary)] text-sm" placeholder="Full Name" />
                      <input type="date" className="w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 py-3 text-[var(--color-brand-text-secondary)] outline-none focus:border-blue-500 text-sm" />
                      <input type="time" className="w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 py-3 text-[var(--color-brand-text-secondary)] outline-none focus:border-blue-500 text-sm" />
                      <input type="text" className="w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 py-3 text-[var(--color-brand-text-primary)] outline-none focus:border-blue-500 placeholder:text-[var(--color-brand-text-secondary)] text-sm" placeholder="Birth Place" />
                    </div>
                  </div>

                  <div className="lg:col-span-2">
                    <button className="w-full bg-gradient-gold text-white py-4 rounded-xl font-bold text-sm hover:shadow-[0_0_25px_rgba(229,118,97,0.4)] transition-shadow">
                      Calculate Ashtakoot Match
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* DEMO KUNDLI DASHBOARD (Visualizing the generated state) */}
        {activeTab === "kundli" && (
          <>
            {/* INTERACTIVE BIRTH CHART */}
            <section className="relative w-full py-24 bg-[var(--color-brand-bg-primary)]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Your Cosmic Blueprint</h2>
                  <p className="text-[var(--color-brand-text-secondary)]">Lagna (Ascendant) Chart - D1</p>
                </div>
                
                <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">
                  <div className="w-full lg:w-1/2 flex justify-center">
                    {/* Simulated North Indian Kundli Chart Graphic */}
                    <div className="relative w-full max-w-[400px] aspect-square border-2 border-[var(--color-brand-accent-gold)] p-4 flex items-center justify-center shadow-[0_0_40px_rgba(229,118,97,0.1)]">
                      <div className="absolute inset-4 border border-[rgba(229,118,97,0.5)]"></div>
                      <svg viewBox="0 0 100 100" className="w-full h-full stroke-[var(--color-brand-accent-gold)] stroke-[0.5] fill-transparent">
                        <line x1="0" y1="0" x2="100" y2="100" />
                        <line x1="100" y1="0" x2="0" y2="100" />
                        <line x1="50" y1="0" x2="100" y2="50" />
                        <line x1="100" y1="50" x2="50" y2="100" />
                        <line x1="50" y1="100" x2="0" y2="50" />
                        <line x1="0" y1="50" x2="50" y2="0" />
                      </svg>
                      {/* Fake Planet Positions */}
                      <span className="absolute top-[20%] text-[var(--color-brand-text-primary)] text-xs font-bold font-heading">Su, Me</span>
                      <span className="absolute left-[20%] text-[var(--color-brand-text-primary)] text-xs font-bold font-heading">Mo</span>
                      <span className="absolute right-[20%] text-[var(--color-brand-text-primary)] text-xs font-bold font-heading">Ma, Ra</span>
                      <span className="absolute bottom-[20%] text-[var(--color-brand-text-primary)] text-xs font-bold font-heading">Ju</span>
                      <span className="absolute top-[40%] left-[40%] text-[var(--color-brand-accent-gold)] text-sm font-bold opacity-50">1</span>
                    </div>
                  </div>
                  
                  <div className="w-full lg:w-1/2">
                    <div className="glass-panel rounded-3xl p-8 border border-[var(--color-brand-border)]">
                      <div className="flex gap-4 border-b border-[var(--color-brand-border)] mb-6 overflow-x-auto hide-scrollbar">
                        <button className="pb-4 text-[var(--color-brand-accent-gold)] font-bold border-b-2 border-[var(--color-brand-accent-gold)] whitespace-nowrap">Planetary Positions</button>
                        <button className="pb-4 text-[var(--color-brand-text-secondary)] font-semibold whitespace-nowrap">House Details</button>
                        <button className="pb-4 text-[var(--color-brand-text-secondary)] font-semibold whitespace-nowrap">Current Dasha</button>
                      </div>
                      
                      <div className="space-y-4">
                        {[
                          { p: "Sun (Surya)", sign: "Aries", h: "1st House", s: "Exalted" },
                          { p: "Moon (Chandra)", sign: "Taurus", h: "2nd House", s: "Exalted" },
                          { p: "Mars (Mangal)", sign: "Capricorn", h: "10th House", s: "Exalted" },
                        ].map((planet, i) => (
                          <div key={i} className="flex justify-between items-center p-4 bg-black/5 rounded-xl border border-[var(--color-brand-border)]">
                            <div>
                              <p className="text-[var(--color-brand-text-primary)] font-bold">{planet.p}</p>
                              <p className="text-xs text-[var(--color-brand-text-secondary)]">{planet.sign} • {planet.h}</p>
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-green-500 bg-green-500/10 px-3 py-1 rounded-full">{planet.s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* DOSHA ANALYSIS */}
            <section className="relative w-full py-24 bg-[var(--color-brand-bg-secondary)] border-t border-[var(--color-brand-border)]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-heading font-bold text-center text-[var(--color-brand-text-primary)] mb-12">Dosha & Yogas Analysis</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { title: "Manglik Dosha", status: "Not Detected", color: "text-green-500", bg: "bg-green-500/10", icon: CheckCircle2 },
                    { title: "Kaal Sarp Dosha", status: "Not Detected", color: "text-green-500", bg: "bg-green-500/10", icon: CheckCircle2 },
                    { title: "Sade Sati Phase", status: "Detected - 2nd Phase", color: "text-yellow-500", bg: "bg-yellow-500/10", icon: AlertTriangle },
                  ].map((dosha, i) => (
                    <div key={i} className="glass-panel p-6 rounded-3xl border border-[var(--color-brand-border)] flex flex-col justify-between">
                      <div>
                        <div className={`w-10 h-10 rounded-full ${dosha.bg} ${dosha.color} flex items-center justify-center mb-4`}>
                          <dosha.icon size={20} />
                        </div>
                        <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-1">{dosha.title}</h4>
                        <p className={`text-sm font-semibold ${dosha.color}`}>{dosha.status}</p>
                      </div>
                      <button className="mt-6 w-full py-2 border border-[var(--color-brand-border)] text-[var(--color-brand-text-primary)] text-xs uppercase tracking-wider rounded-lg hover:bg-[rgba(229,118,97,0.1)] hover:border-[var(--color-brand-accent-gold)] transition-colors">
                        View Remedies
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* DEMO MATCHING DASHBOARD */}
        {activeTab === "matching" && (
          <section className="relative w-full py-24 bg-[var(--color-brand-bg-primary)]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6">Ashtakoot Milan Result</h2>
              <div className="inline-block p-1 rounded-full bg-gradient-to-r from-pink-500 to-blue-500 mb-12">
                <div className="bg-[var(--color-brand-bg-primary)] px-8 py-3 rounded-full">
                  <span className="text-[var(--color-brand-text-primary)] font-bold">Excellent Compatibility</span>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row justify-center items-center gap-12 mb-16">
                <div className="relative w-48 h-48 rounded-full border-8 border-[var(--color-brand-border)] flex items-center justify-center">
                  <div className="absolute inset-[-8px] rounded-full border-8 border-[var(--color-brand-accent-gold)] border-t-transparent border-r-transparent transform rotate-45"></div>
                  <div className="text-center">
                    <p className="text-5xl font-heading font-bold text-[var(--color-brand-accent-gold)]">28.5</p>
                    <p className="text-sm text-[var(--color-brand-text-secondary)] uppercase tracking-wider mt-1">out of 36</p>
                  </div>
                </div>
                
                <div className="text-left space-y-4 max-w-sm">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-[var(--color-brand-text-primary)] font-semibold">Nadi (Health/Genetics)</span>
                    <span className="text-green-500 font-bold">8 / 8</span>
                  </div>
                  <div className="w-full bg-black/10 h-1.5 rounded-full overflow-hidden"><div className="bg-green-500 h-full w-full"></div></div>
                  
                  <div className="flex justify-between items-center text-sm pt-2">
                    <span className="text-[var(--color-brand-text-primary)] font-semibold">Bhakoot (Love/Emotions)</span>
                    <span className="text-yellow-500 font-bold">4 / 7</span>
                  </div>
                  <div className="w-full bg-black/10 h-1.5 rounded-full overflow-hidden"><div className="bg-yellow-500 h-full w-[57%]"></div></div>
                  
                  <div className="flex justify-between items-center text-sm pt-2">
                    <span className="text-[var(--color-brand-text-primary)] font-semibold">Gana (Temperament)</span>
                    <span className="text-green-500 font-bold">6 / 6</span>
                  </div>
                  <div className="w-full bg-black/10 h-1.5 rounded-full overflow-hidden"><div className="bg-green-500 h-full w-full"></div></div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* DOWNLOAD & SHARE SECTION */}
        <section className="relative w-full py-16 bg-[var(--color-brand-bg-secondary)] border-y border-[var(--color-brand-border)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Download, label: "Download PDF" },
                { icon: Share2, label: "Share Report" },
                { icon: Mail, label: "Email to Self" },
                { icon: Printer, label: "Print Format" }
              ].map((action, i) => (
                <button key={i} className="glass-panel p-6 rounded-2xl border border-[var(--color-brand-border)] hover:bg-[rgba(229,118,97,0.05)] hover:border-[rgba(229,118,97,0.3)] transition-all duration-300 flex flex-col items-center justify-center gap-3 group">
                  <action.icon size={24} className="text-[var(--color-brand-text-secondary)] group-hover:text-[var(--color-brand-accent-gold)] transition-colors" />
                  <span className="text-xs font-bold text-[var(--color-brand-text-primary)] uppercase tracking-wider">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* NEED EXPERT ANALYSIS CTA */}
        <section className="relative w-full py-24 bg-gradient-to-b from-[var(--color-brand-bg-secondary)] to-[var(--color-brand-bg-primary)]">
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
                  <Star size={24} className="text-[var(--color-brand-accent-gold)]" />
                </div>
                
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6">Your Kundli Tells a Story</h3>
                <p className="text-[var(--color-brand-text-secondary)] max-w-2xl mx-auto mb-10 text-lg">
                  Let our top Vedic experts decode the exact combinations influencing your career, marriage, and wealth. Get practical remedies today.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_10px_30px_rgba(229,118,97,0.4)] transition-all duration-300">
                    <Calendar size={18} /> Book Expert Analysis
                  </button>
                  <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-all duration-300">
                    <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp Now
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-primary)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-heading font-bold text-center text-[var(--color-brand-text-primary)] mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="glass-panel rounded-2xl border border-[var(--color-brand-border)] overflow-hidden">
                  <button 
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-black/5 transition-colors"
                  >
                    <span className={`font-semibold ${openFaq === index ? 'text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-primary)]'}`}>{faq.q}</span>
                    <ChevronDown size={20} className={`text-[var(--color-brand-text-secondary)] transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-6 text-sm text-[var(--color-brand-text-secondary)] leading-relaxed"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
