"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Calendar, MessageCircle, Heart, Briefcase, TrendingUp, DollarSign, Activity, 
  Users, Globe, Compass, Hash, Gem, Star, Video, Phone, MessageSquare, MapPin,
  Clock, ShieldCheck, CheckCircle2, CreditCard, ChevronRight, Download, Mail, Bell, ChevronDown
} from "lucide-react";
import Head from "next/head";

const concerns = [
  { id: "love", title: "Love & Marriage", icon: Heart },
  { id: "career", title: "Career", icon: Briefcase },
  { id: "business", title: "Business", icon: TrendingUp },
  { id: "finance", title: "Finance", icon: DollarSign },
  { id: "health", title: "Health", icon: Activity },
  { id: "education", title: "Education", icon: Compass },
  { id: "family", title: "Family", icon: Users },
  { id: "child", title: "Child", icon: Users },
  { id: "foreign", title: "Foreign Settlement", icon: Globe },
  { id: "vastu", title: "Vastu", icon: Compass },
  { id: "numerology", title: "Numerology", icon: Hash },
  { id: "tarot", title: "Tarot", icon: Star },
  { id: "gemstone", title: "Gemstone", icon: Gem },
  { id: "general", title: "General Guidance", icon: Star }
];

const modes = [
  { id: "video", title: "Video Call", icon: Video, price: "₹2,499", duration: "30 Mins" },
  { id: "phone", title: "Phone Call", icon: Phone, price: "₹1,999", duration: "30 Mins" },
  { id: "chat", title: "Chat Consultation", icon: MessageSquare, price: "₹1,499", duration: "30 Mins" },
  { id: "office", title: "Office Visit", icon: MapPin, price: "₹4,999", duration: "60 Mins" }
];

