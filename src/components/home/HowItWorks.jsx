import React from "react";
import { motion } from "framer-motion";
import { Code2, Zap, BarChart3, Share2 } from "lucide-react";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";

const steps = [
  {
    number: "01",
    icon: Code2,
    title: "Learn by Building",
    description: "Tackle 600+ real AI & ML problems. Every level ends with a capstone project you own and ship.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    number: "02",
    icon: Zap,
    title: "Get AI-Scored",
    description: "Our engine scores correctness, efficiency, readability, and best practices — instantly. Your XP adapts to how well you code.",
    color: "text-red",
    bg: "bg-red/10",
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Track Growth",
    description: "Watch your skill radar evolve across six dimensions. See exactly where you excel and where to push harder.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    number: "04",
    icon: Share2,
    title: "Show It Off",
    description: "Rise through seven prestige tiers. Share your profile with friends, college, and employers. Let the numbers speak.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-24 overflow-hidden">
      <AnimatedBackground particleCount={6} />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">How It Works</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
            Four steps.<br />
            <span className="text-white/30">Infinite growth.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative"
              >
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 w-full h-px bg-gradient-to-r from-white/10 to-transparent z-10" style={{ width: "calc(100% - 64px)", left: "calc(50% + 28px)" }} />
                )}
                <div className="relative glass-card rounded-2xl p-6 h-full border border-white/[0.05] hover:border-white/10 transition-all duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${step.bg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${step.color}`} />
                    </div>
                    <span className="font-mono text-xs text-white/15 mt-2.5">{step.number}</span>
                  </div>
                  <h3 className="font-display font-semibold text-base text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-white/35 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}