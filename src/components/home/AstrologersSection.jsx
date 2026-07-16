"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Star, 
  BadgeCheck, 
  MessageCircle, 
  Calendar, 
  X, 
  Globe, 
  Clock, 
  Award, 
  BookOpen, 
  Heart, 
  TrendingUp,
  GraduationCap
} from "lucide-react";

// Mock Data for Astrologers
const astrologers = [
  {
    id: 1,
    name: "Acharya Bajrang Shastri",
    designation: "Senior Vedic Astrologer",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=200&auto=format&fit=crop", // Placeholder image (older sage aesthetic)
    experience: "25+ Years",
    rating: 4.9,
    consultations: "10,000+",
    languages: ["Hindi", "English", "Sanskrit"],
    specializations: ["Vedic Astrology", "Marriage", "Career"],
    badge: "Top Rated",
    isOnline: true,
    fee: "₹1500 / 30 mins",
    timings: "10:00 AM - 04:00 PM",
    bio: "Acharya Bajrang Shastri is a world-renowned Vedic astrologer with over 25 years of experience. Hailing from a traditional lineage of astrologers, he specializes in deep Kundli analysis, career progression, and marital harmony.",
    education: "Ph.D. in Vedic Astrology from Sampurnanand Sanskrit University",
    timeline: [
      { year: "1998", text: "Began professional practice" },
      { year: "2010", text: "Awarded 'Jyotish Samrat'" },
      { year: "Present", text: "Chief Astrologer at Bajrang Astro" }
    ],
    reviews: [
      { author: "Kavita M.", rating: 5, text: "His marriage prediction was exactly on point." },
      { author: "Rahul T.", rating: 5, text: "Gave me great clarity for my business expansion." }
    ]
  },
  {
    id: 2,
    name: "Dr. Meera Nambiar",
    designation: "Numerology & Vastu Expert",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop", 
    experience: "15+ Years",
    rating: 4.8,
    consultations: "8,500+",
    languages: ["English", "Tamil", "Hindi"],
    specializations: ["Numerology", "Vastu Shastra", "Health"],
    badge: "Senior Expert",
    isOnline: false,
    fee: "₹1200 / 30 mins",
    timings: "02:00 PM - 08:00 PM",
    bio: "Dr. Meera elegantly bridges the gap between ancient numerology and modern lifestyle issues. Her Vastu corrections have helped hundreds of businesses avoid bankruptcy and flourish.",
    education: "Master's in Occult Sciences & Numerology",
    timeline: [
      { year: "2008", text: "Certified Vastu Consultant" },
      { year: "2015", text: "Authored 'Numbers of Destiny'" },
      { year: "Present", text: "Senior Expert at Bajrang Astro" }
    ],
    reviews: [
      { author: "Amit S.", rating: 5, text: "Vastu changes she suggested completely transformed my home's energy." }
    ]
  },
  {
    id: 3,
    name: "Guru Prakash Joshi",
    designation: "Nadi Astrology Specialist",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop", 
    experience: "20+ Years",
    rating: 4.9,
    consultations: "12,000+",
    languages: ["Hindi", "Gujarati", "English"],
    specializations: ["Nadi Astrology", "Finance", "Legal Matters"],
    badge: "Most Consulted",
    isOnline: true,
    fee: "₹2000 / 30 mins",
    timings: "09:00 AM - 01:00 PM",
    bio: "Renowned for his pinpoint accuracy using the ancient Nadi astrology system, Guru Prakash has guided top industrialists and politicians through critical legal and financial hurdles.",
    education: "Traditional Nadi Gurukul Training, Tamil Nadu",
    timeline: [
      { year: "2003", text: "Completed Nadi Reading Training" },
      { year: "2018", text: "Best Astrologer Award in Gujarat" }
    ],
    reviews: [
      { author: "Sanjay P.", rating: 5, text: "His legal predictions were 100% accurate." }
    ]
  }
];