const astrologers = [
  { id: 1, name: "Acharya Bajrang Shastri", exp: "25+ Years", lang: "Hindi, English, Sanskrit", rating: 4.9, spec: "Vedic, Vastu, Corporate", img: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=200&auto=format&fit=crop" },
  { id: 2, name: "Dr. Aditi Sharma", exp: "15+ Years", lang: "English, Hindi", rating: 4.8, spec: "Tarot, Love, Numerology", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop" },
  { id: 3, name: "Pt. Ramesh Tiwari", exp: "30+ Years", lang: "Hindi, Sanskrit", rating: 5.0, spec: "Kundli Matching, Muhurat", img: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=200&auto=format&fit=crop" }
];

const timeSlots = {
  morning: ["09:00 AM", "10:30 AM", "11:00 AM"],
  afternoon: ["01:00 PM", "02:30 PM", "04:00 PM"],
  evening: ["06:00 PM", "07:30 PM", "08:00 PM"]
};

const faqs = [
  { q: "How do consultations work?", a: "Once you book a slot and complete payment, you will receive a confirmation with a secure link. At the scheduled time, our astrologer will connect with you via your chosen mode." },
  { q: "How long is each session?", a: "Standard online sessions last 30 minutes. In-person office visits last 60 minutes. You can book back-to-back slots if you need more time." },
  { q: "What details are required?", a: "To generate your exact birth chart before the call, we need your precise Date of Birth, Time of Birth, and Place of Birth." },
  { q: "Is my information confidential?", a: "Absolutely. We maintain strict 100% confidentiality regarding your identity, contact details, and the personal issues discussed during the session." }
];

export default function BookConsultationPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    concern: "", mode: "", astrologer: null, date: "", time: "",
    name: "", mobile: "", email: "", dob: "", tob: "", pob: "", message: ""
  });
  const [openFaq, setOpenFaq] = useState(null);

  const updateForm = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 7));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  // SEO Schema
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Book Astrology Consultation | Bajrang Astro",
    "description": "Book a confidential one-on-one consultation with our experienced Vedic astrologers."
  };

  return (
    <>
      <Head>
        <title>Book Consultation | Bajrang Astro - Premium Vedic Astrology</title>
        <meta name="description" content="Book a confidential one-on-one consultation with our experienced Vedic astrologers and receive personalized guidance for every important decision in life." />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Head>

      <div className="flex flex-col min-h-screen bg-[var(--color-brand-bg-primary)]">
        
        {/* HERO SECTION */}
        <section className="relative w-full pt-32 pb-16 overflow-hidden bg-[var(--color-brand-bg-primary)]">
          <div className="absolute inset-0 pointer-events-none">
            {/* Moon Glow */}
            <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.08]"></div>
            
            {/* Constellation SVGs */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
              <pattern id="stars-book" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="1.5" fill="#D4AF37" />
                <circle cx="70" cy="70" r="1.5" fill="#FFFFFF" />
                <path d="M30,30 L70,70" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
              </pattern>
              <rect x="0" y="0" width="100%" height="100%" fill="url(#stars-book)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 mb-6 text-[var(--color-brand-accent-gold)] px-4 py-1.5 rounded-full border border-[rgba(229,118,97,0.2)] bg-[rgba(229,118,97,0.05)] backdrop-blur-sm"
            >
              <Sparkles size={16} />
              <span className="text-xs font-semibold tracking-widest uppercase">Premium Booking</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6 max-w-4xl mx-auto leading-tight"
            >
              Your Answers Begin With <span className="text-gradient-gold">One Conversation</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[var(--color-brand-text-secondary)] text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
            >
              Book a confidential one-on-one consultation with our experienced Vedic astrologers and receive highly personalized guidance.
            </motion.p>
          </div>
        </section>

        {/* MULTI-STEP BOOKING WIZARD */}
        <section className="relative w-full pb-24 bg-[var(--color-brand-bg-primary)] z-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Step Indicator */}
            {step < 7 && (
              <div className="mb-12 flex justify-between items-center relative">
                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-black/5 z-0"></div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-[var(--color-brand-accent-gold)] z-0 transition-all duration-500" style={{ width: `${((step - 1) / 5) * 100}%` }}></div>
                
                {[1, 2, 3, 4, 5, 6].map((s) => (
                  <div key={s} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${step === s ? 'bg-[var(--color-brand-accent-gold)] text-white shadow-[0_0_20px_rgba(229,118,97,0.5)]' : step > s ? 'bg-[var(--color-brand-accent-gold)] text-white' : 'bg-[var(--color-brand-bg-secondary)] border-2 border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)]'}`}>
                    {step > s ? <CheckCircle2 size={20} /> : s}
                  </div>
                ))}
              </div>
            )}

            <AnimatePresence mode="wait">
              
              {/* STEP 1: CONCERN */}
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-panel rounded-[32px] p-8 md:p-12 border border-[var(--color-brand-border)] shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
                  <div className="text-center mb-10">
                    <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">What is your primary concern?</h2>
                    <p className="text-[var(--color-brand-text-secondary)]">Select the main area of life you want to discuss.</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {concerns.map((concern) => (
                      <button 
                        key={concern.id}
                        onClick={() => updateForm("concern", concern.id)}
                        className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center gap-3 ${formData.concern === concern.id ? 'bg-[rgba(229,118,97,0.1)] border-[var(--color-brand-accent-gold)] shadow-[inset_0_0_20px_rgba(229,118,97,0.15)] scale-105' : 'bg-black/5 border-[var(--color-brand-border)] hover:border-[rgba(229,118,97,0.3)] hover:bg-[rgba(229,118,97,0.02)]'}`}
                      >
                        <concern.icon size={28} className={formData.concern === concern.id ? 'text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-secondary)]'} />
                        <span className={`text-sm font-semibold text-center ${formData.concern === concern.id ? 'text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-primary)]'}`}>{concern.title}</span>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-end">
                    <button onClick={nextStep} disabled={!formData.concern} className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(229,118,97,0.4)] transition-shadow">
                      Next Step <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: MODE */}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-panel rounded-[32px] p-8 md:p-12 border border-[var(--color-brand-border)] shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
                  <div className="text-center mb-10">
                    <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">How would you like to connect?</h2>
                    <p className="text-[var(--color-brand-text-secondary)]">Choose your preferred consultation mode.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                    {modes.map((mode) => (
                      <button 
                        key={mode.id}
                        onClick={() => updateForm("mode", mode.id)}
                        className={`p-6 rounded-[24px] border transition-all duration-300 flex items-center justify-between text-left ${formData.mode === mode.id ? 'bg-[rgba(229,118,97,0.1)] border-[var(--color-brand-accent-gold)] shadow-[inset_0_0_20px_rgba(229,118,97,0.15)] scale-[1.02]' : 'bg-black/5 border-[var(--color-brand-border)] hover:border-[rgba(229,118,97,0.3)] hover:bg-[rgba(229,118,97,0.02)]'}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${formData.mode === mode.id ? 'bg-[var(--color-brand-accent-gold)] text-white' : 'bg-black/10 text-[var(--color-brand-text-primary)]'}`}>
                            <mode.icon size={24} />
                          </div>
                          <div>
                            <h4 className={`text-xl font-bold ${formData.mode === mode.id ? 'text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-primary)]'}`}>{mode.title}</h4>
                            <p className="text-sm text-[var(--color-brand-text-secondary)] flex items-center gap-1 mt-1"><Clock size={12}/> {mode.duration}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-bold text-[var(--color-brand-text-primary)]">{mode.price}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between">
                    <button onClick={prevStep} className="px-8 py-4 rounded-full font-bold text-[var(--color-brand-text-primary)] glass-panel border border-[var(--color-brand-border)] hover:bg-black/5 transition-colors">Back</button>
                    <button onClick={nextStep} disabled={!formData.mode} className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(229,118,97,0.4)] transition-shadow">
                      Next Step <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: ASTROLOGER */}
              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-panel rounded-[32px] p-8 md:p-12 border border-[var(--color-brand-border)] shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
                  <div className="text-center mb-10">
                    <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">Select an Expert</h2>
                    <p className="text-[var(--color-brand-text-secondary)]">Choose the astrologer you'd like to consult with.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-6 mb-10">
                    {astrologers.map((astro) => (
                      <div 
                        key={astro.id}
                        onClick={() => updateForm("astrologer", astro)}
                        className={`p-6 rounded-[24px] border cursor-pointer transition-all duration-300 flex flex-col sm:flex-row items-center gap-6 ${formData.astrologer?.id === astro.id ? 'bg-[rgba(229,118,97,0.1)] border-[var(--color-brand-accent-gold)] shadow-[inset_0_0_20px_rgba(229,118,97,0.15)] scale-[1.01]' : 'bg-black/5 border-[var(--color-brand-border)] hover:border-[rgba(229,118,97,0.3)] hover:bg-[rgba(229,118,97,0.02)]'}`}
                      >
                        <div className="w-24 h-24 shrink-0 rounded-[16px] overflow-hidden border border-[rgba(229,118,97,0.3)]">
                          <img src={astro.img} alt={astro.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow text-center sm:text-left">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                            <h4 className={`text-xl font-bold ${formData.astrologer?.id === astro.id ? 'text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-primary)]'}`}>{astro.name}</h4>
                            <div className="flex items-center justify-center gap-1 text-[var(--color-brand-accent-gold)] text-sm font-bold mt-2 sm:mt-0">
                              <Star size={14} className="fill-[var(--color-brand-accent-gold)]" /> {astro.rating}
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-semibold text-[var(--color-brand-text-secondary)] mb-3">
                            <span className="flex items-center gap-1"><Clock size={12}/> {astro.exp}</span>
                            <span className="flex items-center gap-1"><MessageCircle size={12}/> {astro.lang}</span>
                          </div>
                          <p className="text-xs text-[var(--color-brand-text-primary)] bg-black/5 px-3 py-1.5 rounded-full inline-block">Specializes in: {astro.spec}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between">
                    <button onClick={prevStep} className="px-8 py-4 rounded-full font-bold text-[var(--color-brand-text-primary)] glass-panel border border-[var(--color-brand-border)] hover:bg-black/5 transition-colors">Back</button>
                    <button onClick={nextStep} disabled={!formData.astrologer} className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(229,118,97,0.4)] transition-shadow">
                      Next Step <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: DATE & TIME */}
              {step === 4 && (
                <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-panel rounded-[32px] p-8 md:p-12 border border-[var(--color-brand-border)] shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
                  <div className="text-center mb-10">
                    <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">Select Date & Time</h2>
                    <p className="text-[var(--color-brand-text-secondary)]">Choose a convenient slot for your consultation.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                    {/* Dummy Calendar Representation */}
                    <div className="bg-[var(--color-brand-bg-secondary)] border border-[var(--color-brand-border)] rounded-[24px] p-6 text-center flex flex-col items-center justify-center min-h-[300px]">
                      <Calendar size={48} className="text-[var(--color-brand-accent-gold)] mb-4 opacity-50" />
                      <input 
                        type="date" 
                        value={formData.date}
                        onChange={(e) => updateForm("date", e.target.value)}
                        className="w-full max-w-[250px] bg-black/5 border border-[rgba(229,118,97,0.3)] rounded-xl px-4 py-3 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] text-center text-lg shadow-[0_0_15px_rgba(229,118,97,0.1)]"
                      />
                      <p className="text-xs text-[var(--color-brand-text-secondary)] mt-4">Select a date from the calendar</p>
                    </div>

                    {/* Time Slots */}
                    <div className="space-y-6">
                      {Object.entries(timeSlots).map(([period, slots]) => (
                        <div key={period}>
                          <h4 className="text-sm font-bold text-[var(--color-brand-text-primary)] uppercase tracking-wider mb-3">{period}</h4>
                          <div className="flex flex-wrap gap-3">
                            {slots.map(time => (
                              <button 
                                key={time}
                                onClick={() => updateForm("time", time)}
                                className={`px-5 py-2.5 rounded-xl border font-bold text-sm transition-all ${formData.time === time ? 'bg-[var(--color-brand-accent-gold)] text-white border-[var(--color-brand-accent-gold)] shadow-[0_0_15px_rgba(229,118,97,0.3)] scale-105' : 'bg-black/5 border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)] hover:border-[rgba(229,118,97,0.3)] hover:text-[var(--color-brand-text-primary)]'}`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button onClick={prevStep} className="px-8 py-4 rounded-full font-bold text-[var(--color-brand-text-primary)] glass-panel border border-[var(--color-brand-border)] hover:bg-black/5 transition-colors">Back</button>
                    <button onClick={nextStep} disabled={!formData.date || !formData.time} className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(229,118,97,0.4)] transition-shadow">
                      Next Step <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 5: DETAILS */}
              {step === 5 && (
                <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-panel rounded-[32px] p-8 md:p-12 border border-[var(--color-brand-border)] shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
                  <div className="text-center mb-10">
                    <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">Your Details</h2>
                    <p className="text-[var(--color-brand-text-secondary)]">Required to generate your accurate Kundli before the call.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                    <div className="relative group md:col-span-2">
                      <input type="text" id="name" value={formData.name} onChange={(e) => updateForm("name", e.target.value)} className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" placeholder=" " />
                      <label htmlFor="name" className="absolute left-4 top-4 text-[var(--color-brand-text-secondary)] text-xs transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[var(--color-brand-accent-gold)] uppercase tracking-wider">Full Name</label>
                    </div>
                    <div className="relative group">
                      <input type="tel" id="mobile" value={formData.mobile} onChange={(e) => updateForm("mobile", e.target.value)} className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" placeholder=" " />
                      <label htmlFor="mobile" className="absolute left-4 top-4 text-[var(--color-brand-text-secondary)] text-xs transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[var(--color-brand-accent-gold)] uppercase tracking-wider">Mobile Number</label>
                    </div>
                    <div className="relative group">
                      <input type="email" id="email" value={formData.email} onChange={(e) => updateForm("email", e.target.value)} className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" placeholder=" " />
                      <label htmlFor="email" className="absolute left-4 top-4 text-[var(--color-brand-text-secondary)] text-xs transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[var(--color-brand-accent-gold)] uppercase tracking-wider">Email Address</label>
                    </div>
                    <div className="relative group">
                      <input type="date" id="dob" value={formData.dob} onChange={(e) => updateForm("dob", e.target.value)} className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" />
                      <label htmlFor="dob" className="absolute left-4 top-2 text-[var(--color-brand-accent-gold)] text-[10px] uppercase tracking-wider">Date of Birth</label>
                    </div>
                    <div className="relative group">
                      <input type="time" id="tob" value={formData.tob} onChange={(e) => updateForm("tob", e.target.value)} className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" />
                      <label htmlFor="tob" className="absolute left-4 top-2 text-[var(--color-brand-accent-gold)] text-[10px] uppercase tracking-wider">Time of Birth</label>
                    </div>
                    <div className="relative group md:col-span-2">
                      <input type="text" id="pob" value={formData.pob} onChange={(e) => updateForm("pob", e.target.value)} className="peer w-full bg-black/5 border border-[var(--color-brand-border)] rounded-xl px-4 pt-6 pb-2 text-[var(--color-brand-text-primary)] outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors" placeholder=" " />
                      <label htmlFor="pob" className="absolute left-4 top-4 text-[var(--color-brand-text-secondary)] text-xs transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[var(--color-brand-accent-gold)] uppercase tracking-wider">Birth Place</label>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button onClick={prevStep} className="px-8 py-4 rounded-full font-bold text-[var(--color-brand-text-primary)] glass-panel border border-[var(--color-brand-border)] hover:bg-black/5 transition-colors">Back</button>
                    <button onClick={nextStep} disabled={!formData.name || !formData.mobile || !formData.dob} className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(229,118,97,0.4)] transition-shadow">
                      Proceed to Summary <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 6: SUMMARY & PAYMENT */}
              {step === 6 && (
                <motion.div key="step6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                  
                  {/* Summary Details */}
                  <div className="lg:col-span-3 glass-panel rounded-[32px] p-8 md:p-12 border border-[var(--color-brand-border)] shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
                    <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-8">Booking Summary</h2>
                    
                    <div className="space-y-6">
                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-black/5 border border-[var(--color-brand-border)]">
                        <div className="w-12 h-12 rounded-full bg-[rgba(229,118,97,0.1)] flex items-center justify-center text-[var(--color-brand-accent-gold)] shrink-0"><Calendar size={20}/></div>
                        <div>
                          <p className="text-xs text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-1">Appointment With</p>
                          <p className="text-lg font-bold text-[var(--color-brand-text-primary)]">{formData.astrologer?.name}</p>
                          <p className="text-sm text-[var(--color-brand-accent-gold)]">{formData.date} • {formData.time}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-black/5 border border-[var(--color-brand-border)]">
                        <div className="w-12 h-12 rounded-full bg-[rgba(229,118,97,0.1)] flex items-center justify-center text-[var(--color-brand-accent-gold)] shrink-0"><Video size={20}/></div>
                        <div>
                          <p className="text-xs text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-1">Consultation Mode</p>
                          <p className="text-lg font-bold text-[var(--color-brand-text-primary)] uppercase">{formData.mode} Call</p>
                          <p className="text-sm text-[var(--color-brand-text-secondary)]">Duration: 30 Mins</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 flex justify-between">
                      <button onClick={prevStep} className="px-8 py-4 rounded-full font-bold text-[var(--color-brand-text-primary)] glass-panel border border-[var(--color-brand-border)] hover:bg-black/5 transition-colors">Edit Details</button>
                    </div>
                  </div>

                  {/* Payment Card */}
                  <div className="lg:col-span-2 glass-panel rounded-[32px] p-8 border border-[var(--color-brand-accent-gold)] shadow-[0_30px_60px_rgba(229,118,97,0.1)] flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[60px] opacity-20 pointer-events-none"></div>
                    
                    <h3 className="text-xl font-bold text-[var(--color-brand-text-primary)] mb-6">Payment Details</h3>
                    
                    <div className="space-y-4 mb-6 border-b border-[var(--color-brand-border)] pb-6">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-[var(--color-brand-text-secondary)]">Consultation Fee</span>
                        <span className="text-[var(--color-brand-text-primary)] font-bold">₹2,499</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-[var(--color-brand-text-secondary)]">GST (18%)</span>
                        <span className="text-[var(--color-brand-text-primary)] font-bold">₹449</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-lg font-bold text-[var(--color-brand-text-primary)]">Total Amount</span>
                      <span className="text-3xl font-heading font-bold text-[var(--color-brand-accent-gold)]">₹2,948</span>
                    </div>

                    <button onClick={nextStep} className="w-full bg-gradient-gold text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(229,118,97,0.4)] transition-shadow mb-4">
                      Pay Securely <CreditCard size={18} />
                    </button>
                    
                    <div className="flex items-center justify-center gap-2 text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-wider font-semibold">
                      <ShieldCheck size={14} className="text-green-500" /> 100% Secure & Encrypted Payment
                    </div>
                  </div>

                </motion.div>
              )}

              {/* STEP 7: CONFIRMATION */}
              {step === 7 && (
                <motion.div key="step7" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl mx-auto glass-panel rounded-[32px] p-10 md:p-16 border border-[rgba(229,118,97,0.3)] text-center relative overflow-hidden shadow-[0_20px_50px_rgba(229,118,97,0.15)]">
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(229,118,97,0.1)] to-transparent pointer-events-none"></div>
                  
                  <div className="relative z-10">
                    <div className="w-24 h-24 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                      <CheckCircle2 size={40} className="text-green-500" />
                    </div>
                    
                    <h2 className="text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">Booking Confirmed!</h2>
                    <p className="text-[var(--color-brand-text-secondary)] mb-8">Your consultation has been successfully scheduled.</p>
                    
                    <div className="bg-[var(--color-brand-bg-secondary)] border border-[var(--color-brand-border)] rounded-2xl p-6 mb-8 text-left">
                      <p className="text-xs text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-1">Booking ID</p>
                      <p className="text-lg font-bold text-[var(--color-brand-text-primary)] font-mono mb-4">BAJ-84729-AST</p>
                      <div className="w-full h-px bg-black/10 mb-4"></div>
                      <p className="text-[var(--color-brand-text-primary)] font-bold mb-1">{formData.astrologer?.name}</p>
                      <p className="text-sm text-[var(--color-brand-accent-gold)]">{formData.date} at {formData.time}</p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[var(--color-brand-border)] px-8 py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-black/5 transition-all">
                        <Download size={16} /> Add to Calendar
                      </button>
                      <button className="bg-[#25D366] text-[var(--color-brand-text-primary)] px-8 py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all">
                        <Bell size={16} /> Get WhatsApp Alert
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-secondary)] border-t border-[var(--color-brand-border)]">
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

        {/* BOTTOM CTA */}
        <section className="relative w-full py-24 bg-gradient-to-t from-[var(--color-brand-bg-primary)] to-[var(--color-brand-bg-secondary)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h3 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6">Need Immediate Guidance?</h3>
            <p className="text-[var(--color-brand-text-secondary)] max-w-2xl mx-auto mb-10">
              Skip the booking process. Chat with an available expert astrologer instantly via WhatsApp.
            </p>
            <button className="mx-auto glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-all duration-300">
              <MessageCircle size={18} className="text-[#25D366]" /> Chat with Astrologer Now
            </button>
          </div>
        </section>

      </div>
    </>
  );
}
