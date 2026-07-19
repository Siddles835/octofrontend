import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/octavian/Navbar";
import Footer from "@/components/octavian/Footer";
import { Award, Star, Flame, Zap, Code2, Trophy, Shield, Lock, Crown, Target, Clock, Cpu, Sparkles } from "lucide-react";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";
import PageHeader from "@/components/octavian/PageHeader";

const rarities = ["All", "Common", "Rare", "Epic", "Legendary"];

const badges = [
  { name: "Python Pioneer", desc: "Complete Level 1: Python Foundations", icon: Code2, rarity: "Common", unlocked: true, color: "#60a5fa", holders: "Level 1" },
  { name: "Data Wrangler", desc: "Complete Level 5: Data Science", icon: Cpu, rarity: "Rare", unlocked: false, color: "#fbbf24", holders: "Level 5" },
  { name: "Neural Navigator", desc: "Complete Level 7: Deep Learning", icon: Sparkles, rarity: "Epic", unlocked: false, color: "#FF3131", holders: "Level 7" },
  { name: "Prompt Master", desc: "Complete Level 8: Generative AI", icon: Zap, rarity: "Epic", unlocked: false, color: "#a78bfa", holders: "Level 8" },
  { name: "AI Engineer", desc: "Complete Level 9: AI Engineering", icon: Cpu, rarity: "Epic", unlocked: false, color: "#a78bfa", holders: "Level 9" },
  { name: "Top 1%", desc: "Reach the global top 1%", icon: Crown, rarity: "Legendary", unlocked: false, color: "#FF3131", holders: "Rank" },
  { name: "Consistency Champion", desc: "Maintain a high AI score average", icon: Target, rarity: "Rare", unlocked: true, color: "#34d399", holders: "Skill" },
  { name: "30 Day Streak", desc: "30 consecutive active days", icon: Flame, rarity: "Rare", unlocked: true, color: "#fbbf24", holders: "Streak" },
  { name: "100 Day Streak", desc: "100 consecutive active days", icon: Flame, rarity: "Epic", unlocked: false, color: "#FF3131", holders: "Streak" },
  { name: "Speed Runner", desc: "Solve a Hard problem in under 5 min", icon: Zap, rarity: "Rare", unlocked: false, color: "#60a5fa", holders: "Skill" },
  { name: "Perfectionist", desc: "Score 100/100 on any problem", icon: Star, rarity: "Epic", unlocked: false, color: "#fbbf24", holders: "Skill" },
  { name: "The Legend", desc: "Reach Legend rank (48k+ XP)", icon: Trophy, rarity: "Legendary", unlocked: false, color: "#ffffff", holders: "Rank" },
  { name: "Bug Hunter", desc: "Pass 5 debugging challenges", icon: Shield, rarity: "Common", unlocked: true, color: "#34d399", holders: "Level 2" },
  { name: "Night Owl", desc: "Submit 20 solutions after midnight", icon: Clock, rarity: "Rare", unlocked: false, color: "#60a5fa", holders: "Fun" },
];

const rarityColors = {
  Common: { text: "text-white/40", bg: "bg-white/[0.05]", border: "border-white/[0.06]" },
  Rare: { text: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
  Epic: { text: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
  Legendary: { text: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/30" },
};

export default function Achievements() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? badges : badges.filter((b) => b.rarity === filter);

  return (
    <div className="min-h-screen bg-surface-0 text-foreground">
      <Navbar />

      <div className="pt-28 pb-16 relative overflow-hidden">
        <AnimatedBackground particleCount={12} />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <PageHeader
            eyebrow="Achievements"
            title={<>Badges that mean<br /><span className="text-white/25">something.</span></>}
            subtitle="Every badge is earned, not given. They live on your public profile and tell your story — to friends, college, and employers."
            graphic="achievements"
          />

          <div className="flex gap-2 mb-10 flex-wrap">
            {rarities.map((r) => {
              const rc = rarityColors[r] || {};
              return (
                <button
                  key={r}
                  onClick={() => setFilter(r)}
                  className={`px-3.5 py-1.5 text-sm rounded-lg font-medium transition-all border ${
                    filter === r
                      ? r === "All" ? "bg-white/10 text-white border-white/10" : `${rc.bg} ${rc.text} ${rc.border}`
                      : "text-white/30 border-transparent hover:text-white/50"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filtered.map((badge, i) => {
              const Icon = badge.icon;
              const rc = rarityColors[badge.rarity];
              return (
                <motion.div
                  key={badge.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(i * 0.04, 0.3) }}
                  whileHover={{ y: -4 }}
                  className={`relative rounded-2xl border p-4 transition-all duration-300 ${badge.unlocked ? `${rc.border}` : "border-white/[0.04] opacity-50"}`}
                  style={{ background: badge.unlocked ? `${badge.color}06` : "rgba(10,10,10,0.5)" }}
                >
                  {!badge.unlocked && (
                    <div className="absolute top-2.5 right-2.5">
                      <Lock className="w-3 h-3 text-white/20" />
                    </div>
                  )}
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3 mx-auto" style={{ background: badge.unlocked ? `${badge.color}15` : "rgba(255,255,255,0.04)", boxShadow: badge.unlocked ? `0 0 20px ${badge.color}20` : "none" }}>
                    <Icon className="w-5 h-5" style={{ color: badge.unlocked ? badge.color : "rgba(255,255,255,0.2)" }} />
                  </div>
                  <div className="text-center">
                    <div className={`font-medium text-xs mb-1 ${badge.unlocked ? "text-white/80" : "text-white/25"}`}>{badge.name}</div>
                    <div className="text-[10px] text-white/25 mb-2 leading-tight">{badge.desc}</div>
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${rc.bg} ${rc.text} border ${rc.border}`}>{badge.rarity}</span>
                    <div className="text-[9px] text-white/15 mt-1 font-mono">{badge.holders}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}