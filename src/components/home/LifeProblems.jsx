"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Heart, 
  Clock, 
  TrendingUp, 
  Briefcase, 
  DollarSign, 
  Activity, 
  Users, 
  GraduationCap, 
  Globe, 
  Scale, 
  Home, 
  Brain,
  ArrowRight,
  X,
  CheckCircle2,
  Calendar,
  MessageCircle
} from "lucide-react";

const problems = [
  {
    id: 1,
    title: "Love & Relationship",
    description: "Navigate relationship challenges and find true emotional compatibility.",
    icon: Heart,
    color: "#F43F5E",
    details: {
      challenges: ["Frequent misunderstandings", "Breakups or separation anxiety", "Finding the right partner"],
      howItHelps: "Analyzes Venus placement and 7th house to reveal deep compatibility and timing for love.",
      remedies: ["Specific mantras for Venus", "Donation recommendations", "Fasting on specific days"],
      benefits: "Clarity on partner choice, timing of marriage, and remedies for existing conflicts."
    }
  },
  {
    id: 2,
    title: "Marriage Delays",
    description: "Understand planetary blockages causing delays and find timely solutions.",
    icon: Clock,
    color: "#D4AF37",
    details: {
      challenges: ["Unexplained delays in fixing marriage", "Manglik dosha concerns", "Repeated rejections"],
      howItHelps: "Identifies Doshas (like Manglik or Nadi) and assesses Jupiter/Venus transits for accurate timing.",
      remedies: ["Kumbh Vivah (if required)", "Worship of specific deities", "Wearing compatible gemstones"],
      benefits: "Removes unseen astrological blockages and aligns cosmic energies for a harmonious union."
    }
  },
  {
    id: 3,
    title: "Career Growth",
    description: "Overcome stagnation and unlock your true professional potential.",
    icon: TrendingUp,
    color: "#3B82F6",
    details: {
      challenges: ["Lack of promotions", "Job dissatisfaction", "Confusion in career path"],
      howItHelps: "Studies the 10th house and Saturn's position to recommend the most suitable profession.",
      remedies: ["Strengthening the Sun", "Ruby gemstone recommendation", "Specific career yantras"],
      benefits: "Career clarity, right timing for job switch, and strategies for workplace success."
    }
  },
  {
    id: 4,
    title: "Business Success",
    description: "Choose the right venture and timing for maximum profitability.",
    icon: Briefcase,
    color: "#8B5CF6",
    details: {
      challenges: ["Continuous losses", "Partnership disputes", "Obstacles in expansion"],
      howItHelps: "Evaluates the 7th and 11th houses to determine business acumen and profitable periods.",
      remedies: ["Establishing Vyapar Vridhi Yantra", "Mercury-strengthening rituals", "Auspicious timing for launches"],
      benefits: "Maximized profits, smooth partnerships, and risk mitigation through astrological foresight."
    }
  },
  {
    id: 5,
    title: "Financial Stability",
    description: "Remove wealth blockages and attract long-term abundance.",
    icon: DollarSign,
    color: "#10B981",
    details: {
      challenges: ["Inability to save money", "Sudden financial losses", "Debt accumulation"],
      howItHelps: "Analyzes the 2nd (wealth) and 11th (gains) houses to find sources of financial leakage.",
      remedies: ["Lakshmi Kubera Pooja", "Wearing Emerald or Yellow Sapphire", "Vastu corrections for wealth"],
      benefits: "Debt clearance, multiple income streams, and sustained financial growth."
    }
  },
  {
    id: 6,
    title: "Health & Wellness",
    description: "Identify cosmic triggers for health issues and promote holistic healing.",
    icon: Activity,
    color: "#F59E0B",
    details: {
      challenges: ["Chronic undocumented illnesses", "Mental anxiety", "Frequent accidents"],
      howItHelps: "Medical astrology examines the 6th house to foresee and mitigate health vulnerabilities.",
      remedies: ["Mahamrityunjaya Mantra chanting", "Donating specific grains", "Strengthening the Moon"],
      benefits: "Preventative insights, faster recovery times, and enhanced mental peace."
    }
  },
  {
    id: 7,
    title: "Family Harmony",
    description: "Resolve ancestral doshas and restore peace within the household.",
    icon: Users,
    color: "#EC4899",
    details: {
      challenges: ["Constant family disputes", "Property conflicts", "Generational trauma"],
      howItHelps: "Checks the 4th house (domestic peace) and Pitra Dosha to uncover root causes of discord.",
      remedies: ["Pitra Shanti Pooja", "Vastu adjustments", "Specific fasts for family peace"],
      benefits: "Restored relationships, peaceful home environment, and resolution of property disputes."
    }
  },
  {
    id: 8,
    title: "Child & Education",
    description: "Ensure a bright academic future and overcome progeny-related worries.",
    icon: GraduationCap,
    color: "#06B6D4",
    details: {
      challenges: ["Lack of concentration", "Progeny issues", "Confusion regarding higher studies"],
      howItHelps: "Studies the 5th house for intellect, children, and academic success.",
      remedies: ["Saraswati Pooja for students", "Jupiter strengthening remedies", "Santana Gopala Mantra"],
      benefits: "Academic excellence, career clarity for children, and removal of progeny blockages."
    }
  },
  {
    id: 9,
    title: "Foreign Settlement",
    description: "Navigate visa issues and find the right timing for overseas relocation.",
    icon: Globe,
    color: "#6366F1",
    details: {
      challenges: ["Visa rejections", "Struggles in foreign land", "Homesickness vs Opportunity"],
      howItHelps: "Analyzes the 9th and 12th houses to determine yoga for successful foreign settlement.",
      remedies: ["Rahu-Ketu pacification", "Specific gemstone for travel", "Donations on Saturdays"],
      benefits: "Smooth visa processing, successful integration abroad, and career growth overseas."
    }
  },
  {
    id: 10,
    title: "Legal & Court Matters",
    description: "Gain astrological insights to overcome litigations and legal troubles.",
    icon: Scale,
    color: "#64748B",
    details: {
      challenges: ["Prolonged court cases", "False allegations", "Business litigations"],
      howItHelps: "Examines the 6th house (enemies/litigation) and Saturn's influence on current dashas.",
      remedies: ["Baglamukhi Pooja", "Saturn pacification", "Wearing specific protective yantras"],
      benefits: "Favorable verdicts, out-of-court settlements, and protection from hidden enemies."
    }
  },
  {
    id: 11,
    title: "Property & Home",
    description: "Find the auspicious time to buy property or resolve real estate disputes.",
    icon: Home,
    color: "#14B8A6",
    details: {
      challenges: ["Delays in buying home", "Vastu doshas", "Loss in real estate investments"],
      howItHelps: "Evaluates the 4th house and Mars to determine property acquisition and Vastu alignment.",
      remedies: ["Mars strengthening", "Vastu pyramids", "Auspicious Griha Pravesh timing"],
      benefits: "Profitable real estate investments, smooth property transactions, and a positive home environment."
    }
  },
  {
    id: 12,
    title: "Mental Peace",
    description: "Overcome anxiety, depression, and embark on a spiritual journey.",
    icon: Brain,
    color: "#A855F7",
    details: {
      challenges: ["Overthinking", "Depression", "Feeling disconnected from life purpose"],
      howItHelps: "Studies the Moon (mind) and 8th/12th houses (spirituality) to bring emotional balance.",
      remedies: ["Meditation techniques", "Moon-strengthening rituals", "Spiritual retreats guidance"],
      benefits: "Inner calm, emotional resilience, and a deeper understanding of your karmic path."
    }
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function LifeProblems() {
  const [selectedProblem, setSelectedProblem] = useState(null);

  return (
    <section className="relative w-full py-24 overflow-hidden bg-gradient-to-b from-[#0a0f25] to-[#050816]">
      
      {/* Cosmic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[var(--color-brand-accent-gold)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.08]"></div>
        <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-[var(--color-brand-accent-purple)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.08]"></div>
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full bg-[var(--color-brand-accent-gold)]"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{ opacity: [0, 0.4, 0], y: [0, -30, 0] }}
            transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, ease: "easeInOut" }}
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
            <span className="text-xs font-semibold tracking-widest uppercase">Trusted Guidance for Every Stage of Life</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--color-brand-text-primary)]"
          >
            How Can We <span className="text-gradient-gold">Help You Today?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-brand-text-secondary)] text-lg"
          >
            Our experienced Vedic astrologers provide personalized guidance and practical remedies for every important area of life.
          </motion.p>
        </div>

        {/* Problems Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {problems.map((problem) => (
            <motion.div
              key={problem.id}
              variants={itemVariants}
              onClick={() => setSelectedProblem(problem)}
              className="group cursor-pointer h-full glass-panel rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4),inset_0_0_15px_rgba(229,118,97,0.15)] border border-[var(--color-brand-border)] hover:border-[var(--color-brand-accent-gold)] flex flex-col relative overflow-hidden"
            >
              {/* Subtle background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-accent-gold)] to-[var(--color-brand-accent-purple)] opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300"></div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-full border border-[var(--color-brand-border)] flex items-center justify-center mb-5 group-hover:bg-[rgba(229,118,97,0.1)] group-hover:border-[var(--color-brand-accent-gold)] transition-all duration-300">
                <problem.icon 
                  size={22} 
                  className="text-[var(--color-brand-text-secondary)] group-hover:text-[var(--color-brand-accent-gold)] transition-colors duration-300" 
                  style={{ color: problem.color }}
                  strokeWidth={1.5}
                />
              </div>

              {/* Content */}
              <h3 className="text-xl font-heading font-bold text-[var(--color-brand-text-primary)] mb-3 group-hover:text-gradient-gold transition-colors duration-300">
                {problem.title}
              </h3>
              <p className="text-sm text-[var(--color-brand-text-secondary)] mb-6 flex-grow leading-relaxed">
                {problem.description}
              </p>

              {/* Fake Button */}
              <div className="mt-auto flex items-center gap-2 text-xs font-semibold text-[var(--color-brand-text-secondary)] group-hover:text-[var(--color-brand-accent-gold)] transition-colors duration-300">
                <span>Explore Solution</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Trust Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full glass-panel rounded-full py-4 px-6 md:px-12 border border-[rgba(255,255,255,0.08)] flex flex-wrap justify-center md:justify-between items-center gap-4 text-sm font-medium text-[var(--color-brand-text-secondary)]"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-[var(--color-brand-accent-gold)]" />
            <span>20+ Years Experience</span>
          </div>
          <div className="hidden md:block w-1 h-1 rounded-full bg-black/20"></div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-[var(--color-brand-accent-gold)]" />
            <span>Confidential Guidance</span>
          </div>
          <div className="hidden md:block w-1 h-1 rounded-full bg-black/20"></div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-[var(--color-brand-accent-gold)]" />
            <span>Personalized Consultation</span>
          </div>
          <div className="hidden md:block w-1 h-1 rounded-full bg-black/20"></div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-[var(--color-brand-accent-gold)]" />
            <span>Authentic Vedic Astrology</span>
          </div>
        </motion.div>

      </div>

      {/* Modal / Expansion Panel */}
      <AnimatePresence>
        {selectedProblem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 pt-16 pb-4 md:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProblem(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-2xl bg-[var(--color-brand-bg-secondary)] border border-[var(--color-brand-accent-gold)] rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden max-h-full flex flex-col"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-gold"></div>
              
              {/* Header */}
              <div className="p-6 md:p-8 flex justify-between items-start border-b border-[var(--color-brand-border)] bg-[rgba(0,0,0,0.2)]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-[var(--color-brand-accent-gold)] bg-[rgba(229,118,97,0.1)] flex items-center justify-center">
                    <selectedProblem.icon size={24} className="text-[var(--color-brand-accent-gold)]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-[var(--color-brand-text-primary)]">{selectedProblem.title}</h3>
                    <p className="text-sm text-[var(--color-brand-text-secondary)]">Solution & Guidance Overview</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedProblem(null)}
                  className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-text-primary)] transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-grow">
                
                {/* Challenges */}
                <div>
                  <h4 className="text-sm font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-accent-gold)]"></div> Common Challenges
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-4">
                    {selectedProblem.details.challenges.map((challenge, idx) => (
                      <li key={idx} className="text-sm text-[var(--color-brand-text-secondary)] flex items-start gap-2">
                        <span className="text-[var(--color-brand-accent-gold)] mt-1">•</span> {challenge}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* How it helps */}
                <div>
                  <h4 className="text-sm font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-accent-gold)]"></div> How Vedic Astrology Helps
                  </h4>
                  <p className="text-sm text-[var(--color-brand-text-primary)] bg-[rgba(255,255,255,0.03)] p-4 rounded-xl border border-[var(--color-brand-border)] leading-relaxed">
                    {selectedProblem.details.howItHelps}
                  </p>
                </div>

                {/* Remedies & Benefits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-3 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-accent-gold)]"></div> Suggested Remedies
                    </h4>
                    <ul className="space-y-2">
                      {selectedProblem.details.remedies.map((remedy, idx) => (
                        <li key={idx} className="text-sm text-[var(--color-brand-text-secondary)] flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-[var(--color-brand-accent-gold)] shrink-0" />
                          <span>{remedy}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[var(--color-brand-accent-gold)] uppercase tracking-wider mb-3 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-accent-gold)]"></div> Benefits
                    </h4>
                    <p className="text-sm text-[var(--color-brand-text-secondary)] leading-relaxed">
                      {selectedProblem.details.benefits}
                    </p>
                  </div>
                </div>

              </div>

              {/* Footer CTAs */}
              <div className="p-6 md:p-8 border-t border-[var(--color-brand-border)] bg-[var(--color-brand-bg-secondary)] flex flex-col sm:flex-row gap-4 justify-end">
                <button className="glass-panel text-[var(--color-brand-text-primary)] border border-[#25D366]/30 px-6 py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#25D366]/10 hover:border-[#25D366] transition-all duration-300 w-full sm:w-auto">
                  <MessageCircle size={16} className="text-[#25D366]" /> WhatsApp Now
                </button>
                <button className="bg-gradient-gold text-white px-6 py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_5px_15px_rgba(229,118,97,0.3)] hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto">
                  <Calendar size={16} /> Book Consultation
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
