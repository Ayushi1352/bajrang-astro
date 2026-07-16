"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Calendar, Heart, Briefcase, DollarSign, Activity, Moon, Compass, Clock, ArrowRight } from "lucide-react";

// Mock Data for the 12 Zodiac Signs
const zodiacData = [
  { sign: "Aries", symbol: "♈", element: "Fire", color: "Crimson Red", number: "9", planet: "Mars", love: 85, career: 90, finance: 75, health: 80, moonPhase: "Waxing Crescent", luckyTime: "2:00 PM", advice: "Channel your fiery energy into productive leadership today." },
  { sign: "Taurus", symbol: "♉", element: "Earth", color: "Emerald Green", number: "6", planet: "Venus", love: 92, career: 70, finance: 88, health: 85, moonPhase: "First Quarter", luckyTime: "4:30 PM", advice: "Patience will reward you in financial matters today." },
  { sign: "Gemini", symbol: "♊", element: "Air", color: "Yellow", number: "5", planet: "Mercury", love: 75, career: 85, finance: 70, health: 90, moonPhase: "Full Moon", luckyTime: "10:00 AM", advice: "Communication is your key to resolving a lingering conflict." },
  { sign: "Cancer", symbol: "♋", element: "Water", color: "Silver", number: "2", planet: "Moon", love: 95, career: 60, finance: 80, health: 75, moonPhase: "Waning Gibbous", luckyTime: "8:00 PM", advice: "Trust your intuition when dealing with family matters." },
  { sign: "Leo", symbol: "♌", element: "Fire", color: "Gold", number: "1", planet: "Sun", love: 88, career: 95, finance: 85, health: 80, moonPhase: "New Moon", luckyTime: "12:00 PM", advice: "Your natural charisma will open unexpected career doors." },
  { sign: "Virgo", symbol: "♍", element: "Earth", color: "Navy Blue", number: "5", planet: "Mercury", love: 70, career: 92, finance: 88, health: 95, moonPhase: "Waxing Crescent", luckyTime: "9:00 AM", advice: "Attention to detail will save you from a costly mistake." },
  { sign: "Libra", symbol: "♎", element: "Air", color: "Pastel Pink", number: "6", planet: "Venus", love: 90, career: 80, finance: 75, health: 85, moonPhase: "First Quarter", luckyTime: "6:00 PM", advice: "Seek balance; don't compromise your own needs for others." },
  { sign: "Scorpio", symbol: "♏", element: "Water", color: "Deep Maroon", number: "9", planet: "Pluto", love: 85, career: 88, finance: 90, health: 70, moonPhase: "Full Moon", luckyTime: "11:00 PM", advice: "Embrace transformation. Let go of what no longer serves you." },
  { sign: "Sagittarius", symbol: "♐", element: "Fire", color: "Purple", number: "3", planet: "Jupiter", love: 80, career: 75, finance: 85, health: 90, moonPhase: "Waning Gibbous", luckyTime: "3:00 PM", advice: "Your optimism will attract a lucrative opportunity." },
  { sign: "Capricorn", symbol: "♑", element: "Earth", color: "Dark Brown", number: "8", planet: "Saturn", love: 70, career: 98, finance: 92, health: 80, moonPhase: "New Moon", luckyTime: "8:00 AM", advice: "Discipline and structure are your best friends today." },
  { sign: "Aquarius", symbol: "♒", element: "Air", color: "Electric Blue", number: "4", planet: "Uranus", love: 75, career: 85, finance: 70, health: 88, moonPhase: "Waxing Crescent", luckyTime: "5:00 PM", advice: "Innovative thinking will solve a complex problem at work." },
  { sign: "Pisces", symbol: "♓", element: "Water", color: "Sea Green", number: "7", planet: "Neptune", love: 95, career: 70, finance: 75, health: 82, moonPhase: "First Quarter", luckyTime: "7:00 PM", advice: "Creative pursuits will bring you unexpected emotional peace." }
];

