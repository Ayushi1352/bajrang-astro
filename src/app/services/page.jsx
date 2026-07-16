"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, Briefcase, TrendingUp, DollarSign, Activity, 
  Users, Globe, BookOpen, Home, Hash, Maximize, 
  Hand, Diamond, FileText, Repeat, Flame,
  Sparkles, X, ChevronDown, CheckCircle2, MessageCircle, Calendar
} from "lucide-react";
import Head from "next/head";

// Mock Data for 16 Services
const services = [
  { id: 1, icon: Heart, title: "Love Marriage Astrology", desc: "Overcome relationship hurdles and get family approval.", who: "Couples facing opposition", benefits: "Peaceful union, lasting harmony" },
  { id: 2, icon: Briefcase, title: "Career Astrology", desc: "Find the right career path and timing for job switches.", who: "Professionals seeking growth", benefits: "Promotions, job satisfaction" },
  { id: 3, icon: TrendingUp, title: "Business Astrology", desc: "Maximize profits and avoid partnerships with bad synergy.", who: "Entrepreneurs & Founders", benefits: "Financial growth, stable ventures" },
  { id: 4, icon: DollarSign, title: "Finance Astrology", desc: "Unlock wealth blocks and discover prosperous periods.", who: "Individuals with debt/losses", benefits: "Wealth accumulation, stability" },
  { id: 5, icon: Activity, title: "Health Astrology", desc: "Identify planetary causes for chronic issues and remedies.", who: "People facing recurring illness", benefits: "Vitality, preventive care" },
  { id: 6, icon: Users, title: "Child & Family", desc: "Resolve family disputes and child-related worries.", who: "Couples & parents", benefits: "Domestic peace, child's success" },
  { id: 7, icon: Globe, title: "Foreign Settlement", desc: "Clear visa hurdles and find success abroad.", who: "Students & working professionals", benefits: "Smooth immigration, global success" },
  { id: 8, icon: BookOpen, title: "Education Astrology", desc: "Select the perfect field of study based on planetary strengths.", who: "Students & Parents", benefits: "Academic excellence, focus" },
  { id: 9, icon: Home, title: "Vastu Consultation", desc: "Align your home or office energy for maximum prosperity.", who: "Homeowners & Businesses", benefits: "Positive energy, block removal" },
  { id: 10, icon: Hash, title: "Numerology", desc: "Discover lucky numbers, names, and dates for success.", who: "Anyone seeking alignment", benefits: "Luck enhancement, better decisions" },
  { id: 11, icon: Maximize, title: "Tarot Reading", desc: "Get immediate answers to specific, pressing life questions.", who: "Those needing quick clarity", benefits: "Instant guidance, peace of mind" },
  { id: 12, icon: Hand, title: "Palm Reading", desc: "Understand your life trajectory mapped in your hands.", who: "Individuals seeking self-knowledge", benefits: "Deep self-awareness, timing events" },
  { id: 13, icon: Diamond, title: "Gemstone Recommendation", desc: "Wear the right stone to amplify weak, positive planets.", who: "People facing constant delays", benefits: "Aura strengthening, obstacle removal" },
  { id: 14, icon: FileText, title: "Kundli Analysis", desc: "A comprehensive deep dive into your entire birth chart.", who: "Individuals needing a life roadmap", benefits: "Complete life clarity, dosha checks" },
  { id: 15, icon: Repeat, title: "Kundli Matching", desc: "Ensure marital compatibility before tying the knot.", who: "Families & prospective brides/grooms", benefits: "Divorce prevention, marital bliss" },
  { id: 16, icon: Flame, title: "Pooja & Remedies", desc: "Specific Vedic rituals to pacify angry or negative planetary influences.", who: "Individuals under severe doshas", benefits: "Karma balancing, immediate relief" },
];

