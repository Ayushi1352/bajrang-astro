"use client";

import React, { use } from "react";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Sparkles, Phone, MessageCircle } from "lucide-react";
import Link from "next/link";

const formatTitle = (slug) => {
  return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

export default function ServiceDetail({ params }) {
  const unwrappedParams = use(params);
  const title = formatTitle(unwrappedParams.slug);

  return (
    <div className="min-h-screen bg-[var(--color-brand-bg-primary)]">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-brand-bg-secondary)] to-transparent opacity-50"></div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[var(--color-brand-border)] mb-8"
          >
            <Sparkles size={16} className="text-[var(--color-brand-accent-gold)]" />
            <span className="text-sm font-medium text-[var(--color-brand-text-primary)]">Premium Astrology Service</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-heading mb-6 text-[var(--color-brand-text-primary)]"
          >
            Expert Guidance for <br />
            <span className="text-gradient-gold">{title}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-[var(--color-brand-text-secondary)] mb-10 leading-relaxed"
          >
            Gain profound insights and actionable remedies to overcome obstacles and achieve success in {title.toLowerCase()} through authentic Vedic astrology.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/book" className="bg-gradient-gold text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(229,118,97,0.3)] transition-all">
              Book a Consultation
              <ArrowRight size={18} />
            </Link>
            <button className="glass-panel px-8 py-4 rounded-full font-semibold text-[var(--color-brand-text-primary)] flex items-center justify-center gap-2 hover:border-[var(--color-brand-accent-gold)] transition-colors">
              <MessageCircle size={18} className="text-[#25D366]" />
              Chat on WhatsApp
            </button>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-6">
                Why Consult Us for {title}?
              </h2>
              <p className="text-[var(--color-brand-text-secondary)] mb-8 leading-relaxed">
                Our approach to {title.toLowerCase()} is rooted in deep Vedic wisdom. We analyze the specific planetary alignments, doshas, and dasha periods in your birth chart to provide pin-point accurate predictions and powerful remedies.
              </p>
              <ul className="space-y-4">
                {[
                  "Detailed Birth Chart Analysis",
                  "Identification of Hidden Doshas",
                  "Timeline for Success & Challenges",
                  "Practical & Easy-to-do Remedies",
                  "Vastu Corrections & Gemstone Guidance"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-[var(--color-brand-accent-gold)] shrink-0 mt-0.5" size={20} />
                    <span className="text-[var(--color-brand-text-primary)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="glass-panel p-8 rounded-3xl border border-[var(--color-brand-border)]">
              <h3 className="text-2xl font-bold text-[var(--color-brand-text-primary)] mb-4">What to Expect</h3>
              <p className="text-[var(--color-brand-text-secondary)] mb-8">During your personalized consultation, you will receive complete clarity on your situation.</p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[rgba(229,118,97,0.1)] flex items-center justify-center shrink-0">
                    <span className="text-[var(--color-brand-accent-gold)] font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--color-brand-text-primary)] mb-1">Deep Analysis</h4>
                    <p className="text-sm text-[var(--color-brand-text-secondary)]">We examine your exact planetary positions causing the current circumstances.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[rgba(229,118,97,0.1)] flex items-center justify-center shrink-0">
                    <span className="text-[var(--color-brand-accent-gold)] font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--color-brand-text-primary)] mb-1">Clear Predictions</h4>
                    <p className="text-sm text-[var(--color-brand-text-secondary)]">Honest answers about timelines and outcomes—no sugarcoating.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[rgba(229,118,97,0.1)] flex items-center justify-center shrink-0">
                    <span className="text-[var(--color-brand-accent-gold)] font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--color-brand-text-primary)] mb-1">Remedial Measures</h4>
                    <p className="text-sm text-[var(--color-brand-text-secondary)]">Mantra, charity, gemstones, and Vastu fixes to attract positive energy.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
