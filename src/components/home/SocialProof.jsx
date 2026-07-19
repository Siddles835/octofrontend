import React from "react";
import { motion } from "framer-motion";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";

const testimonials = [
  {
    quote: "Octavian's AI score gave me something no bootcamp could: objective proof of my ability. I put it on my college application.",
    name: "Priya Sharma",
    role: "CS Student",
    badge: "Engineer",
    avatar: "PS",
    color: "#a78bfa",
  },
  {
    quote: "I shared my Octavian profile in a job interview. The recruiter was blown away by the skill radar. Got the offer.",
    name: "Alex Chen",
    role: "ML Engineer",
    badge: "Architect",
    avatar: "AC",
    color: "#60a5fa",
  },
  {
    quote: "The ranking is addictive. I've written better code in 3 months here than in 3 years of tutorials. My friends can't keep up.",
    name: "Jordan Mitchell",
    role: "Full-Stack Developer",
    badge: "Engineer",
    avatar: "JM",
    color: "#FF3131",
  },
];

const stats = [
  { value: "10", label: "Levels" },
  { value: "600+", label: "Problems" },
  { value: "80", label: "Topics" },
  { value: "10", label: "Capstone Projects" },
];

export default function SocialProof() {
  return (
    <section className="relative py-24 overflow-hidden">
      <AnimatedBackground particleCount={6} />
      {/* Stats bar */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.06]"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-surface-0 py-6 px-6 text-center"
            >
              <div className="font-display font-bold text-2xl text-white mb-1">{s.value}</div>
              <div className="text-xs text-white/30">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Testimonials */}
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-3">Early Access Stories</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Results that speak.</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className="glass-card rounded-2xl p-6 border border-white/[0.05] hover:border-white/10 transition-all"
            >
              <p className="text-sm text-white/55 leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold" style={{ background: `${t.color}20`, color: t.color }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-medium text-white/80">{t.name}</div>
                  <div className="text-xs text-white/30">{t.role}</div>
                </div>
                <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded-md" style={{ background: `${t.color}15`, color: t.color }}>
                  {t.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}