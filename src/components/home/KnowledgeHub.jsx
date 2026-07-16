"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Search, 
  Clock, 
  Calendar, 
  Eye, 
  Heart, 
  Bookmark, 
  ArrowRight,
  Mail,
  MessageCircle
} from "lucide-react";

// Mock Data
const filters = ["Latest", "Popular", "Trending", "Editor's Pick", "Most Read"];

const featuredArticle = {
  id: "f1",
  category: "Planetary Transits",
  title: "Saturn Transit in Aquarius: What It Means For Your Zodiac Sign in 2026",
  description: "The grand master of karma has entered its home sign. Discover how this powerful 2.5-year planetary shift will impact your career, relationships, and financial stability.",
  readTime: "8 min read",
  date: "July 12, 2026",
  image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=1000&auto=format&fit=crop"
};

const articles = [
  {
    id: 1,
    category: "Daily Horoscope",
    title: "12 Zodiac Signs: Daily Cosmic Energy Forecast",
    description: "Navigate today's planetary alignments with our expert breakdown of emotional trends and lucky timings.",
    readTime: "3 min read",
    views: "12.4k",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    category: "Vastu Shastra",
    title: "5 Vastu Corrections to Attract Wealth Immediately",
    description: "Simple, highly effective adjustments to your home's northern sector that unlock financial abundance.",
    readTime: "5 min read",
    views: "8.1k",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    category: "Love & Marriage",
    title: "Understanding Manglik Dosha: Myths vs Reality",
    description: "Decoding the most feared dosha in Vedic astrology and exploring real, practical remedies for marriage.",
    readTime: "7 min read",
    views: "24.5k",
    image: "https://images.unsplash.com/photo-1518104593124-ac2eeb9a4f75?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    category: "Gemstones",
    title: "The Power of Yellow Sapphire (Pukhraj)",
    description: "How Jupiter's gemstone can drastically alter your career trajectory and bring prosperity.",
    readTime: "4 min read",
    views: "15.2k",
    image: "https://images.unsplash.com/photo-1599661559132-7ce486f03403?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    category: "Numerology",
    title: "Calculating Your Destiny Number for Success",
    description: "Learn how your birth date holds the mathematical key to understanding your true life purpose.",
    readTime: "6 min read",
    views: "19.8k",
    image: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    category: "Spiritual Remedies",
    title: "Mantras for Mental Peace and Anxiety Relief",
    description: "Ancient sound vibrations and specific chants proven to calm the restless mind.",
    readTime: "5 min read",
    views: "32.1k",
    image: "https://images.unsplash.com/photo-1545389336-cf090694435e?q=80&w=600&auto=format&fit=crop"
  }
];

