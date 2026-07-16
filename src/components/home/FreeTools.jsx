"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Sun, 
  HeartHandshake, 
  Map, 
  Hash, 
  Gem, 
  Calendar, 
  Clock, 
  Heart, 
  Briefcase, 
  MessageCircle,
  ArrowRight
} from "lucide-react";

const toolsData = [
  {
    id: 1,
    title: "Daily Horoscope",
    description: "Today's personalized horoscope based on your zodiac sign.",
    buttonText: "Explore",
    icon: Sun,
  },
  {
    id: 2,
    title: "Kundli Matching",
    description: "Compare compatibility before marriage.",
    buttonText: "Match Now",
    icon: HeartHandshake,
  },
  {
    id: 3,
    title: "Birth Chart Generator",
    description: "Generate your Vedic birth chart.",
    buttonText: "Generate",
    icon: Map,
  },
  {
    id: 4,
    title: "Numerology Calculator",
    description: "Discover your life path number.",
    buttonText: "Calculate",
    icon: Hash,
  },
  {
    id: 5,
    title: "Gemstone Recommendation",
    description: "Find your lucky gemstone.",
    buttonText: "Find Gem",
    icon: Gem,
  },
  {
    id: 6,
    title: "Panchang Today",
    description: "Today's Tithi, Nakshatra, Yoga, and Auspicious Timings.",
    buttonText: "View Panchang",
    icon: Calendar,
  },
  {
    id: 7,
    title: "Today's Muhurat",
    description: "Check today's lucky timings.",
    buttonText: "View Muhurat",
    icon: Clock,
  },
  {
    id: 8,
    title: "Love Compatibility",
    description: "Know your relationship compatibility.",
    buttonText: "Check",
    icon: Heart,
  },
  {
    id: 9,
    title: "Career Prediction",
    description: "Get career guidance based on your birth details.",
    buttonText: "Explore",
    icon: Briefcase,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function FreeTools() {
  return (
    <section className="relative w-full py-24 overflow-hidden bg-gradient-to-b from-[#050816] to-[#0a0f25]">
      
      {/* Background Cosmic Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[var(--color-brand-accent-purple)] rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
        
        {/* Constellation Lines (Abstract SVG) */}
        <svg className="absolute top-1/4 left-10 opacity-[0.03] w-96 h-96" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="none" stroke="#D4AF37" strokeWidth="1" d="M10,90 L50,40 L120,60 L180,20" />
          <circle cx="10" cy="90" r="3" fill="#D4AF37" />
          <circle cx="50" cy="40" r="3" fill="#D4AF37" />
          <circle cx="120" cy="60" r="3" fill="#D4AF37" />
          <circle cx="180" cy="20" r="3" fill="#D4AF37" />
        </svg>

        {/* Floating Particles */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{ opacity: [0.1, 0.5, 0.1], y: [0, -20, 0] }}
            transition={{ duration: Math.random() * 3 + 4, repeat: Infinity, ease: "easeInOut" }}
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
            <span className="text-xs font-semibold tracking-widest uppercase">Explore Powerful Free Astrology Tools</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--color-brand-text-primary)]"
          >
            Discover Your <span className="text-gradient-gold">Destiny Instantly</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-brand-text-secondary)] text-lg"
          >
            Access powerful Vedic astrology tools to understand your future, relationships, career, finances, and life path.
          </motion.p>
        </div>

        {/* Tools Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {toolsData.map((tool) => (
            <motion.div
              key={tool.id}
              variants={itemVariants}
              className="group relative"
            >
              <div className="h-full glass-panel rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),inset_0_0_15px_rgba(229,118,97,0.1)] border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] flex flex-col relative overflow-hidden">
                
                {/* Animated Gradient Border Effect via pseudo-element on hover (simulated via outer div structure, but doing via tailwind here) */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-accent-gold)] to-[var(--color-brand-accent-purple)] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>

                {/* Free Badge */}
                <div className="absolute top-4 right-4 bg-[var(--color-brand-accent-gold)] text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest shadow-[0_0_10px_rgba(229,118,97,0.5)]">
                  FREE
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[var(--color-brand-border)] flex items-center justify-center mb-5 group-hover:border-[var(--color-brand-accent-gold)] transition-colors duration-300">
                  <tool.icon 
                    size={24} 
                    className="text-[var(--color-brand-text-secondary)] group-hover:text-[var(--color-brand-accent-gold)] group-hover:rotate-12 transition-all duration-300" 
                    strokeWidth={1.5}
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2 group-hover:text-gradient-gold transition-colors duration-300">
                  {tool.title}
                </h3>
                <p className="text-sm text-[var(--color-brand-text-secondary)] mb-6 flex-grow">
                  {tool.description}
                </p>

                {/* CTA Button */}
                <button className="flex items-center justify-between w-full mt-auto py-3 px-4 rounded-xl border border-[var(--color-brand-border)] text-sm font-semibold text-[var(--color-brand-text-secondary)] group-hover:bg-[rgba(229,118,97,0.1)] group-hover:text-[var(--color-brand-accent-gold)] group-hover:border-[rgba(229,118,97,0.3)] transition-all duration-300">
                  <span>{tool.buttonText}</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>

              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-20 max-w-4xl mx-auto glass-panel rounded-3xl p-8 md:p-12 border border-[rgba(229,118,97,0.2)] text-center relative overflow-hidden"
        >
          {/* Subtle Background Glow inside the box */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(229,118,97,0.15),transparent_70%)]"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Need Personalized Guidance?</h3>
            <p className="text-[var(--color-brand-text-secondary)] max-w-2xl mx-auto mb-8 text-base">
              Free tools provide general insights. Speak directly with our experienced Vedic astrologers for personalized guidance and remedies tailored specifically to your birth chart.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/30 px-8 py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:-translate-y-1 hover:bg-[#25D366]/10 hover:border-[#25D366] hover:shadow-[0_5px_20px_rgba(37,211,102,0.2)] transition-all duration-300">
                <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp Consultation
              </button>
              <button className="bg-gradient-gold text-white px-8 py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(229,118,97,0.3)] transition-all duration-300">
                <Calendar size={18} /> Book Appointment
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
