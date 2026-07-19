import React from "react";
import { motion } from "framer-motion";
import { Shield, Star, Gem, Crown, Flame, Sparkles, Hexagon, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";

const ranks = [
  { name: "Initiate", icon: Shield, color: "#94a3b8", glow: "rgba(148,163,184,0.15)", score: "0–5k" },
  { name: "Builder", icon: Hexagon, color: "#34d399", glow: "rgba(52,211,153,0.2)", score: "5k–12k" },
  { name: "Engineer", icon: Star, color: "#60a5fa", glow: "rgba(96,165,250,0.2)", score: "12k–22k" },
  { name: "Architect", icon: Gem, color: "#a78bfa", glow: "rgba(167,139,250,0.2)", score: "22k–32k" },
  { name: "Master", icon: Crown, color: "#fbbf24", glow: "rgba(251,191,36,0.25)", score: "32k–42k" },
  { name: "Elite", icon: Flame, color: "#FF3131", glow: "rgba(255,49,49,0.25)", score: "42k–48k" },
  { name: "Legend", icon: Sparkles, color: "#ffffff", glow: "rgba(255,255,255,0.2)", score: "48k+" },
];

export default function PrestigePreview() {
  return (
    <section className="relative py-24 overflow-hidden">
      <AnimatedBackground particleCount={6} />
      <div className="absolute inset-0 spotlight-center pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">Prestige System</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-5">
              Seven ranks.<br />
              <span className="text-white/30">One truth.</span>
            </h2>
            <p className="text-white/35 text-base leading-relaxed mb-8 max-w-sm">
              Your rank isn't self-reported. It's computed from real submissions. Every problem you solve and every project you ship refines your position.
            </p>
            <Link
              to="/rankings"
              className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors group"
            >
              View full leaderboard
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>

          <div className="relative">
            <div className="grid grid-cols-7 gap-2">
              {ranks.map((rank, i) => {
                const Icon = rank.icon;
                return (
                  <motion.div
                    key={rank.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    whileHover={{ y: -6, scale: 1.08 }}
                    className="relative group cursor-pointer"
                  >
                    <div
                      className="glass-card rounded-xl p-2.5 flex flex-col items-center gap-1.5 transition-all duration-300"
                      style={{ borderColor: `${rank.color}20` }}
                    >
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
                        style={{ background: `${rank.color}15`, boxShadow: `0 0 16px ${rank.glow}` }}
                      >
                        <Icon className="w-4 h-4" style={{ color: rank.color }} />
                      </div>
                      <span className="text-[9px] font-mono text-white/30 text-center leading-tight group-hover:text-white/60 transition-colors">
                        {rank.name}
                      </span>
                    </div>

                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 glass px-2 py-1 rounded-lg text-xs text-white/70 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                      {rank.score} XP
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="mt-4 relative h-1 bg-surface-2 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: "linear-gradient(90deg, #94a3b8, #34d399, #60a5fa, #a78bfa, #fbbf24, #FF3131, #ffffff)" }}
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
              />
            </div>
            <div className="flex justify-between mt-1.5 text-[10px] font-mono text-white/20">
              <span>Initiate</span>
              <span>Legend</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}