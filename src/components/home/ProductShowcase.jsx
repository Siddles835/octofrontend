import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Zap, Trophy, ChevronRight } from "lucide-react";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";
import ChallengePreview from "@/components/home/ChallengePreview";

const tabs = [
  {
    id: "challenge",
    label: "Challenge",
    icon: Code2,
    preview: <ChallengePreview />,
  },
  {
    id: "score",
    label: "AI Score",
    icon: Zap,
    preview: (
      <div className="relative w-full h-full overflow-hidden rounded-xl">
        <div className="absolute inset-0 bg-surface-1 rounded-xl p-5">
          <div className="text-xs font-mono text-white/30 mb-4">AI Evaluation · v3.1</div>
          <div className="space-y-3">
            {[
              { label: "Correctness", score: 100, color: "bg-emerald-500" },
              { label: "Efficiency", score: 82, color: "bg-red" },
              { label: "Readability", score: 91, color: "bg-blue-500" },
              { label: "Best Practices", score: 76, color: "bg-amber-500" },
            ].map((m, i) => (
              <div key={m.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-white/50">{m.label}</span>
                  <span className="font-mono text-white/70">{m.score}</span>
                </div>
                <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${m.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${m.score}%` }}
                    transition={{ delay: i * 0.15 + 0.3, duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between pt-4 border-t border-white/[0.05]">
            <div>
              <div className="font-mono text-2xl font-bold text-white">87</div>
              <div className="text-xs text-white/30">AI Score</div>
            </div>
            <div className="text-right">
              <div className="font-mono text-2xl font-bold text-red">+217</div>
              <div className="text-xs text-white/30">XP earned · 250 × 0.87</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "rank",
    label: "Rank Up",
    icon: Trophy,
    preview: (
      <div className="relative w-full h-full overflow-hidden rounded-xl">
        <div className="absolute inset-0 bg-surface-1 rounded-xl p-5 flex flex-col items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mb-4 glow-red"
          >
            <Trophy className="w-9 h-9 text-white" />
          </motion.div>
          <div className="text-white font-display font-bold text-xl mb-1">Architect</div>
          <div className="font-mono text-xs text-white/30 mb-4">28,100 XP · Rank #3</div>
          <div className="w-full bg-surface-3 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
              initial={{ width: "60%" }}
              animate={{ width: "70%" }}
              transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between w-full mt-1.5 text-xs font-mono text-white/20">
            <span>28,000</span>
            <span>40,000 → Master</span>
          </div>
        </div>
      </div>
    ),
  },
];

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState("challenge");
  const active = tabs.find((t) => t.id === activeTab);

  return (
    <section className="relative py-28 overflow-hidden">
      <AnimatedBackground particleCount={6} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(255,49,49,0.05) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">The Platform</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Built for performance.
          </h2>
          <p className="text-white/35 text-lg max-w-md mx-auto">
            Not a course. An operating system for your growth.
          </p>
        </motion.div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex gap-1 p-1 glass rounded-xl border border-white/[0.06]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id ? "text-white" : "text-white/35 hover:text-white/60"
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div layoutId="showcase-tab" className="absolute inset-0 bg-white/[0.08] rounded-lg" />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/[0.08] to-transparent" />
          <div className="relative rounded-2xl border border-white/[0.06] overflow-hidden" style={{ background: "rgba(10,10,10,0.8)" }}>
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.05]">
              <div className="w-2 h-2 rounded-full bg-red/50" />
              <div className="w-2 h-2 rounded-full bg-white/10" />
              <div className="w-2 h-2 rounded-full bg-white/10" />
              <div className="flex-1" />
              <div className="flex gap-1">
                {tabs.map((t) => (
                  <div key={t.id} className={`w-1.5 h-1.5 rounded-full transition-colors ${t.id === activeTab ? "bg-red" : "bg-white/10"}`} />
                ))}
              </div>
            </div>
            <div className="h-96 p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="h-full"
                >
                  {active.preview}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-2/3 h-16 bg-red/10 blur-3xl rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}