import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/octavian/Navbar";
import Footer from "@/components/octavian/Footer";
import { Crown, TrendingUp, TrendingDown, Shield, Hexagon, Star, Gem, Flame, Sparkles, Minus } from "lucide-react";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";
import PageHeader from "@/components/octavian/PageHeader";

const rankTiers = [
  { name: "Initiate", icon: Shield, color: "#94a3b8", pct: "0–5k" },
  { name: "Builder", icon: Hexagon, color: "#34d399", pct: "5–12k" },
  { name: "Engineer", icon: Star, color: "#60a5fa", pct: "12–22k" },
  { name: "Architect", icon: Gem, color: "#a78bfa", pct: "22–32k" },
  { name: "Master", icon: Crown, color: "#fbbf24", pct: "32–42k" },
  { name: "Elite", icon: Flame, color: "#FF3131", pct: "42–48k" },
  { name: "Legend", icon: Sparkles, color: "#ffffff", pct: "48k+" },
];

const categories = ["Overall", "Algorithms", "ML Models", "Data", "Speed"];

const leaderboard = [
  { rank: 1, name: "Aisha Rahman", handle: "@aisha_r", tier: "Master", score: 38500, delta: "+3", country: "🇸🇬", avatar: "AR", color: "#FF3131" },
  { rank: 2, name: "Marcus Chen", handle: "@mchen_dev", tier: "Master", score: 35100, delta: "+1", country: "🇺🇸", avatar: "MC", color: "#a78bfa" },
  { rank: 3, name: "Yuki Tanaka", handle: "@yukidev", tier: "Architect", score: 31420, delta: "+5", country: "🇯🇵", avatar: "YT", color: "#fbbf24" },
  { rank: 4, name: "Priya Sharma", handle: "@priya_s", tier: "Architect", score: 28900, delta: "-1", country: "🇮🇳", avatar: "PS", color: "#34d399" },
  { rank: 5, name: "Jordan Lee", handle: "@jordan_l", tier: "Architect", score: 26540, delta: "+2", country: "🇬🇧", avatar: "JL", color: "#60a5fa" },
  { rank: 6, name: "Nina Volkova", handle: "@nina_v", tier: "Architect", score: 24800, delta: "0", country: "🇩🇪", avatar: "NV", color: "#FF3131" },
  { rank: 7, name: "David Park", handle: "@dpark", tier: "Engineer", score: 19800, delta: "+4", country: "🇰🇷", avatar: "DP", color: "#a78bfa" },
  { rank: 8, name: "Elena Vasquez", handle: "@elenav", tier: "Engineer", score: 17420, delta: "-2", country: "🇲🇽", avatar: "EV", color: "#34d399" },
  { rank: 9, name: "Omar Hassan", handle: "@omarh", tier: "Engineer", score: 15600, delta: "+6", country: "🇦🇪", avatar: "OH", color: "#fbbf24" },
  { rank: 10, name: "Sofia Rossi", handle: "@sofiar", tier: "Builder", score: 9800, delta: "+1", country: "🇮🇹", avatar: "SR", color: "#60a5fa" },
];

function DeltaBadge({ delta }) {
  if (delta === "0") return <Minus className="w-3 h-3 text-white/20" />;
  const up = delta.startsWith("+");
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <div className={`flex items-center gap-0.5 font-mono text-[10px] ${up ? "text-emerald-400" : "text-red"}`}>
      <Icon className="w-3 h-3" />
      {delta}
    </div>
  );
}

export default function Rankings() {
  const [category, setCategory] = useState("Overall");

  return (
    <div className="min-h-screen bg-surface-0 text-foreground">
      <Navbar />

      <div className="pt-28 pb-16 relative overflow-hidden">
        <AnimatedBackground particleCount={12} />
        <div className="relative z-10 max-w-6xl mx-auto px-6">

          {/* Header */}
          <PageHeader
            eyebrow="Global Rankings"
            title={<>The hierarchy<br /><span className="text-white/25">of performance.</span></>}
            subtitle="Live rankings updated after every submission. No politics. No seniority. Just code. Be among the first to claim your rank."
            graphic="rankings"
          />

          {/* Rank tiers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl border border-white/[0.06] p-6 mb-10"
          >
            <h3 className="text-sm font-medium text-white/50 mb-5">Rank Tiers · XP Thresholds</h3>
            <div className="grid grid-cols-7 gap-2">
              {rankTiers.map((t, i) => {
                const Icon = t.icon;
                return (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex flex-col items-center gap-1.5 text-center"
                  >
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${t.color}15` }}>
                      <Icon className="w-4 h-4" style={{ color: t.color }} />
                    </div>
                    <span className="text-[10px] font-mono text-white/50">{t.name}</span>
                    <span className="text-[9px] font-mono text-white/25">{t.pct}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Category tabs + leaderboard */}
          <div className="flex gap-1 mb-6 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 text-sm rounded-lg font-medium transition-all whitespace-nowrap flex-shrink-0 ${
                  category === cat ? "bg-white/10 text-white" : "text-white/35 hover:text-white/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/[0.06] overflow-hidden"
            style={{ background: "rgba(10,10,10,0.8)" }}
          >
            <div className="grid grid-cols-[40px_1fr_70px_60px] sm:grid-cols-[40px_1fr_100px_90px_70px_50px] px-4 py-2.5 border-b border-white/[0.05] text-[10px] font-mono text-white/25 uppercase tracking-widest">
              <span>#</span>
              <span>Developer</span>
              <span className="hidden sm:block">Tier</span>
              <span>Score</span>
              <span className="hidden sm:block">Change</span>
              <span></span>
            </div>

            {leaderboard.map((user, i) => (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="grid grid-cols-[40px_1fr_70px_60px] sm:grid-cols-[40px_1fr_100px_90px_70px_50px] px-4 py-3 hover:bg-white/[0.025] transition-colors border-b border-white/[0.03] last:border-0 items-center"
              >
                <span className="text-sm font-mono text-white/30">
                  {user.rank <= 3 ? (
                    <Crown className="w-3.5 h-3.5 inline" style={{ color: user.rank === 1 ? "#FF3131" : user.rank === 2 ? "#94a3b8" : "#fbbf24" }} />
                  ) : user.rank}
                </span>

                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: `${user.color}20`, color: user.color }}>
                    {user.avatar}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white/80 truncate">{user.name}</div>
                    <div className="text-[10px] font-mono text-white/25 flex items-center gap-1">
                      <span>{user.country}</span>
                      <span>{user.handle}</span>
                    </div>
                  </div>
                </div>

                <span className="text-xs font-mono text-white/35 hidden sm:block">{user.tier}</span>
                <span className="font-mono font-medium text-white/70 text-sm">{user.score.toLocaleString()}</span>
                <div className="hidden sm:block"><DeltaBadge delta={user.delta} /></div>
                <div />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}