export default function KnowledgeHub() {
  const [activeFilter, setActiveFilter] = useState("Latest");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <section className="relative w-full py-24 overflow-hidden bg-gradient-to-b from-[#050816] to-[#0F172A]">
      
      {/* Cosmic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[250px] opacity-[0.04]"></div>
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-[var(--color-brand-accent-purple)] rounded-full mix-blend-screen filter blur-[250px] opacity-[0.06]"></div>
        
        {/* Constellation SVGs */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <pattern id="stars2" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1" fill="#FFFFFF" />
            <circle cx="80" cy="50" r="2" fill="#D4AF37" />
            <circle cx="40" cy="100" r="1.5" fill="#FFFFFF" />
            <path d="M20,20 L80,50 L40,100 Z" fill="none" stroke="#FFFFFF" strokeWidth="0.2" />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#stars2)" />
        </svg>

        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{ opacity: [0, 0.4, 0], scale: [0.5, 1.2, 0.5] }}
            transition={{ duration: Math.random() * 4 + 5, repeat: Infinity, ease: "easeInOut" }}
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
            <span className="text-xs font-semibold tracking-widest uppercase">Astrology Knowledge Hub</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--color-brand-text-primary)]"
          >
            Explore the Ancient Wisdom of <span className="text-gradient-gold">Vedic Astrology</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-brand-text-secondary)] text-lg"
          >
            Daily insights, expert guidance, astrology education, zodiac wisdom, planetary movements, remedies, and life-changing knowledge—all in one beautifully designed experience.
          </motion.p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-16">
          {/* Filters */}
          <div className="flex overflow-x-auto gap-3 w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            {filters.map((filter) => (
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

          {/* Search Bar */}
          <div className="relative w-full md:w-80 group">
            <div className={`absolute inset-0 bg-gradient-gold rounded-full blur-md opacity-0 transition-opacity duration-300 ${isFocused ? 'opacity-20' : 'group-hover:opacity-10'}`}></div>
            <div className={`relative glass-panel rounded-full flex items-center px-4 py-3 border transition-colors duration-300 ${isFocused ? 'border-[var(--color-brand-accent-gold)] bg-[rgba(229,118,97,0.05)]' : 'border-[var(--color-brand-border)]'}`}>
              <Search size={18} className={`${isFocused ? 'text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-secondary)]'} mr-3 transition-colors`} />
              <input 
                type="text" 
                placeholder="Search astrology articles..." 
                className="bg-transparent border-none outline-none text-[var(--color-brand-text-primary)] text-sm w-full placeholder:text-[var(--color-brand-text-secondary)] font-body"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />
            </div>
          </div>
        </div>

        {/* Featured Article */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="glass-panel rounded-[32px] p-2 border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-colors duration-500 group relative overflow-hidden flex flex-col md:flex-row min-h-[400px]">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(229,118,97,0.1)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

            {/* Image Side */}
            <div className="w-full md:w-1/2 h-[300px] md:h-auto rounded-[28px] overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0a0f25] via-transparent to-transparent z-10"></div>
              <img 
                src={featuredArticle.image} 
                alt={featuredArticle.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute top-6 left-6 z-20 bg-gradient-gold text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                {featuredArticle.category}
              </div>
            </div>

            {/* Content Side */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative z-20">
              <div className="flex items-center gap-4 text-xs font-semibold text-[var(--color-brand-text-secondary)] mb-4">
                <div className="flex items-center gap-1.5"><Calendar size={14} /> {featuredArticle.date}</div>
                <div className="flex items-center gap-1.5"><Clock size={14} /> {featuredArticle.readTime}</div>
              </div>
              
              <h3 className="text-3xl lg:text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4 group-hover:text-gradient-gold transition-colors duration-300">
                {featuredArticle.title}
              </h3>
              
              <p className="text-[var(--color-brand-text-secondary)] text-base mb-8 leading-relaxed">
                {featuredArticle.description}
              </p>

              <button className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[rgba(229,118,97,0.3)] bg-[rgba(229,118,97,0.1)] text-[var(--color-brand-text-primary)] text-sm font-semibold hover:bg-[var(--color-brand-accent-gold)] hover:text-white transition-all duration-300">
                Read Article <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {articles.map((article, index) => (
            <motion.div 
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-panel rounded-[28px] p-2 border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_0_15px_rgba(229,118,97,0.15)] flex flex-col group relative"
            >
              {/* Thumbnail */}
              <div className="w-full h-[220px] rounded-[24px] overflow-hidden relative mb-6">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none"></div>
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md border border-[var(--color-brand-border)] text-[var(--color-brand-text-primary)] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {article.category}
                </div>
              </div>

              {/* Content */}
              <div className="px-4 pb-4 flex-grow flex flex-col">
                <h4 className="text-xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-3 group-hover:text-[var(--color-brand-accent-gold)] transition-colors duration-300 line-clamp-2">
                  {article.title}
                </h4>
                
                <p className="text-sm text-[var(--color-brand-text-secondary)] mb-6 line-clamp-2">
                  {article.description}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[var(--color-brand-border)] pt-4">
                  <div className="flex items-center gap-4 text-xs font-semibold text-[var(--color-brand-text-secondary)]">
                    <div className="flex items-center gap-1.5"><Clock size={14} /> {article.readTime}</div>
                    <div className="flex items-center gap-1.5"><Eye size={14} /> {article.views}</div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-[var(--color-brand-text-secondary)] hover:text-red-500 hover:bg-red-500/10 transition-colors">
                      <Heart size={14} />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-text-primary)] hover:bg-black/10 transition-colors">
                      <Bookmark size={14} />
                    </button>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Newsletter & Bottom CTA Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          
          {/* Newsletter Section */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-[32px] p-10 border border-[var(--color-brand-border)] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-brand-accent-purple)] rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none"></div>
            
            <div className="relative z-10">
              <Mail size={32} className="text-[var(--color-brand-accent-gold)] mb-6" />
              <h3 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">Receive Daily Horoscope & Astrology Insights</h3>
              <p className="text-sm text-[var(--color-brand-text-secondary)] mb-8">Join 50,000+ subscribers getting premium cosmic guidance delivered straight to their inbox.</p>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="w-full glass-panel border border-[var(--color-brand-border)] px-4 py-3.5 rounded-xl text-[var(--color-brand-text-primary)] text-sm outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors bg-[rgba(0,0,0,0.2)]"
                />
                <button className="shrink-0 bg-gradient-gold text-white px-6 py-3.5 rounded-xl font-semibold text-sm hover:shadow-[0_0_20px_rgba(229,118,97,0.3)] transition-shadow">
                  Subscribe
                </button>
              </div>
              <p className="text-[10px] text-[var(--color-brand-text-secondary)] mt-4">We respect your privacy. No spam, just pure cosmic wisdom.</p>
            </div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-[32px] p-10 border border-[var(--color-brand-accent-gold)] relative overflow-hidden shadow-[0_20px_50px_rgba(229,118,97,0.1)] group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(229,118,97,0.1)] to-transparent pointer-events-none"></div>
            
            <div className="relative z-10 h-full flex flex-col justify-center">
              <h3 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-3">Still Looking for Personal Guidance?</h3>
              <p className="text-[var(--color-brand-text-secondary)] text-sm mb-8 leading-relaxed">
                Articles provide general knowledge. Speak directly with our experienced Vedic astrologers for personalized insights, deep Kundli analysis, and practical remedies tailored specifically for your chart.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <button className="bg-gradient-gold text-white px-8 py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_5px_20px_rgba(229,118,97,0.4)] hover:-translate-y-1 transition-all duration-300">
                  <Calendar size={18} /> Book Consultation
                </button>
                <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-8 py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-all duration-300">
                  <MessageCircle size={18} className="text-[#25D366]" /> Chat on WhatsApp
                </button>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