export default function AstrologersSection() {
  const [selectedAstro, setSelectedAstro] = useState(null);

  // Prevent scrolling when modal is open
  React.useEffect(() => {
    if (selectedAstro) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selectedAstro]);

  return (
    <section className="relative w-full py-24 overflow-hidden bg-gradient-to-b from-[#0F172A] to-[#050816]">
      
      {/* Cosmic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.06]"></div>
        <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-[var(--color-brand-accent-purple)] rounded-full mix-blend-screen filter blur-[250px] opacity-[0.06]"></div>
        
        {/* Abstract Constellation SVGs */}
        <svg className="absolute top-1/3 left-[10%] opacity-[0.04] w-64 h-64" viewBox="0 0 200 200">
          <path fill="none" stroke="#D4AF37" strokeWidth="0.5" d="M20,100 L80,40 L150,90 L180,30" />
          <circle cx="20" cy="100" r="2" fill="#D4AF37" />
          <circle cx="80" cy="40" r="2" fill="#D4AF37" />
          <circle cx="150" cy="90" r="2" fill="#D4AF37" />
          <circle cx="180" cy="30" r="2" fill="#D4AF37" />
        </svg>

        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`astro-particle-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{ opacity: [0, 0.5, 0], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: Math.random() * 4 + 4, repeat: Infinity, ease: "easeInOut" }}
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
            <span className="text-xs font-semibold tracking-widest uppercase">Meet Our Expert Astrologers</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--color-brand-text-primary)]"
          >
            Guiding Thousands Through <span className="text-gradient-gold">Ancient Vedic Wisdom</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-brand-text-secondary)] text-lg"
          >
            Our experienced astrologers combine traditional Vedic knowledge with practical guidance to help you make confident life decisions.
          </motion.p>
        </div>

        {/* Astrologers Grid (Desktop/Tablet) / Carousel (Mobile) */}
        <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-8 md:pb-0 snap-x snap-mandatory hide-scrollbar">
          {astrologers.map((astro, index) => (
            <motion.div
              key={astro.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="min-w-[320px] md:min-w-0 snap-center h-full glass-panel rounded-[28px] p-8 border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(229,118,97,0.15)] flex flex-col relative group"
            >
              {/* Special Badge */}
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-gradient-gold text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-[0_5px_15px_rgba(229,118,97,0.4)] z-10 flex items-center gap-1">
                <Sparkles size={10} /> {astro.badge}
              </div>

              {/* Portrait & Core Info */}
              <div className="flex flex-col items-center text-center mb-6">
                <div className="relative mb-4">
                  <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-br from-[var(--color-brand-accent-gold)] to-[var(--color-brand-accent-purple)] relative z-10 group-hover:shadow-[0_0_30px_rgba(229,118,97,0.6)] transition-shadow duration-500">
                    <img src={astro.image} alt={astro.name} className="w-full h-full object-cover rounded-full border-2 border-black" />
                  </div>
                  {/* Verified Badge */}
                  <div className="absolute bottom-0 right-0 z-20 bg-blue-500 text-[var(--color-brand-text-primary)] rounded-full p-0.5 border-2 border-black">
                    <BadgeCheck size={16} />
                  </div>
                  {/* Online Status */}
                  <div className="absolute top-2 left-0 z-20 flex items-center gap-1 bg-black/80 backdrop-blur-sm border border-[var(--color-brand-border)] px-2 py-0.5 rounded-full">
                    <div className={`w-2 h-2 rounded-full ${astro.isOnline ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                    <span className="text-[9px] font-medium text-[var(--color-brand-text-primary)]">{astro.isOnline ? 'Online' : 'Offline'}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-1">{astro.name}</h3>
                <p className="text-xs text-[var(--color-brand-accent-gold)] uppercase tracking-widest">{astro.designation}</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-3 rounded-2xl bg-[var(--color-brand-bg-secondary)] border border-[rgba(255,255,255,0.03)]">
                  <p className="text-sm font-bold text-[var(--color-brand-text-primary)]">{astro.experience}</p>
                  <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase">Experience</p>
                </div>
                <div className="text-center p-3 rounded-2xl bg-[var(--color-brand-bg-secondary)] border border-[rgba(255,255,255,0.03)]">
                  <div className="flex justify-center items-center gap-1 text-[var(--color-brand-accent-gold)]">
                    <span className="text-sm font-bold text-[var(--color-brand-text-primary)]">{astro.rating}</span>
                    <Star size={12} fill="currentColor" />
                  </div>
                  <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase">{astro.consultations}</p>
                </div>
              </div>

              {/* Specializations (Pills) */}
              <div className="mb-6 flex-grow">
                <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-2 text-center">Specializations</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {astro.specializations.map((spec, i) => (
                    <span key={i} className="text-xs px-3 py-1 rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[var(--color-brand-text-primary)] group-hover:border-[rgba(229,118,97,0.3)] transition-colors">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-3 mt-auto">
                <button 
                  onClick={() => setSelectedAstro(astro)}
                  className="w-full py-3 rounded-full text-sm font-semibold text-[var(--color-brand-text-primary)] border border-[var(--color-brand-border)] hover:bg-black/5 transition-colors"
                >
                  View Full Profile
                </button>
                <button className="w-full py-3 rounded-full text-sm font-semibold text-white bg-gradient-gold hover:shadow-[0_0_20px_rgba(229,118,97,0.4)] transition-shadow">
                  Book Consultation
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 max-w-4xl mx-auto glass-panel rounded-[28px] p-8 md:p-12 border border-[var(--color-brand-border)] text-center relative overflow-hidden group hover:border-[var(--color-brand-accent-gold)] transition-colors duration-500"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(229,118,97,0.1),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Need Personal Guidance?</h3>
            <p className="text-[var(--color-brand-text-secondary)] max-w-2xl mx-auto mb-8 text-base">
              Choose the astrologer who best matches your needs and schedule a confidential consultation today. Let the stars guide you to a better tomorrow.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-gold text-white px-8 py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(229,118,97,0.3)] transition-all duration-300">
                <Calendar size={18} /> Book Appointment
              </button>
              <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/30 px-8 py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:-translate-y-1 hover:bg-[#25D366]/10 hover:border-[#25D366] hover:shadow-[0_5px_20px_rgba(37,211,102,0.2)] transition-all duration-300">
                <MessageCircle size={18} className="text-[#25D366]" /> Chat on WhatsApp
              </button>
            </div>
          </div>
        </motion.div>

      </div>

      {/* FULL PROFILE MODAL */}
      <AnimatePresence>
        {selectedAstro && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 pt-20 pb-4 md:p-8">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAstro(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-4xl bg-[#0a0f25] border border-[var(--color-brand-accent-gold)] rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.8)] overflow-hidden max-h-full flex flex-col"
            >
              {/* Header Gradient */}
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[rgba(229,118,97,0.15)] to-transparent pointer-events-none"></div>
              
              {/* Close Button */}
              <button 
                onClick={() => setSelectedAstro(null)}
                className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-black/5 hover:bg-black/10 border border-[var(--color-brand-border)] flex items-center justify-center text-[var(--color-brand-text-primary)] transition-colors"
              >
                <X size={20} />
              </button>

              {/* Scrollable Content */}
              <div className="overflow-y-auto flex-grow p-6 md:p-10 relative z-10 hide-scrollbar">
                
                {/* Profile Header */}
                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mb-10">
                  <div className="relative shrink-0">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-gold">
                      <img src={selectedAstro.image} alt={selectedAstro.name} className="w-full h-full object-cover rounded-full border-4 border-[#0a0f25]" />
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-blue-500 text-[var(--color-brand-text-primary)] rounded-full p-1 border-2 border-[#0a0f25] flex items-center gap-1 px-3">
                      <BadgeCheck size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
                    </div>
                  </div>
                  
                  <div className="text-center md:text-left flex-grow">
                    <div className="inline-flex items-center gap-2 mb-2 bg-[rgba(229,118,97,0.1)] border border-[rgba(229,118,97,0.3)] px-3 py-1 rounded-full">
                      <Sparkles size={12} className="text-[var(--color-brand-accent-gold)]" />
                      <span className="text-[10px] font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-widest">{selectedAstro.badge}</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-1">{selectedAstro.name}</h2>
                    <p className="text-lg text-[var(--color-brand-text-secondary)] mb-4">{selectedAstro.designation}</p>
                    
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm font-medium text-[var(--color-brand-text-primary)] mb-6">
                      <div className="flex items-center gap-1.5"><Clock size={16} className="text-[var(--color-brand-accent-gold)]" /> {selectedAstro.experience} Exp.</div>
                      <div className="flex items-center gap-1.5"><Star size={16} className="text-[var(--color-brand-accent-gold)]" /> {selectedAstro.rating} ({selectedAstro.consultations})</div>
                      <div className="flex items-center gap-1.5"><Globe size={16} className="text-[var(--color-brand-accent-gold)]" /> {selectedAstro.languages.join(", ")}</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Left Column (Bio & Education) */}
                  <div className="md:col-span-2 space-y-8">
                    <div>
                      <h4 className="text-lg font-heading font-bold text-[var(--color-brand-text-primary)] mb-3 flex items-center gap-2">
                        <BookOpen size={18} className="text-[var(--color-brand-accent-gold)]" /> About Astrologer
                      </h4>
                      <p className="text-sm text-[var(--color-brand-text-secondary)] leading-relaxed bg-black/5 p-5 rounded-2xl border border-[var(--color-brand-border)]">
                        {selectedAstro.bio}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-heading font-bold text-[var(--color-brand-text-primary)] mb-3 flex items-center gap-2">
                        <GraduationCap size={18} className="text-[var(--color-brand-accent-gold)]" /> Education & Timeline
                      </h4>
                      <div className="bg-black/5 p-5 rounded-2xl border border-[var(--color-brand-border)]">
                        <p className="text-sm text-[var(--color-brand-text-primary)] mb-5 pb-5 border-b border-[var(--color-brand-border)]">{selectedAstro.education}</p>
                        <div className="space-y-4">
                          {selectedAstro.timeline.map((item, idx) => (
                            <div key={idx} className="flex gap-4">
                              <div className="w-16 shrink-0 text-xs font-bold text-[var(--color-brand-accent-gold)]">{item.year}</div>
                              <div className="text-sm text-[var(--color-brand-text-secondary)]">{item.text}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Mini Reviews */}
                    <div>
                      <h4 className="text-lg font-heading font-bold text-[var(--color-brand-text-primary)] mb-3 flex items-center gap-2">
                        <Heart size={18} className="text-[var(--color-brand-accent-gold)]" /> Client Feedback
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedAstro.reviews.map((rev, idx) => (
                          <div key={idx} className="bg-black/5 p-4 rounded-xl border border-[var(--color-brand-border)]">
                            <div className="flex text-[var(--color-brand-accent-gold)] mb-2">
                              {[...Array(rev.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                            </div>
                            <p className="text-xs text-[var(--color-brand-text-secondary)] mb-2 italic">"{rev.text}"</p>
                            <p className="text-[10px] font-bold text-[var(--color-brand-text-primary)] uppercase tracking-wider">- {rev.author}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column (Info Box) */}
                  <div className="space-y-6">
                    <div className="glass-panel p-6 rounded-2xl border border-[rgba(229,118,97,0.3)] bg-gradient-to-b from-[rgba(229,118,97,0.05)] to-transparent">
                      <h4 className="text-xs font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-4">Consultation Details</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase mb-1">Fee per session</p>
                          <p className="text-lg font-bold text-[var(--color-brand-text-primary)]">{selectedAstro.fee}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase mb-1">Available Timings</p>
                          <p className="text-sm font-medium text-[var(--color-brand-text-primary)]">{selectedAstro.timings}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase mb-2">Core Expertise</p>
                          <div className="flex flex-wrap gap-2">
                            {selectedAstro.specializations.map((spec, idx) => (
                              <span key={idx} className="text-[10px] px-2 py-1 rounded bg-black/5 text-[var(--color-brand-text-secondary)] border border-[var(--color-brand-border)]">
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 space-y-3">
                        <button className="w-full py-3 rounded-full text-sm font-semibold text-white bg-gradient-gold hover:shadow-[0_0_20px_rgba(229,118,97,0.4)] transition-shadow flex items-center justify-center gap-2">
                          <Calendar size={16} /> Book Now
                        </button>
                        <button className="w-full py-3 rounded-full text-sm font-semibold text-[var(--color-brand-text-primary)] border border-[#25D366]/40 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-colors flex items-center justify-center gap-2">
                          <MessageCircle size={16} className="text-[#25D366]" /> Ask on WhatsApp
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
