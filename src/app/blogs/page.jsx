"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Search, Mic, BookOpen, Clock, Heart, 
  Bookmark, ArrowRight, Play, Calendar, MessageCircle, Star, Compass, Flame, Hash, Mail
} from "lucide-react";
import Head from "next/head";

const categories = [
  "Daily Horoscope", "Weekly Horoscope", "Monthly Horoscope", "Yearly Horoscope",
  "Love Astrology", "Career Astrology", "Marriage Astrology", "Business Astrology",
  "Health Astrology", "Numerology", "Tarot", "Palmistry", "Vastu", "Gemstones",
  "Festivals", "Planetary Transits", "Nakshatra Guide", "Panchang", "Muhurat", "Spiritual Remedies"
];

const trendingArticles = [
  { id: 1, title: "The Impact of Saturn Retrograde on Your Career in 2026", category: "Planetary Transits", time: "5 min read", img: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=800&auto=format&fit=crop" },
  { id: 2, title: "How to Calculate Your Life Path Number", category: "Numerology", time: "4 min read", img: "https://images.unsplash.com/photo-1515234509748-0d32152fb1c4?q=80&w=800&auto=format&fit=crop" },
  { id: 3, title: "Top 5 Vastu Tips for Wealth & Prosperity at Home", category: "Vastu", time: "6 min read", img: "https://images.unsplash.com/photo-1507676184212-d0c30a520443?q=80&w=800&auto=format&fit=crop" },
  { id: 4, title: "Understanding the Mystical Power of Yellow Sapphire", category: "Gemstones", time: "3 min read", img: "https://images.unsplash.com/photo-1599643477885-c1e08db91c0e?q=80&w=800&auto=format&fit=crop" },
];

const popularArticles = [
  { id: 5, title: "Mars in 7th House: Manglik Dosha Myths and Reality", category: "Marriage Astrology", time: "8 min read", date: "Jul 12, 2026", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop" },
  { id: 6, title: "Decoding the 10th House: The Ultimate Career Guide", category: "Career Astrology", time: "7 min read", date: "Jul 10, 2026", img: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800&auto=format&fit=crop" },
  { id: 7, title: "How to Fast on Ekadashi: A Scientific & Spiritual Approach", category: "Spiritual Remedies", time: "5 min read", date: "Jul 08, 2026", img: "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?q=80&w=800&auto=format&fit=crop" },
  { id: 8, title: "Tarot vs Astrology: Which Provides Better Answers?", category: "Tarot", time: "6 min read", date: "Jul 05, 2026", img: "https://images.unsplash.com/photo-1632734151740-410a0e98031d?q=80&w=800&auto=format&fit=crop" },
  { id: 9, title: "The 27 Nakshatras: Your True Cosmic Personality", category: "Nakshatra Guide", time: "10 min read", date: "Jul 01, 2026", img: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=800&auto=format&fit=crop" },
  { id: 10, title: "Choosing the Right Business Name using Numerology", category: "Business Astrology", time: "4 min read", date: "Jun 28, 2026", img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop" },
];

export default function KnowledgeHubPage() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [liked, setLiked] = useState({});
  const [bookmarked, setBookmarked] = useState({});

  const toggleLike = (id) => setLiked(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleBookmark = (id) => setBookmarked(prev => ({ ...prev, [id]: !prev[id] }));

  // SEO Schema
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Astrology Knowledge Hub | Bajrang Astro",
    "description": "Daily insights, planetary movements, remedies, zodiac guidance, numerology, Vastu, and spiritual knowledge.",
    "publisher": {
      "@type": "Organization",
      "name": "Bajrang Astro"
    }
  };

  return (
    <>
      <Head>
        <title>Astrology Knowledge Hub | Bajrang Astro</title>
        <meta name="description" content="Learn, explore and master the wisdom of Vedic astrology. Premium digital magazine for horoscopes, remedies, and cosmic guidance." />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Head>

      <div className="flex flex-col min-h-screen bg-[var(--color-brand-bg-primary)]">
        
        {/* HERO SECTION */}
        <section className="relative w-full pt-32 pb-24 overflow-hidden bg-[var(--color-brand-bg-primary)]">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[250px] opacity-[0.06]"></div>
            
            {/* Constellation SVGs */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
              <pattern id="stars-knowledge" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1.5" fill="#D4AF37" />
                <circle cx="80" cy="50" r="1.5" fill="#FFFFFF" />
                <path d="M20,20 L80,50" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
              </pattern>
              <rect x="0" y="0" width="100%" height="100%" fill="url(#stars-knowledge)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 mb-6 text-[var(--color-brand-accent-gold)] px-4 py-1.5 rounded-full border border-[rgba(229,118,97,0.2)] bg-[rgba(229,118,97,0.05)] backdrop-blur-sm"
            >
              <BookOpen size={16} />
              <span className="text-xs font-semibold tracking-widest uppercase">Premium Digital Magazine</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6 max-w-4xl mx-auto leading-tight"
            >
              Learn, Explore & Master the <span className="text-gradient-gold">Wisdom of Vedic Astrology</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[var(--color-brand-text-secondary)] text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
            >
              Daily insights, planetary movements, remedies, zodiac guidance, numerology, Vastu, and spiritual knowledge—all curated by expert astrologers.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(229,118,97,0.4)] hover:-translate-y-1 transition-all duration-300">
                <BookOpen size={18} /> Explore Articles
              </button>
              <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[var(--color-brand-border)] px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:border-[var(--color-brand-accent-gold)] transition-all duration-300">
                <Star size={18} className="text-[var(--color-brand-accent-gold)]" /> Today's Horoscope
              </button>
            </motion.div>
          </div>
        </section>

        {/* SEARCH BAR */}
        <section className="relative w-full py-8 bg-[var(--color-brand-bg-secondary)] border-y border-[var(--color-brand-border)] sticky top-[80px] z-40 backdrop-blur-md bg-opacity-90">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative group w-full">
              <div className={`absolute inset-0 bg-gradient-gold rounded-2xl blur-md opacity-0 transition-opacity duration-300 ${searchFocused ? 'opacity-20' : 'group-hover:opacity-10'}`}></div>
              <div className={`relative glass-panel rounded-2xl flex items-center px-6 py-4 border transition-colors duration-300 ${searchFocused ? 'border-[var(--color-brand-accent-gold)] bg-[rgba(229,118,97,0.05)]' : 'border-[var(--color-brand-border)]'}`}>
                <Search size={24} className={`${searchFocused ? 'text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-secondary)]'} mr-4 transition-colors`} />
                <input 
                  type="text" 
                  placeholder="Search astrology articles, remedies, or planetary transits..." 
                  className="bg-transparent border-none outline-none text-[var(--color-brand-text-primary)] text-lg w-full placeholder:text-[var(--color-brand-text-secondary)]"
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
                <button className="ml-4 p-2 rounded-full hover:bg-black/10 text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-text-primary)] transition-colors">
                  <Mic size={20} />
                </button>
              </div>
            </div>
            
            <AnimatePresence>
              {searchFocused && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 mt-2 glass-panel rounded-2xl border border-[var(--color-brand-border)] p-6 z-50 bg-[var(--color-brand-bg-primary)]"
                >
                  <p className="text-xs font-bold text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-4">Popular Searches</p>
                  <div className="flex flex-wrap gap-2">
                    {["Saturn Transit 2026", "Manglik Dosha Remedies", "Career Horoscope", "Jupiter in 10th House"].map(term => (
                      <span key={term} className="px-4 py-2 rounded-full border border-[var(--color-brand-border)] text-sm text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-text-primary)] hover:border-[var(--color-brand-accent-gold)] cursor-pointer transition-colors">
                        <Search size={12} className="inline mr-2" /> {term}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* CATEGORY PILLS */}
        <section className="relative w-full pt-16 pb-8 bg-[var(--color-brand-bg-primary)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6">Explore Topics</h3>
            <div className="flex flex-wrap gap-3">
              {categories.map((category, i) => (
                <button key={i} className="glass-panel px-5 py-2.5 rounded-full border border-[var(--color-brand-border)] text-sm text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-accent-gold)] hover:border-[rgba(229,118,97,0.3)] hover:bg-[rgba(229,118,97,0.05)] transition-all duration-300">
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED & EDITOR'S PICK */}
        <section className="relative w-full py-16 bg-[var(--color-brand-bg-primary)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Main Featured Article (Takes up 2 columns on large screens) */}
              <div className="lg:col-span-2 group cursor-pointer relative rounded-[32px] overflow-hidden border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-colors duration-500 min-h-[500px] flex items-end">
                <div className="absolute inset-0">
                  <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop" alt="Featured Astrology Article" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                </div>
                
                <div className="relative z-10 p-8 md:p-12 w-full">
                  <div className="flex items-center gap-4 mb-4 text-xs font-bold uppercase tracking-wider text-[var(--color-brand-accent-gold)]">
                    <span className="bg-[rgba(229,118,97,0.2)] backdrop-blur-md px-3 py-1.5 rounded-full">Spiritual Growth</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> 12 Min Read</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-5xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4 leading-tight group-hover:text-gradient-gold transition-colors">
                    The Ultimate Guide to Understanding Your Vedic Birth Chart
                  </h2>
                  
                  <p className="text-[var(--color-brand-text-secondary)] text-lg mb-8 max-w-2xl line-clamp-2">
                    A comprehensive deep dive into the 12 houses, 9 planets, and how they interact to form the precise cosmic blueprint of your entire life journey.
                  </p>
                  
                  <div className="flex items-center justify-between border-t border-[var(--color-brand-border)] pt-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[rgba(229,118,97,0.2)] border border-[var(--color-brand-accent-gold)] overflow-hidden">
                         <img src="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=100&auto=format&fit=crop" alt="Author" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[var(--color-brand-text-primary)]">Acharya Bajrang</p>
                        <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-wider">Jul 14, 2026</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button className="w-10 h-10 rounded-full bg-black/10 backdrop-blur-md flex items-center justify-center text-[var(--color-brand-text-primary)] hover:bg-[var(--color-brand-accent-gold)] hover:text-white transition-colors">
                        <Bookmark size={18} />
                      </button>
                      <button className="px-6 py-2 rounded-full bg-white text-white font-bold text-sm flex items-center gap-2 hover:bg-[var(--color-brand-accent-gold)] transition-colors">
                        Read Full <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Editor's Pick (Side Column) */}
              <div className="glass-panel rounded-[32px] p-8 border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-all duration-300 group flex flex-col justify-between min-h-[500px]">
                <div>
                  <div className="inline-flex items-center gap-2 mb-6 text-[var(--color-brand-accent-gold)] px-4 py-1.5 rounded-full border border-[rgba(229,118,97,0.2)] bg-[rgba(229,118,97,0.05)]">
                    <Star size={14} className="fill-[var(--color-brand-accent-gold)]" />
                    <span className="text-[10px] font-bold tracking-widest uppercase">Editor's Pick</span>
                  </div>
                  
                  <div className="w-full h-48 rounded-[20px] overflow-hidden mb-6 relative">
                    <img src="https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=600&auto=format&fit=crop" alt="Editor Pick" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>

                  <h3 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-3 group-hover:text-[var(--color-brand-accent-gold)] transition-colors">
                    The Science Behind Eclipses and Human Psychology
                  </h3>
                  <p className="text-sm text-[var(--color-brand-text-secondary)] line-clamp-3">
                    Explore how solar and lunar eclipses profoundly impact human emotions, decision-making, and global events according to ancient Vedic scriptures.
                  </p>
                </div>
                
                <button className="mt-8 w-full py-4 border border-[var(--color-brand-border)] rounded-xl text-[var(--color-brand-text-primary)] font-bold text-sm hover:bg-[var(--color-brand-accent-gold)] hover:border-[var(--color-brand-accent-gold)] hover:text-white transition-colors">
                  Read Article
                </button>
              </div>

            </div>
          </div>
        </section>

        {/* TRENDING NOW (Horizontal Scroll) */}
        <section className="relative w-full py-16 bg-[var(--color-brand-bg-secondary)] border-y border-[var(--color-brand-border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">Trending Now</h2>
              <p className="text-[var(--color-brand-text-secondary)]">Most read articles this week.</p>
            </div>
            <button className="text-sm font-bold text-[var(--color-brand-accent-gold)] flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowRight size={16} />
            </button>
          </div>

          <div className="w-full overflow-x-auto hide-scrollbar pb-8 px-4 sm:px-6 lg:px-8">
            <div className="flex gap-6 w-max mx-auto md:mx-0">
              {trendingArticles.map((article) => (
                <div key={article.id} className="w-[300px] md:w-[350px] glass-panel rounded-[24px] border border-[var(--color-brand-border)] overflow-hidden group hover:border-[rgba(229,118,97,0.3)] transition-colors cursor-pointer shrink-0">
                  <div className="h-48 overflow-hidden relative">
                    <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-[var(--color-brand-border)]">
                      <span className="text-[10px] font-bold text-[var(--color-brand-text-primary)] uppercase tracking-wider">{article.category}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-3 line-clamp-2 group-hover:text-[var(--color-brand-accent-gold)] transition-colors">{article.title}</h4>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-[var(--color-brand-text-secondary)] flex items-center gap-1"><Clock size={12}/> {article.time}</span>
                      <button onClick={(e) => { e.stopPropagation(); toggleBookmark(article.id); }} className="text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-text-primary)] transition-colors">
                        <Bookmark size={16} className={bookmarked[article.id] ? "fill-[var(--color-brand-accent-gold)] text-[var(--color-brand-accent-gold)]" : ""} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FREE ASTROLOGY TOOLS (Mini Cards) */}
        <section className="relative w-full py-16 bg-[var(--color-brand-bg-primary)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-8">Access Free Tools</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { icon: Compass, title: "Kundli Generator" },
                { icon: Star, title: "Daily Horoscope" },
                { icon: Hash, title: "Numerology Calc" },
                { icon: Heart, title: "Love Compatibility" },
                { icon: Flame, title: "Gemstone Finder" }
              ].map((tool, i) => (
                <button key={i} className="glass-panel px-6 py-4 rounded-[20px] border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-all duration-300 flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-full bg-[rgba(229,118,97,0.1)] flex items-center justify-center text-[var(--color-brand-accent-gold)] group-hover:scale-110 transition-transform">
                    <tool.icon size={18} />
                  </div>
                  <span className="text-sm font-bold text-[var(--color-brand-text-primary)]">{tool.title}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* POPULAR ARTICLES GRID */}
        <section className="relative w-full py-16 bg-[var(--color-brand-bg-primary)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-10">Popular Articles</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {popularArticles.map((article) => (
                <div key={article.id} className="glass-panel rounded-[24px] border border-[var(--color-brand-border)] overflow-hidden group hover:border-[rgba(229,118,97,0.3)] transition-colors cursor-pointer flex flex-col">
                  <div className="h-56 overflow-hidden relative">
                    <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-[var(--color-brand-border)]">
                      <span className="text-[10px] font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider">{article.category}</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h4 className="text-xl font-bold text-[var(--color-brand-text-primary)] mb-4 line-clamp-2 group-hover:text-[var(--color-brand-accent-gold)] transition-colors leading-snug">{article.title}</h4>
                    <div className="mt-auto flex justify-between items-center border-t border-[var(--color-brand-border)] pt-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-semibold text-[var(--color-brand-text-secondary)] uppercase tracking-wider">{article.date}</span>
                        <span className="text-xs font-semibold text-[var(--color-brand-text-primary)] flex items-center gap-1 mt-1"><Clock size={12}/> {article.time}</span>
                      </div>
                      <div className="flex gap-3">
                        <button onClick={(e) => { e.stopPropagation(); toggleLike(article.id); }} className="text-[var(--color-brand-text-secondary)] hover:text-red-500 transition-colors">
                          <Heart size={18} className={liked[article.id] ? "fill-red-500 text-red-500" : ""} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); toggleBookmark(article.id); }} className="text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-accent-gold)] transition-colors">
                          <Bookmark size={18} className={bookmarked[article.id] ? "fill-[var(--color-brand-accent-gold)] text-[var(--color-brand-accent-gold)]" : ""} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <button className="glass-panel px-10 py-4 rounded-full border border-[var(--color-brand-border)] text-[var(--color-brand-text-primary)] font-bold hover:border-[var(--color-brand-accent-gold)] transition-colors">
                Load More Articles
              </button>
            </div>
          </div>
        </section>

        {/* RELATED VIDEOS */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-secondary)] border-t border-[var(--color-brand-border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">Expert Video Masterclasses</h2>
            <p className="text-[var(--color-brand-text-secondary)] mb-10">Watch profound insights directly from our lead astrologers.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((v) => (
                <div key={v} className="glass-panel rounded-[24px] border border-[var(--color-brand-border)] overflow-hidden group cursor-pointer relative">
                  <div className="aspect-video relative overflow-hidden">
                    <img src={`https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop&sig=${v}`} alt="Video Thumbnail" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-75" />
                    
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-md border border-[var(--color-brand-accent-gold)] flex items-center justify-center group-hover:bg-[var(--color-brand-accent-gold)] transition-colors duration-300">
                        <Play size={24} className="text-[var(--color-brand-accent-gold)] group-hover:text-white ml-1 transition-colors" />
                      </div>
                    </div>
                    
                    <div className="absolute bottom-4 right-4 bg-black/80 px-2 py-1 rounded text-xs font-bold text-[var(--color-brand-text-primary)] font-mono">12:45</div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] group-hover:text-[var(--color-brand-accent-gold)] transition-colors">How to Read Navamsa (D9) Chart Perfectly</h4>
                    <p className="text-sm text-[var(--color-brand-text-secondary)] mt-2">Acharya Bajrang Shastri</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-primary)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-panel rounded-[32px] p-10 md:p-16 border border-[rgba(229,118,97,0.3)] relative overflow-hidden text-center shadow-[0_20px_50px_rgba(229,118,97,0.1)]">
              <div className="absolute inset-0 bg-gradient-to-r from-[rgba(229,118,97,0.05)] via-[rgba(229,118,97,0.1)] to-[rgba(229,118,97,0.05)]"></div>
              <div className="relative z-10">
                <Mail size={40} className="mx-auto text-[var(--color-brand-accent-gold)] mb-6" />
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Daily Cosmic Wisdom in Your Inbox</h2>
                <p className="text-[var(--color-brand-text-secondary)] mb-8 max-w-lg mx-auto">
                  Subscribe to our premium newsletter to receive personalized daily horoscopes, planetary transit alerts, and exclusive astrological remedies.
                </p>
                <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                  <input type="email" placeholder="Enter your email address..." className="w-full bg-[var(--color-brand-bg-secondary)] border border-[var(--color-brand-border)] rounded-xl px-6 py-4 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" required />
                  <button type="submit" className="shrink-0 bg-[var(--color-brand-accent-gold)] text-white font-bold px-8 py-4 rounded-xl hover:shadow-[0_0_20px_rgba(229,118,97,0.4)] transition-shadow">
                    Subscribe Now
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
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
                  Stop guessing what the stars mean. Book a private consultation with our experts to decode your birth chart accurately.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_10px_30px_rgba(229,118,97,0.4)] transition-all duration-300">
                    <Calendar size={18} /> Book Consultation
                  </button>
                  <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-all duration-300">
                    <MessageCircle size={18} className="text-[#25D366]" /> Chat on WhatsApp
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