const faqs = [
  { q: "How does astrology consultation work?", a: "Once you book a slot, our expert will analyze your birth chart (Kundli) based on your date, time, and place of birth. During the session (Video/Audio), they will answer your specific questions and provide actionable remedies." },
  { q: "How long does a consultation take?", a: "A standard consultation lasts for 30 minutes, which is usually sufficient for deep analysis and Q&A. Extended 60-minute sessions are available for highly complex issues." },
  { q: "Is online consultation available?", a: "Yes, 100% of our consultations can be done online via secure Video Call, Phone Call, or WhatsApp chat, giving you access to premium guidance from anywhere in the world." },
  { q: "What details are required?", a: "We require your exact Date of Birth, Time of Birth, and Place of Birth to generate a mathematically accurate Vedic birth chart." },
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  // SEO Schema
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "provider": {
      "@type": "Organization",
      "name": "Bajrang Astro"
    },
    "serviceType": "Vedic Astrology Consultations",
    "description": "Premium astrology guidance for career, marriage, health, and finance."
  };

  return (
    <>
      <Head>
        <title>Premium Astrology Services | Bajrang Astro</title>
        <meta name="description" content="Explore our premium Vedic astrology services for love, career, business, and health." />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Head>

      <div className="flex flex-col min-h-screen bg-[var(--color-brand-bg-primary)]">
        
        {/* HERO SECTION */}
        <section className="relative w-full pt-32 pb-24 overflow-hidden bg-gradient-to-b from-[var(--color-brand-bg-primary)] to-[var(--color-brand-bg-secondary)]">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.05]"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] mix-blend-luminosity"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 mb-6 text-[var(--color-brand-accent-gold)] px-4 py-1.5 rounded-full border border-[rgba(229,118,97,0.2)] bg-[rgba(229,118,97,0.05)] backdrop-blur-sm"
            >
              <Sparkles size={16} />
              <span className="text-xs font-semibold tracking-widest uppercase">Premium Astrology Services</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6 max-w-4xl mx-auto leading-tight"
            >
              Find the Right Guidance for Every <span className="text-gradient-gold">Life Challenge</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[var(--color-brand-text-secondary)] text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
            >
              Whether you're facing challenges in love, marriage, career, finance, business, health, family, or spiritual growth, Bajrang Astro provides personalized Vedic astrology guidance and highly practical remedies.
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
                <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp Now
              </button>
            </motion.div>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-secondary)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: (index % 4) * 0.1 }}
                  onClick={() => setSelectedService(service)}
                  className="glass-panel rounded-[28px] p-8 border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_0_15px_rgba(229,118,97,0.15)] flex flex-col group cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[rgba(229,118,97,0.1)] border border-[rgba(229,118,97,0.3)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(229,118,97,0.1)] group-hover:shadow-[0_0_25px_rgba(229,118,97,0.3)]">
                    <service.icon size={24} className="text-[var(--color-brand-accent-gold)]" />
                  </div>
                  
                  <h3 className="text-xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-3 group-hover:text-[var(--color-brand-accent-gold)] transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-[var(--color-brand-text-secondary)] mb-6 flex-grow leading-relaxed">
                    {service.desc}
                  </p>
                  
                  <div className="space-y-3 mb-8 pt-6 border-t border-[var(--color-brand-border)]">
                    <div>
                      <p className="text-[10px] font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-1">Perfect For</p>
                      <p className="text-xs text-[var(--color-brand-text-primary)]">{service.who}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-1">Expected Benefit</p>
                      <p className="text-xs text-[var(--color-brand-text-primary)]">{service.benefits}</p>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <button className="w-full py-3 rounded-xl border border-[var(--color-brand-border)] text-[var(--color-brand-text-primary)] text-sm font-semibold group-hover:bg-gradient-gold group-hover:text-white group-hover:border-transparent transition-all duration-300">
                      Read More
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* MODAL / EXPAND (AnimatePresence) */}
        <AnimatePresence>
          {selectedService && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 50 }} 
                animate={{ scale: 1, opacity: 1, y: 0 }} 
                exit={{ scale: 0.9, opacity: 0, y: 50 }} 
                className="w-full max-w-4xl max-h-[90vh] overflow-y-auto hide-scrollbar glass-panel rounded-[32px] border border-[var(--color-brand-accent-gold)] shadow-[0_30px_60px_rgba(229,118,97,0.2)] relative bg-[var(--color-brand-bg-primary)]"
              >
                <button 
                  onClick={() => setSelectedService(null)} 
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-[var(--color-brand-text-primary)] hover:bg-[var(--color-brand-accent-gold)] hover:text-white transition-colors z-20"
                >
                  <X size={20} />
                </button>
                
                <div className="p-8 md:p-12">
                  <div className="w-16 h-16 rounded-2xl bg-[rgba(229,118,97,0.1)] border border-[rgba(229,118,97,0.3)] flex items-center justify-center mb-6">
                    <selectedService.icon size={32} className="text-[var(--color-brand-accent-gold)]" />
                  </div>
                  <h2 className="text-3xl md:text-5xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">{selectedService.title}</h2>
                  <p className="text-lg text-[var(--color-brand-text-secondary)] mb-10 pb-10 border-b border-[var(--color-brand-border)]">
                    Deep cosmic analysis and actionable remedies to help you navigate {selectedService.title.toLowerCase()} with absolute confidence and clarity.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                    <div>
                      <h4 className="text-lg font-bold text-[var(--color-brand-accent-gold)] mb-4 flex items-center gap-2"><CheckCircle2 size={18}/> Common Problems Addressed</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3 text-sm text-[var(--color-brand-text-secondary)]"><div className="w-1.5 h-1.5 rounded-full bg-white mt-1.5"></div> Constant delays and unexpected obstacles</li>
                        <li className="flex items-start gap-3 text-sm text-[var(--color-brand-text-secondary)]"><div className="w-1.5 h-1.5 rounded-full bg-white mt-1.5"></div> Lack of clarity and severe decision paralysis</li>
                        <li className="flex items-start gap-3 text-sm text-[var(--color-brand-text-secondary)]"><div className="w-1.5 h-1.5 rounded-full bg-white mt-1.5"></div> Negative planetary periods (Mahadasha/Antardasha)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[var(--color-brand-accent-gold)] mb-4 flex items-center gap-2"><Sparkles size={18}/> How Astrology Helps</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3 text-sm text-[var(--color-brand-text-secondary)]"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-accent-gold)] mt-1.5"></div> Identifies the exact root cause in your birth chart</li>
                        <li className="flex items-start gap-3 text-sm text-[var(--color-brand-text-secondary)]"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-accent-gold)] mt-1.5"></div> Provides precise timing for favorable outcomes</li>
                        <li className="flex items-start gap-3 text-sm text-[var(--color-brand-text-secondary)]"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-accent-gold)] mt-1.5"></div> Recommends powerful, tested Vedic remedies</li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-[rgba(229,118,97,0.05)] border border-[rgba(229,118,97,0.2)] rounded-2xl p-8 mb-10 text-center">
                    <h3 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-4">Ready to Resolve Your Issues?</h3>
                    <p className="text-sm text-[var(--color-brand-text-secondary)] mb-6 max-w-lg mx-auto">Book a 1-on-1 confidential consultation to dive deep into your chart and discover tailored solutions.</p>
                    <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 mx-auto hover:shadow-[0_0_30px_rgba(229,118,97,0.4)] transition-shadow">
                      <Calendar size={18} /> Book {selectedService.title} Consultation
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* WHY CHOOSE US & PROCESS (Side by Side on Large screens, stacked on small) */}
        <section className="relative w-full py-24 bg-gradient-to-b from-[#0F172A] to-[#050816]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              {/* Why Choose Us */}
              <div>
                <h3 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-8">Why Choose Bajrang Astro</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Personalized Guidance", "Experienced Astrologers", "100% Accurate Analysis", 
                    "Practical Remedies", "Confidential Consultation", "Online & Offline Support"
                  ].map((feature, i) => (
                    <div key={i} className="glass-panel rounded-2xl p-4 border border-[var(--color-brand-border)] flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[rgba(229,118,97,0.1)] text-[var(--color-brand-accent-gold)] flex items-center justify-center shrink-0">
                        <CheckCircle2 size={16} />
                      </div>
                      <span className="text-sm font-semibold text-[var(--color-brand-text-primary)]">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation Process */}
              <div>
                <h3 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-8">How It Works</h3>
                <div className="space-y-6">
                  {[
                    { step: 1, title: "Choose Your Service", desc: "Select the specific life area you need guidance for." },
                    { step: 2, title: "Book Appointment", desc: "Pick a convenient time slot and securely book online." },
                    { step: 3, title: "Talk to Astrologer", desc: "Connect via Video, Phone, or WhatsApp for an in-depth session." },
                    { step: 4, title: "Receive Guidance", desc: "Get practical remedies and a clear cosmic roadmap." }
                  ].map((process, i) => (
                    <div key={i} className="flex gap-4 relative">
                      {i !== 3 && <div className="absolute left-6 top-14 bottom-[-24px] w-[1px] bg-[rgba(229,118,97,0.3)]"></div>}
                      <div className="w-12 h-12 rounded-full border-2 border-[var(--color-brand-accent-gold)] bg-[var(--color-brand-bg-primary)] text-[var(--color-brand-accent-gold)] flex items-center justify-center font-bold text-lg shrink-0 z-10 shadow-[0_0_15px_rgba(229,118,97,0.2)]">
                        {process.step}
                      </div>
                      <div className="pt-2 pb-6">
                        <h4 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-1">{process.title}</h4>
                        <p className="text-sm text-[var(--color-brand-text-secondary)]">{process.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="relative w-full py-24 bg-[var(--color-brand-bg-primary)]">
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
        <section className="relative w-full py-24 bg-gradient-to-t from-[#0F172A] to-[#050816]">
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
                  Book your consultation today and receive personalized guidance from our highly experienced Vedic astrologers.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-gradient-gold text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_10px_30px_rgba(229,118,97,0.4)] hover:-translate-y-1 transition-all duration-300">
                    <Calendar size={18} /> Book Consultation
                  </button>
                  <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/40 px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] hover:shadow-[0_5px_20px_rgba(37,211,102,0.2)] transition-all duration-300">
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