export default function ZodiacExperience() {
  const [selectedSign, setSelectedSign] = useState(null);

  const selectedData = selectedSign ? zodiacData.find(z => z.sign === selectedSign) : null;

  return (
    <section className="py-24 md:py-32 relative bg-[var(--color-brand-bg-primary)] overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-brand-bg-secondary)_0%,_transparent_70%)] opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-brand-accent-purple)] rounded-full blur-[200px] opacity-10 mix-blend-screen pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[var(--color-brand-border)] mb-6"
          >
            <Sparkles size={16} className="text-[var(--color-brand-accent-gold)]" />
            <span className="text-xs font-bold tracking-widest text-[var(--color-brand-text-primary)] uppercase">
              Interactive Astrology
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6"
          >
            Discover Your Daily <span className="text-gradient-gold">Horoscope</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-brand-text-secondary)] max-w-2xl mx-auto text-lg"
          >
            Select your zodiac sign to unlock personalized insights, planetary influences, and your cosmic scores for today.
          </motion.p>
        </div>

        {/* Main Interactive Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Zodiac Grid Selection (Left/Top) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {zodiacData.map((zodiac, idx) => {
                const isActive = selectedSign === zodiac.sign;
                return (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setSelectedSign(zodiac.sign)}
                    className={`relative p-4 rounded-2xl glass-panel border flex flex-col items-center justify-center gap-3 transition-all duration-300 group overflow-hidden ${
                      isActive 
                        ? 'border-[var(--color-brand-accent-gold)] shadow-[0_0_20px_rgba(212,175,55,0.2)] bg-[rgba(212,175,55,0.05)]' 
                        : 'border-[var(--color-brand-border)] hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.02)]'
                    }`}
                  >
                    {isActive && (
                      <motion.div 
                        layoutId="activeGlow"
                        className="absolute inset-0 bg-gradient-to-t from-[rgba(212,175,55,0.1)] to-transparent"
                      />
                    )}
                    
                    <div className={`text-3xl transition-transform duration-300 ${isActive ? 'scale-110 text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-secondary)] group-hover:text-[var(--color-brand-text-primary)] group-hover:scale-110'}`}>
                      {zodiac.symbol}
                    </div>
                    
                    <span className={`text-xs font-semibold tracking-wider uppercase transition-colors ${
                      isActive ? 'text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-secondary)] group-hover:text-[var(--color-brand-text-primary)]'
                    }`}>
                      {zodiac.sign}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Horoscope Data Card (Right/Bottom) */}
          <div className="lg:col-span-5 order-1 lg:order-2 h-full">
            <AnimatePresence mode="wait">
              {selectedData ? (
                <motion.div
                  key={selectedData.sign}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel p-8 rounded-3xl border border-[var(--color-brand-border)] relative overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.3)] h-full"
                >
                  {/* Subtle Background Icon */}
                  <div className="absolute -bottom-10 -right-10 text-[180px] text-[var(--color-brand-accent-gold)] opacity-[0.03] select-none pointer-events-none">
                    {selectedData.symbol}
                  </div>

                  {/* Header */}
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-[var(--color-brand-border)] relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full border border-[var(--color-brand-accent-gold)] flex items-center justify-center bg-[rgba(212,175,55,0.1)]">
                        <span className="text-3xl text-[var(--color-brand-accent-gold)]">{selectedData.symbol}</span>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold font-heading text-[var(--color-brand-text-primary)]">{selectedData.sign}</h3>
                        <p className="text-sm text-[var(--color-brand-text-secondary)]">{selectedData.element} Sign</p>
                      </div>
                    </div>
                  </div>

                  {/* Lucky Elements Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                    <div className="bg-[rgba(0,0,0,0.2)] rounded-xl p-4 border border-[var(--color-brand-border)]">
                      <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-1 font-semibold">Lucky Color</p>
                      <p className="text-sm font-semibold text-[var(--color-brand-text-primary)] flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: selectedData.color.toLowerCase().replace(' ', '') }}></span>
                        {selectedData.color}
                      </p>
                    </div>
                    <div className="bg-[rgba(0,0,0,0.2)] rounded-xl p-4 border border-[var(--color-brand-border)]">
                      <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-1 font-semibold">Lucky Number</p>
                      <p className="text-sm font-semibold text-[var(--color-brand-text-primary)]">{selectedData.number}</p>
                    </div>
                  </div>

                  {/* Life Scores */}
                  <div className="space-y-5 mb-8 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-24 flex items-center gap-2 text-sm text-[var(--color-brand-text-secondary)]"><Briefcase size={16} className="text-[#3B82F6]" /> Career</div>
                      <div className="flex-1 h-1.5 bg-black/30 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${selectedData.career}%` }} transition={{ duration: 1, delay: 0.1 }} className="h-full bg-gradient-to-r from-[#3B82F6] to-[#93C5FD] rounded-full"></motion.div>
                      </div>
                      <div className="w-8 text-right text-xs font-bold text-[var(--color-brand-text-primary)]">{selectedData.career}%</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-24 flex items-center gap-2 text-sm text-[var(--color-brand-text-secondary)]"><Heart size={16} className="text-[#F43F5E]" /> Love</div>
                      <div className="flex-1 h-1.5 bg-black/30 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${selectedData.love}%` }} transition={{ duration: 1, delay: 0.2 }} className="h-full bg-gradient-to-r from-[#F43F5E] to-[#FDA4AF] rounded-full"></motion.div>
                      </div>
                      <div className="w-8 text-right text-xs font-bold text-[var(--color-brand-text-primary)]">{selectedData.love}%</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-24 flex items-center gap-2 text-sm text-[var(--color-brand-text-secondary)]"><DollarSign size={16} className="text-[#10B981]" /> Finance</div>
                      <div className="flex-1 h-1.5 bg-black/30 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${selectedData.finance}%` }} transition={{ duration: 1, delay: 0.3 }} className="h-full bg-gradient-to-r from-[#10B981] to-[#6EE7B7] rounded-full"></motion.div>
                      </div>
                      <div className="w-8 text-right text-xs font-bold text-[var(--color-brand-text-primary)]">{selectedData.finance}%</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-24 flex items-center gap-2 text-sm text-[var(--color-brand-text-secondary)]"><Activity size={16} className="text-[var(--color-brand-accent-gold)]" /> Health</div>
                      <div className="flex-1 h-1.5 bg-black/30 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${selectedData.health}%` }} transition={{ duration: 1, delay: 0.4 }} className="h-full bg-gradient-gold rounded-full"></motion.div>
                      </div>
                      <div className="w-8 text-right text-xs font-bold text-[var(--color-brand-text-primary)]">{selectedData.health}%</div>
                    </div>
                  </div>

                  {/* Cosmic Info */}
                  <div className="grid grid-cols-2 gap-4 mb-8 relative z-10 pt-6 border-t border-[var(--color-brand-border)]">
                    <div className="flex items-center gap-3">
                      <Compass size={18} className="text-[var(--color-brand-text-secondary)]" />
                      <div>
                        <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-wider">Ruling Planet</p>
                        <p className="text-sm font-semibold text-[var(--color-brand-text-primary)]">{selectedData.planet}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Moon size={18} className="text-[var(--color-brand-text-secondary)]" />
                      <div>
                        <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-wider">Moon Phase</p>
                        <p className="text-sm font-semibold text-[var(--color-brand-text-primary)]">{selectedData.moonPhase}</p>
                      </div>
                    </div>
                  </div>

                  {/* Advice */}
                  <div className="mb-2 relative z-10">
                    <p className="text-sm text-[var(--color-brand-text-primary)] italic border-l-2 border-[var(--color-brand-accent-gold)] pl-4 py-1">
                      "{selectedData.advice}"
                    </p>
                  </div>

                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full min-h-[500px] glass-panel rounded-3xl border border-[var(--color-brand-border)] flex flex-col items-center justify-center p-8 text-center"
                >
                  <div className="w-24 h-24 rounded-full border border-[var(--color-brand-accent-gold)] flex items-center justify-center mb-6 bg-[rgba(212,175,55,0.05)] shadow-[0_0_30px_rgba(212,175,55,0.1)]">
                    <Sparkles className="text-[var(--color-brand-accent-gold)] animate-pulse" size={40} />
                  </div>
                  <h3 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Awaiting Your Sign</h3>
                  <p className="text-[var(--color-brand-text-secondary)] text-base max-w-sm">
                    Select your zodiac sign from the grid to reveal your personalized cosmic reading, scores, and planetary influences for today.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-gradient-gold text-white px-8 py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:scale-105 hover:shadow-[0_10px_30px_rgba(212,175,55,0.4)] transition-all duration-300 border border-[#FDE047]/30">
              Get Full Horoscope <ArrowRight size={16} />
            </button>
            <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[var(--color-brand-border)] px-8 py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[rgba(255,255,255,0.05)] hover:border-[var(--color-brand-accent-gold)] transition-all duration-300">
              <Calendar size={16} /> Book Consultation
            </button>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
