"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, ShieldCheck, Users, Clock, Sparkles } from "lucide-react";

export default function HeroSection() {
  const containerRef = useRef(null);
  
  // Parallax effects
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 1000], [0, 300]);
  const yRing = useTransform(scrollY, [0, 1000], [0, 150]);
  const opacityFade = useTransform(scrollY, [0, 500], [1, 0]);

  // Mouse interaction for subtle 3D tilt on the Zodiac Ring
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 25;
    const y = (e.clientY - top - height / 2) / 25;
    setMousePosition({ x, y });
  };

  // Generate random particles
  const [particles, setParticles] = useState([]);
  useEffect(() => {
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  // Zodiac symbols (using actual unicode for accurate representation if possible, or stylized SVGs. We'll use text for now)
  const zodiacSymbols = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-[var(--color-brand-bg-primary)] pt-20"
    >
      {/* 1. Luxury Cosmic Background */}
      <div className="absolute inset-0 z-0">
        {/* Deep space radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-brand-bg-secondary)_0%,_var(--color-brand-bg-primary)_100%)] opacity-80" />
        
        {/* Nebula Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--color-brand-accent-purple)] blur-[150px] opacity-20 mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--color-brand-accent-gold)] blur-[150px] opacity-10 mix-blend-screen" />
        
        {/* Floating Particles */}
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              boxShadow: `0 0 ${p.size * 2}px rgba(255,255,255,0.8)`
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.1, 0.8, 0.1],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center h-full">
        
        {/* 2. Text Content (Left) */}
        <motion.div 
          style={{ y: yText, opacity: opacityFade }}
          className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left mt-10 lg:mt-0"
        >
          {/* Top Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[var(--color-brand-border)] mb-8"
          >
            <Sparkles size={16} className="text-[var(--color-brand-accent-gold)]" />
            <span className="text-xs font-bold tracking-widest text-[var(--color-brand-text-primary)] uppercase">
              India's Most Trusted Platform
            </span>
          </motion.div>

          {/* Premium Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[1.1] mb-6 text-[var(--color-brand-text-primary)] tracking-tight"
          >
            Align Your Destiny With <br className="hidden md:block" />
            <span className="text-gradient-gold relative inline-block mt-2 lg:mt-0">
              Vedic Wisdom
              {/* Subtle underline glow */}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[var(--color-brand-accent-gold)] shadow-[0_0_15px_var(--color-brand-accent-gold)] opacity-50"></span>
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="text-lg md:text-xl text-[var(--color-brand-text-secondary)] mb-10 max-w-xl leading-relaxed font-body"
          >
            Gain profound clarity on your career, marriage, wealth, and health. Experience luxury astrological guidance that transforms uncertainty into confidence.
          </motion.p>

          {/* Dual CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto mb-16"
          >
            <button className="bg-gradient-gold text-white px-8 py-4 rounded-full font-semibold text-base flex items-center justify-center gap-2 hover:scale-105 hover:shadow-[0_10px_40px_rgba(212,175,55,0.4)] transition-all duration-300 w-full sm:w-auto border border-[#FDE047]/30">
              Book Consultation
            </button>
            <button className="glass-panel text-[var(--color-brand-text-primary)] px-8 py-4 rounded-full font-semibold text-base flex items-center justify-center gap-2 hover:bg-[rgba(255,255,255,0.05)] hover:border-[var(--color-brand-accent-gold)] transition-all duration-300 w-full sm:w-auto group">
              View Horoscope
              <motion.span 
                className="inline-block"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full pt-8 border-t border-[var(--color-brand-border)]"
          >
            <div className="flex flex-col items-center lg:items-start gap-2">
              <div className="flex gap-1 text-[var(--color-brand-accent-gold)] drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-[11px] font-semibold tracking-wider text-[var(--color-brand-text-secondary)] uppercase">5-Star Rated</span>
            </div>
            <div className="flex flex-col items-center lg:items-start gap-2">
              <Users size={18} className="text-[var(--color-brand-accent-gold)] drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]" />
              <span className="text-[11px] font-semibold tracking-wider text-[var(--color-brand-text-secondary)] uppercase">10k+ Clients</span>
            </div>
            <div className="flex flex-col items-center lg:items-start gap-2">
              <Clock size={18} className="text-[var(--color-brand-accent-gold)] drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]" />
              <span className="text-[11px] font-semibold tracking-wider text-[var(--color-brand-text-secondary)] uppercase">20+ Years Exp</span>
            </div>
            <div className="flex flex-col items-center lg:items-start gap-2">
              <ShieldCheck size={18} className="text-[var(--color-brand-accent-gold)] drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]" />
              <span className="text-[11px] font-semibold tracking-wider text-[var(--color-brand-text-secondary)] uppercase">100% Secure</span>
            </div>
          </motion.div>
        </motion.div>

        {/* 3. Golden Zodiac Ring & Moon (Right) */}
        <motion.div 
          style={{ 
            y: yRing,
            opacity: opacityFade,
            rotateX: mousePosition.y,
            rotateY: -mousePosition.x
          }}
          className="relative hidden lg:flex items-center justify-center h-[600px] w-full perspective-1000"
        >
          {/* Animated Constellations (Background Rings) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
              className="absolute w-[500px] h-[500px] rounded-full border border-[rgba(255,255,255,0.03)]"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
              className="absolute w-[400px] h-[400px] rounded-full border border-dashed border-[rgba(212,175,55,0.1)]"
            />
          </div>
          
          {/* Golden Zodiac Ring */}
          <div className="relative w-full max-w-[480px] aspect-square rounded-full border border-[var(--color-brand-border)] flex items-center justify-center glass-panel shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            
            {/* Outer Ring Gold Glow */}
            <div className="absolute inset-[-1px] rounded-full border border-[var(--color-brand-accent-gold)] opacity-20 shadow-[inset_0_0_30px_rgba(212,175,55,0.1)]"></div>

            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              {zodiacSymbols.map((symbol, index) => (
                <div 
                  key={index}
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 flex items-center justify-center text-[var(--color-brand-accent-gold)] font-heading text-xl opacity-80"
                  style={{
                    transform: `rotate(${index * 30}deg) translateY(-50%)`,
                    transformOrigin: "50% 240px" // half of 480px width
                  }}
                >
                  <span 
                    style={{ transform: `rotate(-${index * 30}deg)` }}
                    className="drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                  >
                    {symbol}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Inner Details */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 240, repeat: Infinity, ease: "linear" }}
              className="absolute w-[300px] h-[300px] rounded-full border-[0.5px] border-[rgba(255,255,255,0.1)] flex items-center justify-center"
            >
              {/* Complex inner geometry */}
              <div className="absolute w-[212px] h-[212px] border border-[rgba(212,175,55,0.2)] rotate-45"></div>
              <div className="absolute w-[212px] h-[212px] border border-[rgba(212,175,55,0.2)] rotate-[135deg]"></div>
            </motion.div>

            {/* Moon Glow (Center) */}
            <div className="relative w-36 h-36 rounded-full bg-[var(--color-brand-bg-primary)] border border-[var(--color-brand-accent-gold)] flex items-center justify-center overflow-hidden z-10 shadow-[0_0_50px_rgba(212,175,55,0.25)] group">
              {/* Lunar Texture / Dark side */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"
              ></motion.div>
              
              {/* Glowing Crescent Edge */}
              <div className="absolute inset-[-2px] rounded-full bg-gradient-to-tr from-transparent via-transparent to-[var(--color-brand-accent-gold)] opacity-70 blur-[2px]"></div>
              
              {/* Core Light */}
              <div className="absolute top-2 right-2 w-28 h-28 rounded-full bg-[var(--color-brand-accent-gold)] blur-[15px] opacity-20"></div>
              
              {/* Hover effect internal star */}
              <Sparkles className="absolute text-[var(--color-brand-accent-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-150 drop-shadow-[0_0_10px_var(--color-brand-accent-gold)]" />
            </div>

          </div>
        </motion.div>

      </div>

      {/* 4. Mouse Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ opacity: opacityFade }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] text-[var(--color-brand-text-secondary)] uppercase tracking-[0.2em] font-semibold">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-brand-text-secondary)] to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: [-20, 48] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-[-1px] w-[3px] h-4 bg-[var(--color-brand-accent-gold)] rounded-full shadow-[0_0_8px_var(--color-brand-accent-gold)]"
          />
        </div>
      </motion.div>
      
    </section>
  );
}
