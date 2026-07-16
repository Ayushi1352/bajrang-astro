"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, CheckCircle2, ShieldCheck, Heart, 
  Target, Eye, Award, BookOpen, Clock, Users,
  Globe, Quote, MessageCircle, Calendar, ChevronDown
} from "lucide-react";
import Head from "next/head";
import Image from "next/image";

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = "", prefix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value.replace(/,/g, ""));
    if (start === end) return;

    let totalMilSecDur = 2000;
    let incrementTime = (totalMilSecDur / end) * 15;

    let timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

const faqs = [
  { q: "Who is Bajrang Astro?", a: "Bajrang Astro is India's most trusted premium digital astrology platform, providing authentic Vedic astrology consultations backed by over 25 years of profound generational expertise." },
  { q: "How experienced are your astrologers?", a: "Our lead astrologers have decades of practical experience, having consulted for over 100,000 clients globally, including top business leaders, politicians, and celebrities." },
  { q: "Is consultation confidential?", a: "Yes, 100% confidential. We maintain absolute privacy regarding your identity, birth details, and the sensitive problems you discuss during consultations." },
  { q: "Can I book online?", a: "Yes, our seamless booking platform allows you to book Phone, Video, or WhatsApp consultations from anywhere in the world, instantly." },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(null);

  // SEO Schema
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Bajrang Astro",
    "url": "https://bajrangastro.com",
    "logo": "https://bajrangastro.com/logo.png",
    "description": "India's premium digital astrology platform offering authentic Vedic astrology guidance.",
    "foundingDate": "1999"
  };

  return (
    <>
      <Head>
        <title>About Us | Bajrang Astro - Premium Vedic Astrology</title>
        <meta name="description" content="Discover the story, mission, and expert astrologers behind Bajrang Astro, India's most trusted premium digital astrology platform." />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Head>

      <div className="flex flex-col min-h-screen bg-[var(--color-brand-bg-primary)]">
        
        {/* HERO SECTION */}
        <section className="relative w-full pt-32 pb-24 overflow-hidden bg-gradient-to-b from-[var(--color-brand-bg-primary)] to-[var(--color-brand-bg-secondary)]">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[250px] opacity-[0.05]"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[var(--color-brand-accent-purple)] rounded-full mix-blend-screen filter blur-[250px] opacity-[0.05]"></div>
            
            {/* Constellation Overlay */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
              <pattern id="stars" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1.5" fill="#D4AF37" />
                <circle cx="80" cy="50" r="1.5" fill="#D4AF37" />
                <path d="M20,20 L80,50" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
              </pattern>
              <rect x="0" y="0" width="100%" height="100%" fill="url(#stars)" />
            </svg>

            {/* Floating Particles */}
            {[...Array(15)].map((_, i) => (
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
                transition={{ duration: Math.random() * 4 + 4, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 mb-6 text-[var(--color-brand-accent-gold)] px-4 py-1.5 rounded-full border border-[rgba(229,118,97,0.2)] bg-[rgba(229,118,97,0.05)] backdrop-blur-sm"
            >
              <Sparkles size={16} />
              <span className="text-xs font-semibold tracking-widest uppercase">About Bajrang Astro</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6 max-w-4xl mx-auto leading-tight"
            >
              Guiding Lives Through Ancient <span className="text-gradient-gold">Vedic Wisdom</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[var(--color-brand-text-secondary)] text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
            >
              At Bajrang Astro, we combine timeless Vedic astrology with modern technology to provide highly personalized, accurate guidance for life's most important decisions.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(229,118,97,0.4)] hover:-translate-y-1 transition-all duration-300">
                <Calendar size={18} /> Book Consultation
              </button>
              <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-all duration-300">
                <MessageCircle size={18} className="text-[#25D366]" /> Chat on WhatsApp
              </button>
            </motion.div>
          </div>
        </section>

        {/* MISSION & VISION */}
        <section className="relative w-full py-20 bg-[var(--color-brand-bg-secondary)] -mt-10 z-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-panel rounded-[32px] p-10 border border-[rgba(229,118,97,0.2)] hover:border-[var(--color-brand-accent-gold)] transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[rgba(229,118,97,0.05)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <Target size={40} className="text-[var(--color-brand-accent-gold)] mb-6" />
                  <h3 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Our Mission</h3>
                  <p className="text-[var(--color-brand-text-secondary)] text-lg leading-relaxed">
                    Helping people make confident, informed life decisions through authentic Vedic astrology, practical remedies, and unwavering compassionate support.
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="glass-panel rounded-[32px] p-10 border border-[rgba(229,118,97,0.2)] hover:border-[var(--color-brand-accent-gold)] transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                <div className="absolute inset-0 bg-gradient-to-bl from-[rgba(229,118,97,0.05)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <Eye size={40} className="text-[var(--color-brand-accent-gold)] mb-6" />
                  <h3 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Our Vision</h3>
                  <p className="text-[var(--color-brand-text-secondary)] text-lg leading-relaxed">
                    To become India's most trusted and highly regarded digital astrology platform, seamlessly blending the purity of ancient tradition with a premium modern experience.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* OUR STORY TIMELINE */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-primary)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-heading font-bold text-center text-[var(--color-brand-text-primary)] mb-16">Our Journey</h2>
            
            <div className="relative border-l border-[rgba(229,118,97,0.3)] ml-6 md:ml-0 md:left-1/2 md:-translate-x-1/2 space-y-16">
              
              {[
                { year: "1999", title: "The Foundation", desc: "Started as a small, highly respected offline consultation center dedicated solely to pure Vedic astrology." },
                { year: "2010", title: "Expanding Horizons", desc: "Recognized for highly accurate predictions in business and marriage, building a loyal clientele across India." },
                { year: "2020", title: "The Digital Shift", desc: "Transitioned to digital consultations, ensuring our clients could receive authentic guidance from anywhere in the world." },
                { year: "Today", title: "Premium Platform", desc: "Launched Bajrang Astro's luxury digital platform, setting a new standard for astrology services globally." }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} gap-8 md:gap-16`}
                >
                  <div className="absolute left-[-33px] md:left-1/2 md:-translate-x-[22px] w-12 h-12 rounded-full bg-[var(--color-brand-bg-primary)] border-2 border-[var(--color-brand-accent-gold)] shadow-[0_0_15px_rgba(229,118,97,0.5)] flex items-center justify-center z-10">
                    <div className="w-4 h-4 rounded-full bg-[var(--color-brand-accent-gold)]"></div>
                  </div>
                  
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                    <span className="text-xl font-bold text-[var(--color-brand-accent-gold)] mb-2 block font-heading">{item.year}</span>
                    <h3 className="text-2xl font-bold text-[var(--color-brand-text-primary)] mb-3">{item.title}</h3>
                    <p className="text-[var(--color-brand-text-secondary)] leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}

            </div>
          </div>
        </section>

        {/* FOUNDER / LEAD ASTROLOGER */}
        <section className="relative w-full py-24 bg-gradient-to-b from-[#050816] to-[#0F172A]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel rounded-[32px] p-8 md:p-16 border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-colors duration-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(229,118,97,0.1),transparent_50%)] pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
                <div className="w-full md:w-1/3 shrink-0">
                  <div className="relative w-full aspect-square rounded-[24px] overflow-hidden border-2 border-[rgba(229,118,97,0.3)] p-2 bg-[var(--color-brand-bg-primary)] shadow-[0_0_40px_rgba(229,118,97,0.1)]">
                    <img 
                      src="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=600&auto=format&fit=crop" 
                      alt="Acharya Bajrang Shastri" 
                      className="w-full h-full object-cover rounded-[16px]"
                    />
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md border border-[rgba(229,118,97,0.3)] px-4 py-2 rounded-full flex items-center gap-2 whitespace-nowrap">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-xs font-bold text-[var(--color-brand-text-primary)] tracking-widest uppercase">Verified Expert</span>
                    </div>
                  </div>
                </div>
                
                <div className="w-full md:w-2/3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div>
                      <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-2">Acharya Bajrang Shastri</h2>
                      <p className="text-lg text-[var(--color-brand-accent-gold)] font-semibold">Founder & Chief Astrologer</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 mb-8 text-sm font-semibold text-[var(--color-brand-text-secondary)]">
                    <span className="flex items-center gap-1.5 bg-black/5 px-3 py-1.5 rounded-full"><Clock size={16} className="text-[var(--color-brand-accent-gold)]"/> 25+ Years Experience</span>
                    <span className="flex items-center gap-1.5 bg-black/5 px-3 py-1.5 rounded-full"><Globe size={16} className="text-[var(--color-brand-accent-gold)]"/> Hindi, English, Sanskrit</span>
                  </div>

                  <p className="text-[var(--color-brand-text-secondary)] text-lg leading-relaxed mb-8">
                    With over two decades of profound experience in Vedic Astrology, Vastu Shastra, and Numerology, Acharya Ji has guided thousands of individuals, politicians, and business leaders worldwide. He is renowned for his incredibly accurate predictions and practical, highly effective remedies that focus on real-world results rather than fear-mongering.
                  </p>

                  <div className="mb-8">
                    <h4 className="text-[var(--color-brand-text-primary)] font-bold mb-4 uppercase tracking-wider text-sm">Areas of Specialization</h4>
                    <div className="flex flex-wrap gap-3">
                      {["Corporate Astrology", "Marriage Compatibility", "Financial Blocks", "Vastu Correction", "Medical Astrology"].map(spec => (
                        <span key={spec} className="border border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)] text-sm px-4 py-2 rounded-full">{spec}</span>
                      ))}
                    </div>
                  </div>

                  <button className="bg-gradient-gold text-white px-8 py-3.5 rounded-full font-bold text-sm flex items-center gap-2 hover:shadow-[0_10px_30px_rgba(229,118,97,0.3)] hover:-translate-y-1 transition-all duration-300">
                    <Calendar size={18} /> Book Direct Consultation
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* WHY PEOPLE TRUST US (Stats) & OUR VALUES */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-secondary)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24"
            >
              {[
                { icon: Clock, count: "25", suffix: "+", text: "Years Experience" },
                { icon: Users, count: "50000", suffix: "+", text: "Happy Clients" },
                { icon: Calendar, count: "100000", suffix: "+", text: "Consultations" },
                { icon: Heart, count: "98", suffix: "%", text: "Satisfaction Rate" },
              ].map((stat, i) => (
                <div key={i} className="glass-panel rounded-[24px] p-8 text-center border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-colors duration-300 group">
                  <stat.icon size={28} className="mx-auto mb-4 text-[var(--color-brand-text-secondary)] group-hover:text-[var(--color-brand-accent-gold)] transition-colors" />
                  <div className="text-4xl lg:text-5xl font-heading font-bold text-[var(--color-brand-text-primary)] group-hover:text-gradient-gold mb-2">
                    <AnimatedCounter value={stat.count} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-[var(--color-brand-text-secondary)] uppercase tracking-wider font-semibold">{stat.text}</div>
                </div>
              ))}
            </motion.div>

            {/* Values */}
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Our Core Values</h2>
              <p className="text-[var(--color-brand-text-secondary)] max-w-2xl mx-auto">The principles that guide every consultation and interaction.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: ShieldCheck, title: "Authenticity", desc: "We rely purely on authentic, mathematically sound Vedic texts." },
                { icon: Heart, title: "Compassion", desc: "Every client is treated with deep empathy and understanding." },
                { icon: BookOpen, title: "Continuous Learning", desc: "Our astrologers constantly refine their knowledge." },
                { icon: Target, title: "Absolute Accuracy", desc: "We focus on precision timing and highly accurate chart mapping." },
                { icon: CheckCircle2, title: "Practical Remedies", desc: "We suggest modern, doable remedies rather than archaic practices." },
                { icon: Globe, title: "Global Accessibility", desc: "Premium guidance available to you from anywhere in the world." },
              ].map((value, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel rounded-2xl p-8 border border-[var(--color-brand-border)] hover:border-[rgba(229,118,97,0.3)] hover:bg-[rgba(229,118,97,0.02)] transition-all duration-300"
                >
                  <value.icon size={28} className="text-[var(--color-brand-accent-gold)] mb-4" />
                  <h4 className="text-xl font-bold text-[var(--color-brand-text-primary)] mb-2">{value.title}</h4>
                  <p className="text-sm text-[var(--color-brand-text-secondary)]">{value.desc}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* OUR PROCESS (Horizontal Steps) */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-primary)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-16">The Consultation Process</h2>
            
            <div className="flex flex-col md:flex-row justify-between relative">
              <div className="hidden md:block absolute top-10 left-12 right-12 h-[2px] bg-gradient-to-r from-[rgba(229,118,97,0.1)] via-[var(--color-brand-accent-gold)] to-[rgba(229,118,97,0.1)] z-0"></div>
              
              {[
                { step: "01", title: "Discover", desc: "Identify your problem" },
                { step: "02", title: "Book", desc: "Schedule a session" },
                { step: "03", title: "Consult", desc: "Deep chart analysis" },
                { step: "04", title: "Remedy", desc: "Get practical solutions" },
                { step: "05", title: "Transform", desc: "Experience positive change" }
              ].map((process, i) => (
                <div key={i} className="flex flex-col items-center relative z-10 mb-10 md:mb-0 w-full md:w-1/5 group">
                  <div className="w-20 h-20 rounded-full bg-[var(--color-brand-bg-primary)] border-2 border-[rgba(229,118,97,0.3)] group-hover:border-[var(--color-brand-accent-gold)] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(229,118,97,0.1)] group-hover:shadow-[0_0_30px_rgba(229,118,97,0.3)] transition-all duration-300">
                    <span className="text-xl font-heading font-bold text-[var(--color-brand-accent-gold)]">{process.step}</span>
                  </div>
                  <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-2">{process.title}</h4>
                  <p className="text-xs text-[var(--color-brand-text-secondary)] uppercase tracking-wider">{process.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS & RECOGNITION */}
        <section className="relative w-full py-24 bg-gradient-to-b from-[#050816] to-[#0F172A] border-t border-[var(--color-brand-border)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-12">Certifications & Recognitions</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {["Global Vedic Council", "ISO 9001:2015 Certified", "Top Astrology Platform 2025", "Member of IAFA"].map((cert, i) => (
                <div key={i} className="glass-panel px-6 py-4 rounded-full border border-[rgba(229,118,97,0.2)] flex items-center gap-3">
                  <Award size={20} className="text-[var(--color-brand-accent-gold)]" />
                  <span className="text-sm font-semibold text-[var(--color-brand-text-primary)] tracking-wide">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-secondary)]">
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

        {/* FINAL CTA */}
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
                
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6">Begin Your Journey Today</h3>
                <p className="text-[var(--color-brand-text-secondary)] max-w-2xl mx-auto mb-10 text-lg">
                  Thousands have trusted Bajrang Astro for guidance in love, career, marriage, business, finance, and personal growth.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_10px_30px_rgba(229,118,97,0.4)] hover:-translate-y-1 transition-all duration-300">
                    <Calendar size={18} /> Book Consultation
                  </button>
                  <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-all duration-300">
                    <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp Now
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
