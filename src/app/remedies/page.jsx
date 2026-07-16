"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Diamond, Flame, Search, ArrowRight, Heart, Briefcase, Droplet, Sun } from "lucide-react";
import Link from "next/link";

const categories = [
  { name: "Love & Marriage", icon: Heart },
  { name: "Career Growth", icon: Briefcase },
  { name: "Health & Wellness", icon: Droplet },
  { name: "Wealth & Prosperity", icon: Sun },
];

const remedies = [
  {
    title: "Navgraha Shanti Pooja",
    category: "Astrological Ritual",
    description: "A powerful pooja to pacify malefic planets and enhance the positive influence of beneficial planets in your horoscope.",
    icon: Flame
  },
  {
    title: "Yellow Sapphire (Pukhraj)",
    category: "Gemstone Therapy",
    description: "Wearing a certified Yellow Sapphire brings wealth, wisdom, and success in career and marriage by strengthening Jupiter.",
    icon: Diamond
  },
  {
    title: "Maha Mrityunjaya Jaap",
    category: "Mantra Chanting",
    description: "The ultimate healing mantra dedicated to Lord Shiva to overcome severe health issues and eliminate fear.",
    icon: Sparkles
  },
  {
    title: "Vastu Pyramids",
    category: "Vastu Correction",
    description: "Placing energized brass pyramids in specific directions to neutralize negative energy without structural changes.",
    icon: Sun
  }
];

export default function RemediesHub() {
  return (
    <div className="min-h-screen bg-[var(--color-brand-bg-primary)] pt-12 pb-24">
      {/* Hero Section */}
      <section className="container mx-auto px-6 relative z-10 text-center max-w-4xl pt-12 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[var(--color-brand-border)] mb-8"
        >
          <Sparkles size={16} className="text-[var(--color-brand-accent-gold)]" />
          <span className="text-sm font-medium text-[var(--color-brand-text-primary)]">Vedic Remedies & Solutions</span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold font-heading mb-6 text-[var(--color-brand-text-primary)]"
        >
          Transform Your Life With <br />
          <span className="text-gradient-gold">Authentic Remedies</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-[var(--color-brand-text-secondary)] mb-10 max-w-2xl mx-auto"
        >
          Discover powerful mantras, gemstone recommendations, and rituals to overcome obstacles and attract positive cosmic energy.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative max-w-xl mx-auto"
        >
          <input 
            type="text" 
            placeholder="Search for remedies (e.g., 'Career success', 'Health issues')..."
            className="w-full bg-[var(--color-brand-bg-secondary)] border border-[var(--color-brand-border)] rounded-full px-6 py-4 pl-12 text-[var(--color-brand-text-primary)] focus:outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-brand-text-secondary)]" size={20} />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[var(--color-brand-accent-gold)] text-white px-6 py-2 rounded-full font-medium hover:shadow-[0_0_15px_rgba(229,118,97,0.4)] transition-all">
            Search
          </button>
        </motion.div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-6 max-w-7xl mb-16">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat, idx) => (
            <button 
              key={idx}
              className="glass-panel px-6 py-3 rounded-full flex items-center gap-2 hover:border-[var(--color-brand-accent-gold)] hover:text-[var(--color-brand-accent-gold)] transition-all text-[var(--color-brand-text-primary)] font-medium"
            >
              <cat.icon size={18} />
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Remedies Grid */}
      <section className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {remedies.map((remedy, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-3xl border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-all group"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-[rgba(229,118,97,0.1)] flex items-center justify-center border border-[var(--color-brand-accent-gold)] shrink-0">
                  <remedy.icon size={28} className="text-[var(--color-brand-accent-gold)]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-2 block">
                    {remedy.category}
                  </span>
                  <h3 className="text-2xl font-bold font-heading text-[var(--color-brand-text-primary)] mb-3">
                    {remedy.title}
                  </h3>
                  <p className="text-[var(--color-brand-text-secondary)] mb-6 leading-relaxed">
                    {remedy.description}
                  </p>
                  <Link href="/book" className="inline-flex items-center gap-2 text-[var(--color-brand-text-primary)] font-semibold hover:text-[var(--color-brand-accent-gold)] transition-colors">
                    Consult for this remedy <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 mt-20 text-center">
        <div className="glass-panel p-12 rounded-3xl border border-[var(--color-brand-accent-gold)] bg-[rgba(229,118,97,0.05)] inline-block w-full max-w-4xl">
          <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Need Personalized Remedies?</h2>
          <p className="text-[var(--color-brand-text-secondary)] mb-8 max-w-xl mx-auto">
            Generic remedies may not work for everyone. Book a consultation with our expert astrologers to get powerful remedies specifically tailored to your birth chart.
          </p>
          <Link href="/book" className="bg-gradient-gold text-white px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2 hover:shadow-[0_0_30px_rgba(229,118,97,0.3)] transition-all">
            Get Personalized Remedies <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
