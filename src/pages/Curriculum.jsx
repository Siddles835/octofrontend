import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/octavian/Navbar";
import Footer from "@/components/octavian/Footer";
import LevelCard from "@/components/curriculum/LevelCard";
import { curriculumLevels, totalProblems, totalXP, prestigeRanks, prestigeBadges, completionRequirements } from "@/components/curriculum/curriculumData";
import { Shield, Hexagon, Star, Gem, Crown, Flame, Sparkles, CheckCircle2, Lock, Award } from "lucide-react";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";
import PageHeader from "@/components/octavian/PageHeader";

const rankIcons = [Shield, Hexagon, Star, Gem, Crown, Flame, Sparkles];

const summaryStats = [
  { value: "10", label: "Levels" },
  { value: "80", label: "Topics" },
  { value: `${totalProblems}+`, label: "Problems" },
  { value: "10", label: "Capstone Projects" },
];

export default function Curriculum() {
  return (
    <div className="min-h-screen bg-surface-0 text-foreground">
      <Navbar />

      <div className="pt-28 pb-16 relative overflow-hidden">
        <AnimatedBackground particleCount={12} />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          {/* Header */}
          <PageHeader
            eyebrow="Curriculum"
            title={<>From Python<br /><span className="text-white/25">to production AI.</span></>}
            subtitle="A project-centered path from your first line of Python to shipping real AI products. Not lessons — builds. Every level ends with a capstone you own."
            graphic="curriculum"
            subtitleWidth="max-w-lg"
          />

          {/* Summary stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.06] mb-14"
          >
            {summaryStats.map((s) => (
              <div key={s.label} className="bg-surface-0 py-5 px-4 text-center">
                <div className="font-display font-bold text-2xl text-white">{s.value}</div>
                <div className="text-xs text-white/30">{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {curriculumLevels.map((level, i) => (
              <LevelCard key={level.level} level={level} index={i} />
            ))}
          </div>

          {/* Prestige Layer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <div className="text-center mb-10">
              <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-3">The Prestige Layer</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
                This is what makes Octavian different.
              </h2>
              <p className="text-white/35 max-w-md mx-auto">
                Every level unlocks rank, badges, and eligibility. You don't just watch content — you earn your way forward.
              </p>
            </div>

            {/* Ranks */}
            <div className="glass-card rounded-2xl border border-white/[0.06] p-6 mb-6">
              <h3 className="text-sm font-medium text-white/50 mb-5">Seven Ranks · {totalXP.toLocaleString()} XP total</h3>
              <div className="grid grid-cols-7 gap-2">
                {prestigeRanks.map((rank, i) => {
                  const Icon = rankIcons[i];
                  return (
                    <div key={rank.name} className="flex flex-col items-center gap-1.5 text-center">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${rank.color}15` }}>
                        <Icon className="w-4 h-4" style={{ color: rank.color }} />
                      </div>
                      <span className="text-[10px] font-mono text-white/50">{rank.name}</span>
                      <span className="text-[9px] font-mono text-white/20">
                        {rank.max === Infinity ? `${(rank.min / 1000)}k+` : `${(rank.min / 1000)}–${(rank.max / 1000)}k`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Badges + Requirements */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl border border-white/[0.06] p-6">
                <h3 className="text-sm font-medium text-white/50 mb-4 flex items-center gap-2">
                  <Award className="w-4 h-4 text-red" /> Earnable Badges
                </h3>
                <div className="flex flex-wrap gap-2">
                  {prestigeBadges.map((b) => (
                    <span key={b} className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/50">
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-2xl border border-white/[0.06] p-6">
                <h3 className="text-sm font-medium text-white/50 mb-4 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-red" /> Level Completion Requires
                </h3>
                <div className="space-y-2.5">
                  {completionRequirements.map((r) => (
                    <div key={r} className="flex items-center gap-2.5 text-sm text-white/50">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}