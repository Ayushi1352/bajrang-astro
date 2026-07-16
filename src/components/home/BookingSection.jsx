"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Heart, 
  Briefcase, 
  DollarSign, 
  Home, 
  Users, 
  Globe, 
  Eye, 
  TrendingUp, 
  Activity,
  Star,
  Calendar as CalendarIcon,
  Clock,
  Video,
  Phone,
  MessageCircle,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  ChevronRight,
  ChevronLeft
} from "lucide-react";

// Mock Data
const concerns = [
  { id: "c1", label: "Love & Marriage", icon: Heart },
  { id: "c2", label: "Career", icon: Briefcase },
  { id: "c3", label: "Finance", icon: DollarSign },
  { id: "c4", label: "Vastu", icon: Home },
  { id: "c5", label: "Family", icon: Users },
  { id: "c6", label: "Foreign Settlement", icon: Globe },
  { id: "c7", label: "Spiritual Guidance", icon: Eye },
  { id: "c8", label: "Business", icon: TrendingUp },
  { id: "c9", label: "Health", icon: Activity },
];

const astrologers = [
  {
    id: "a1",
    name: "Acharya Bajrang Shastri",
    experience: "25+ Years",
    languages: "Hindi, English",
    rating: 4.9,
    fee: "₹1500",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "a2",
    name: "Dr. Meera Nambiar",
    experience: "15+ Years",
    languages: "English, Tamil",
    rating: 4.8,
    fee: "₹1200",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "a3",
    name: "Guru Prakash Joshi",
    experience: "20+ Years",
    languages: "Hindi, Gujarati",
    rating: 4.9,
    fee: "₹2000",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop"
  }
];

const timeSlots = {
  morning: ["09:00 AM", "10:30 AM", "11:00 AM"],
  afternoon: ["01:00 PM", "02:30 PM", "04:00 PM"],
  evening: ["06:00 PM", "07:30 PM", "08:00 PM"]
};

// Form Floating Input Component
const FloatingInput = ({ label, type = "text", placeholder, value, onChange, required = false }) => {
  return (
    <div className="relative w-full">
      <input 
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-[var(--color-brand-bg-secondary)] border border-[var(--color-brand-border)] rounded-xl px-4 py-4 text-[var(--color-brand-text-primary)] text-sm outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors peer placeholder-transparent"
        id={`input-${label}`}
      />
      <label 
        htmlFor={`input-${label}`}
        className="absolute left-4 -top-2.5 bg-[#0a0f25] px-1 text-[10px] uppercase tracking-wider text-[var(--color-brand-accent-gold)] font-semibold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-[var(--color-brand-text-secondary)] peer-placeholder-shown:top-4 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-[var(--color-brand-accent-gold)] peer-focus:bg-[#0a0f25]"
      >
        {label} {required && '*'}
      </label>
    </div>
  );
};

