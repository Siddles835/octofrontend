import React from "react";
import { motion } from "framer-motion";
import { Crown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";

const top = [
  { rank: 1, name: "Aisha Rahman", handle: "@aisha_r", badge: "Master", score: 38500, change: "+3", avatar: "AR", color: "#FF3131" },
  { rank: 2, name: "Marcus Chen", handle: "@mchen_dev", badge: "Master", score: 35100, change: "+1", avatar: "MC", color: "#a78bfa" },
  { rank: 3, name: "Yuki Tanaka", handle: "@yukidev", badge: "Architect", score: 31420, change: "+5", avatar: "YT", color: "#fbbf24" },
  { rank: 4, name: "Priya Sharma", handle: "@priya_s", badge: "Architect", score: 28900, change: "-1", avatar: "PS", color: "#34d399" },
  { rank: 5, name: "Jordan Lee", handle: "@jordan_l", badge: "Architect", score: 26540, change: "+2", avatar: "JL", color: "#60a5fa" },
];

export default function LeaderboardPreview() {
  return (
    <section className="relative py-24 overflow-hidden">
      <AnimatedBackground particleCount={6} />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/[0.06] to-transparent" />
            <div className="relative rounded-2xl border border-white/[0.06] overflow-hidden" style={{ background: "rgba(10,10,10,0.9)" }}>
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.05]">
                <div className="w-1.5 h-1.5 rounded-full bg-red animate-pulse" />
                <span className="text-xs font-mono text-white/30">global_leaderboard.live</span>
              </div>

              <div className="divide-y divide-white/[0.04]">
                {top.map((user, i) => (
                  <motion.div
                    key={user.rank}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.025] transition-colors group"
                  >
                    <span className="w-5 text-xs font-mono text-white/20 text-right flex-shrink-0">
                      {user.rank === 1 ? <Crown className="w-3.5 h-3.5 text-red inline" /> : user.rank}
                    </span>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: `${user.color}25`, color: user.color }}>
                      {user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-white/80 truncate">{user.name}</div>
                      <div className="text-[10px] font-mono text-white/25">{user.handle}</div>
                    </div>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.05] text-white/35 hidden sm:inline">
                      {user.badge}
                    </span>
                    <span className="font-mono text-xs text-white/60 w-14 text-right flex-shrink-0">{user.score.toLocaleString()}</span>
                    <span className={`font-mono text-[10px] w-8 text-right flex-shrink-0 ${user.change.startsWith("+") ? "text-emerald-400" : "text-red"}`}>
                      {user.change}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-1/2 h-10 bg-red/10 blur-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">Global Rankings</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-5">
              Compete globally.<br />
              <span className="text-white/30">Rank honestly.</span>
            </h2>
            <p className="text-white/35 text-base leading-relaxed mb-8 max-w-sm">
              Every developer on Octavian is ranked by real performance. No self-reported skills. Just code. Be among the first to claim your spot.
            </p>
            <Link
              to="/rankings"
              className="inline-flex items-center gap-2 px-4 py-2.5 glass border border-white/[0.08] text-white/60 hover:text-white text-sm font-medium rounded-xl transition-all duration-200 group"
            >
              View full rankings
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}