export default function BookingSection() {
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  // Booking State
  const [selectedConcern, setSelectedConcern] = useState(null);
  const [selectedAstrologer, setSelectedAstrologer] = useState(null);
  const [selectedDate, setSelectedDate] = useState("Today");
  const [selectedTime, setSelectedTime] = useState(null);
  const [consultationMode, setConsultationMode] = useState("Video");
  
  // Form State
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", birthDate: "", birthTime: "", birthPlace: "", message: ""
  });

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  // Step variants for animation
  const stepVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3, ease: "easeIn" } }
  };

  return (
    <section className="relative w-full py-24 overflow-hidden bg-gradient-to-b from-[#0F172A] to-[#050816]">
      
      {/* Cosmic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-[var(--color-brand-accent-purple)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.05]"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[250px] opacity-[0.05]"></div>
        
        {/* Constellation Overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <pattern id="constellation3" x="0" y="0" width="150" height="150" patternUnits="userSpaceOnUse">
            <circle cx="30" cy="30" r="1.5" fill="#D4AF37" />
            <circle cx="100" cy="70" r="1.5" fill="#D4AF37" />
            <circle cx="60" cy="120" r="1.5" fill="#D4AF37" />
            <path d="M30,30 L100,70 L60,120 Z" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#constellation3)" />
        </svg>

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`part-${i}`}
            className="absolute rounded-full bg-[var(--color-brand-accent-gold)]"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{ opacity: [0, 0.5, 0], y: [0, -30, 0] }}
            transition={{ duration: Math.random() * 5 + 4, repeat: Infinity, ease: "easeInOut" }}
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
            <span className="text-xs font-semibold tracking-widest uppercase">Book Your Personal Consultation</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--color-brand-text-primary)]"
          >
            Speak With an Expert <span className="text-gradient-gold">Vedic Astrologer</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-brand-text-secondary)] text-lg"
          >
            Receive personalized guidance for your career, marriage, relationships, business, finance, health, and spiritual growth.
          </motion.p>
        </div>

        {/* SPLIT LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 min-h-[700px]">
          
          {/* LEFT: Booking Flow */}
          <div className="w-full lg:w-[60%] flex flex-col">
            
            {/* Progress Bar & Header */}
            <div className="glass-panel rounded-[28px] p-6 mb-6 border border-[var(--color-brand-border)]">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-[10px] font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-widest mb-1">Step {step} of {totalSteps}</p>
                  <h3 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)]">
                    {step === 1 && "Choose Your Concern"}
                    {step === 2 && "Choose Your Astrologer"}
                    {step === 3 && "Choose Date & Time"}
                    {step === 4 && "Enter Your Details"}
                    {step === 5 && "Consultation Summary"}
                  </h3>
                </div>
                {step > 1 && (
                  <button onClick={prevStep} className="flex items-center gap-1 text-xs text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-text-primary)] transition-colors">
                    <ChevronLeft size={14} /> Back
                  </button>
                )}
              </div>
              
              {/* Progress Track */}
              <div className="w-full h-1.5 bg-black/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-gold rounded-full"
                  initial={{ width: `${((step - 1) / totalSteps) * 100}%` }}
                  animate={{ width: `${(step / totalSteps) * 100}%` }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div>
            </div>

            {/* Dynamic Step Content */}
            <div className="glass-panel rounded-[32px] p-8 md:p-10 border border-[var(--color-brand-border)] flex-grow relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              
              <AnimatePresence mode="wait">
                
                {/* STEP 1 */}
                {step === 1 && (
                  <motion.div key="step1" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="h-full flex flex-col">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 flex-grow">
                      {concerns.map((concern) => (
                        <button
                          key={concern.id}
                          onClick={() => setSelectedConcern(concern)}
                          className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300 text-center
                            ${selectedConcern?.id === concern.id 
                              ? "bg-[rgba(229,118,97,0.1)] border-[var(--color-brand-accent-gold)] shadow-[0_0_20px_rgba(229,118,97,0.2)]" 
                              : "bg-black/5 border-[var(--color-brand-border)] hover:border-[rgba(229,118,97,0.3)] hover:bg-[rgba(229,118,97,0.05)]"}
                          `}
                        >
                          <concern.icon size={28} className={`mb-3 ${selectedConcern?.id === concern.id ? 'text-[var(--color-brand-accent-gold)]' : 'text-[var(--color-brand-text-secondary)]'}`} />
                          <span className={`text-sm font-semibold ${selectedConcern?.id === concern.id ? 'text-[var(--color-brand-text-primary)]' : 'text-[var(--color-brand-text-secondary)]'}`}>{concern.label}</span>
                        </button>
                      ))}
                    </div>
                    <button 
                      disabled={!selectedConcern}
                      onClick={nextStep}
                      className={`w-full py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300
                        ${selectedConcern ? 'bg-gradient-gold text-white hover:shadow-[0_0_20px_rgba(229,118,97,0.4)]' : 'bg-black/5 text-[var(--color-brand-text-secondary)] cursor-not-allowed'}
                      `}
                    >
                      Continue <ChevronRight size={18} />
                    </button>
                  </motion.div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <motion.div key="step2" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="h-full flex flex-col">
                    <div className="space-y-4 mb-8 flex-grow">
                      {astrologers.map((astro) => (
                        <div
                          key={astro.id}
                          onClick={() => setSelectedAstrologer(astro)}
                          className={`flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl border cursor-pointer transition-all duration-300
                            ${selectedAstrologer?.id === astro.id 
                              ? "bg-[rgba(229,118,97,0.05)] border-[var(--color-brand-accent-gold)] shadow-[inset_0_0_20px_rgba(229,118,97,0.1)]" 
                              : "bg-black/5 border-[var(--color-brand-border)] hover:border-[rgba(229,118,97,0.3)]"}
                          `}
                        >
                          <img src={astro.image} alt={astro.name} className="w-20 h-20 rounded-full object-cover border-2 border-[var(--color-brand-accent-gold)]" />
                          
                          <div className="flex-grow text-center sm:text-left">
                            <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-1">{astro.name}</h4>
                            <div className="flex flex-wrap justify-center sm:justify-start gap-3 text-xs text-[var(--color-brand-text-secondary)] mb-2">
                              <span className="flex items-center gap-1"><Clock size={12} className="text-[var(--color-brand-accent-gold)]" /> {astro.experience}</span>
                              <span className="flex items-center gap-1"><Globe size={12} className="text-[var(--color-brand-accent-gold)]" /> {astro.languages}</span>
                              <span className="flex items-center gap-1 text-[var(--color-brand-accent-gold)] font-bold"><Star size={12} fill="currentColor" /> {astro.rating}</span>
                            </div>
                            <div className="inline-block bg-green-500/20 border border-green-500/50 text-green-500 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Available Today</div>
                          </div>

                          <div className="shrink-0 text-center">
                            <p className="text-xs text-[var(--color-brand-text-secondary)] uppercase mb-1">Fee</p>
                            <p className="text-xl font-bold text-[var(--color-brand-text-primary)]">{astro.fee}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button 
                      disabled={!selectedAstrologer}
                      onClick={nextStep}
                      className={`w-full py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300
                        ${selectedAstrologer ? 'bg-gradient-gold text-white hover:shadow-[0_0_20px_rgba(229,118,97,0.4)]' : 'bg-black/5 text-[var(--color-brand-text-secondary)] cursor-not-allowed'}
                      `}
                    >
                      Continue <ChevronRight size={18} />
                    </button>
                  </motion.div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <motion.div key="step3" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="h-full flex flex-col">
                    <div className="flex-grow">
                      <div className="flex justify-between items-center mb-6">
                        <h4 className="text-[var(--color-brand-text-primary)] font-bold">Select Date</h4>
                        <div className="flex gap-2">
                          {["Today", "Tomorrow", "18 July"].map((d) => (
                            <button 
                              key={d} 
                              onClick={() => setSelectedDate(d)}
                              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors border
                                ${selectedDate === d ? "bg-[rgba(229,118,97,0.2)] border-[var(--color-brand-accent-gold)] text-[var(--color-brand-accent-gold)]" : "bg-black/5 border-transparent text-[var(--color-brand-text-secondary)] hover:bg-black/10"}
                              `}
                            >
                              {d}
                            </button>
                          ))}
                        </div>
                      </div>

                      <h4 className="text-[var(--color-brand-text-primary)] font-bold mb-4">Select Time</h4>
                      
                      <div className="space-y-6 mb-8">
                        <div>
                          <p className="text-xs text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-yellow-500"></div> Morning</p>
                          <div className="grid grid-cols-3 gap-3">
                            {timeSlots.morning.map(t => (
                              <button key={t} onClick={() => setSelectedTime(t)} className={`py-3 rounded-xl text-sm font-semibold border transition-all ${selectedTime === t ? "bg-[rgba(229,118,97,0.1)] border-[var(--color-brand-accent-gold)] text-[var(--color-brand-text-primary)] shadow-[0_0_15px_rgba(229,118,97,0.2)]" : "bg-[var(--color-brand-bg-secondary)] border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)] hover:border-[var(--color-brand-border)] hover:text-[var(--color-brand-text-primary)]"}`}>
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-orange-500"></div> Afternoon</p>
                          <div className="grid grid-cols-3 gap-3">
                            {timeSlots.afternoon.map(t => (
                              <button key={t} onClick={() => setSelectedTime(t)} className={`py-3 rounded-xl text-sm font-semibold border transition-all ${selectedTime === t ? "bg-[rgba(229,118,97,0.1)] border-[var(--color-brand-accent-gold)] text-[var(--color-brand-text-primary)] shadow-[0_0_15px_rgba(229,118,97,0.2)]" : "bg-[var(--color-brand-bg-secondary)] border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)] hover:border-[var(--color-brand-border)] hover:text-[var(--color-brand-text-primary)]"}`}>
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-[var(--color-brand-text-secondary)] uppercase tracking-wider mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-indigo-500"></div> Evening</p>
                          <div className="grid grid-cols-3 gap-3">
                            {timeSlots.evening.map(t => (
                              <button key={t} onClick={() => setSelectedTime(t)} className={`py-3 rounded-xl text-sm font-semibold border transition-all ${selectedTime === t ? "bg-[rgba(229,118,97,0.1)] border-[var(--color-brand-accent-gold)] text-[var(--color-brand-text-primary)] shadow-[0_0_15px_rgba(229,118,97,0.2)]" : "bg-[var(--color-brand-bg-secondary)] border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)] hover:border-[var(--color-brand-border)] hover:text-[var(--color-brand-text-primary)]"}`}>
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <button 
                      disabled={!selectedTime}
                      onClick={nextStep}
                      className={`w-full py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 mt-auto
                        ${selectedTime ? 'bg-gradient-gold text-white hover:shadow-[0_0_20px_rgba(229,118,97,0.4)]' : 'bg-black/5 text-[var(--color-brand-text-secondary)] cursor-not-allowed'}
                      `}
                    >
                      Continue <ChevronRight size={18} />
                    </button>
                  </motion.div>
                )}

                {/* STEP 4 */}
                {step === 4 && (
                  <motion.div key="step4" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="h-full flex flex-col">
                    <div className="space-y-4 flex-grow mb-8 overflow-y-auto pr-2 hide-scrollbar">
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FloatingInput label="Full Name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Rahul Sharma" />
                        <FloatingInput label="Phone Number" type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="+91 98765 43210" />
                      </div>
                      
                      <FloatingInput label="Email Address" type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="rahul@example.com" />
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FloatingInput label="Date of Birth" type="date" required value={formData.birthDate} onChange={(e) => setFormData({...formData, birthDate: e.target.value})} placeholder="DD/MM/YYYY" />
                        <FloatingInput label="Time of Birth" type="time" value={formData.birthTime} onChange={(e) => setFormData({...formData, birthTime: e.target.value})} placeholder="HH:MM" />
                      </div>
                      
                      <FloatingInput label="Place of Birth" value={formData.birthPlace} onChange={(e) => setFormData({...formData, birthPlace: e.target.value})} placeholder="Mumbai, Maharashtra" />
                      
                      <div className="relative w-full">
                        <textarea 
                          rows="3"
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          placeholder="Briefly describe your main concern (optional)"
                          className="w-full bg-[var(--color-brand-bg-secondary)] border border-[var(--color-brand-border)] rounded-xl px-4 py-4 text-[var(--color-brand-text-primary)] text-sm outline-none focus:border-[var(--color-brand-accent-gold)] transition-colors peer placeholder-transparent resize-none"
                          id="input-Message"
                        ></textarea>
                        <label 
                          htmlFor="input-Message"
                          className="absolute left-4 -top-2.5 bg-[#0a0f25] px-1 text-[10px] uppercase tracking-wider text-[var(--color-brand-accent-gold)] font-semibold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-[var(--color-brand-text-secondary)] peer-placeholder-shown:top-4 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-[var(--color-brand-accent-gold)] peer-focus:bg-[#0a0f25]"
                        >
                          Message
                        </label>
                      </div>

                    </div>
                    
                    <button 
                      disabled={!formData.name || !formData.phone || !formData.email || !formData.birthDate}
                      onClick={nextStep}
                      className={`w-full py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 mt-auto shrink-0
                        ${(formData.name && formData.phone && formData.email && formData.birthDate) ? 'bg-gradient-gold text-white hover:shadow-[0_0_20px_rgba(229,118,97,0.4)]' : 'bg-black/5 text-[var(--color-brand-text-secondary)] cursor-not-allowed'}
                      `}
                    >
                      Review Booking <ChevronRight size={18} />
                    </button>
                  </motion.div>
                )}

                {/* STEP 5 */}
                {step === 5 && (
                  <motion.div key="step5" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="h-full flex flex-col">
                    <div className="flex-grow mb-8">
                      
                      <div className="bg-black/5 border border-[var(--color-brand-border)] rounded-2xl p-6 mb-6">
                        <h4 className="text-xs font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-4 border-b border-[var(--color-brand-border)] pb-2">Consultation Summary</h4>
                        
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-[var(--color-brand-text-secondary)]">Astrologer</span>
                            <span className="text-sm font-bold text-[var(--color-brand-text-primary)]">{selectedAstrologer?.name}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-[var(--color-brand-text-secondary)]">Area of Concern</span>
                            <span className="text-sm font-bold text-[var(--color-brand-text-primary)] flex items-center gap-1.5"><selectedConcern.icon size={14} className="text-[var(--color-brand-accent-gold)]"/> {selectedConcern?.label}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-[var(--color-brand-text-secondary)]">Date & Time</span>
                            <span className="text-sm font-bold text-[var(--color-brand-text-primary)]">{selectedDate}, {selectedTime}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-black/5 border border-[var(--color-brand-border)] rounded-2xl p-6 mb-6">
                        <h4 className="text-xs font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-4 border-b border-[var(--color-brand-border)] pb-2">Consultation Mode</h4>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { id: "Video", icon: Video },
                            { id: "Phone", icon: Phone },
                            { id: "WhatsApp", icon: MessageCircle },
                          ].map(mode => (
                            <button 
                              key={mode.id}
                              onClick={() => setConsultationMode(mode.id)}
                              className={`py-3 rounded-xl text-xs font-semibold flex flex-col items-center justify-center gap-2 border transition-all
                                ${consultationMode === mode.id ? "bg-[rgba(229,118,97,0.1)] border-[var(--color-brand-accent-gold)] text-[var(--color-brand-accent-gold)] shadow-[inset_0_0_10px_rgba(229,118,97,0.1)]" : "bg-[var(--color-brand-bg-secondary)] border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)]"}
                              `}
                            >
                              <mode.icon size={18} /> {mode.id}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-[rgba(229,118,97,0.1)] to-transparent border-l-2 border-[var(--color-brand-accent-gold)] rounded-r-2xl p-4 flex justify-between items-center">
                        <span className="text-sm font-bold text-[var(--color-brand-text-primary)]">Total Fees</span>
                        <span className="text-xl font-heading font-bold text-[var(--color-brand-accent-gold)]">{selectedAstrologer?.fee}</span>
                      </div>

                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                      <button className="flex-1 bg-gradient-gold text-white py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(229,118,97,0.4)] hover:-translate-y-0.5 transition-all duration-300">
                        <Sparkles size={18} /> Confirm Booking
                      </button>
                      <button className="flex-1 glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-all duration-300">
                        <MessageCircle size={18} className="text-[#25D366]" /> Book on WhatsApp
                      </button>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

            </div>

            {/* TRUST BADGES BELOW FORM */}
            <div className="flex flex-wrap justify-between md:justify-center items-center gap-4 mt-8 px-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-brand-text-secondary)]">
                <ShieldCheck size={16} className="text-[var(--color-brand-accent-gold)]" /> 100% Confidential
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-brand-text-secondary)]">
                <Star size={16} className="text-[var(--color-brand-accent-gold)]" /> Trusted by Thousands
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-brand-text-secondary)]">
                <CreditCard size={16} className="text-[var(--color-brand-accent-gold)]" /> Secure Payment
              </div>
            </div>

          </div>

          {/* RIGHT: Luxury Astral Illustration */}
          <div className="hidden lg:flex w-[40%] items-center justify-center relative">
            <div className="w-[450px] h-[450px] relative flex items-center justify-center">
              
              {/* Outer Golden Ring */}
              <motion.div 
                className="absolute inset-0 rounded-full border border-dashed border-[rgba(229,118,97,0.3)]"
                animate={{ rotate: 360 }}
                transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
              ></motion.div>

              {/* Inner Glowing Ring */}
              <motion.div 
                className="absolute inset-8 rounded-full border border-[var(--color-brand-border)] bg-[radial-gradient(circle_at_center,transparent_40%,rgba(229,118,97,0.05)_100%)] shadow-[0_0_50px_rgba(229,118,97,0.1)]"
                animate={{ rotate: -360 }}
                transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
              ></motion.div>

              {/* Central Moon / Astrolabe Graphic */}
              <div className="absolute w-48 h-48 rounded-full bg-gradient-to-br from-[#0F172A] to-black border-2 border-[var(--color-brand-accent-gold)] shadow-[0_0_60px_rgba(229,118,97,0.3)] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532693322450-2cb5c511067d?q=80&w=400&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-luminosity"></div>
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[rgba(229,118,97,0.3)] to-transparent mix-blend-overlay"></div>
                <Sparkles size={40} className="text-[var(--color-brand-accent-gold)] relative z-10" />
              </div>

              {/* Orbiting Elements */}
              {[...Array(6)].map((_, i) => (
                <motion.div 
                  key={`orbit-${i}`}
                  className="absolute left-1/2 top-1/2 w-[2px] h-[225px] origin-top"
                  style={{ transform: `rotate(${i * 60}deg)` }}
                  animate={{ rotate: i * 60 + 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute bottom-0 -translate-x-1/2 translate-y-1/2 w-4 h-4 rounded-full bg-[var(--color-brand-bg-primary)] border border-[var(--color-brand-accent-gold)] shadow-[0_0_10px_rgba(229,118,97,0.5)]"></div>
                </motion.div>
              ))}

              {/* Floating Text Badges */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-10 glass-panel px-4 py-2 rounded-full border border-[rgba(229,118,97,0.3)] flex items-center gap-2 text-xs font-bold text-[var(--color-brand-text-primary)] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> Available Now
              </motion.div>
              <motion.div 
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 -right-10 glass-panel px-4 py-2 rounded-full border border-[rgba(229,118,97,0.3)] flex items-center gap-2 text-xs font-bold text-[var(--color-brand-accent-gold)] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <CheckCircle2 size={14} /> Instant Confirmation
              </motion.div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
