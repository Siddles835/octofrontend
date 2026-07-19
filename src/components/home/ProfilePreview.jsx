import React from "react";
import { motion } from "framer-motion";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import { ArrowRight, Award } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";

const skillData = [
  { skill: "Algorithms", value: 88 },
  { skill: "ML Models", value: 74 },
  { skill: "Data", value: 91 },
  { skill: "Testing", value: 68 },
  { skill: "Performance", value: 82 },
  { skill: "Practices", value: 71 },
];

export default function ProfilePreview() {
  return (
    <section className="relative py-24 overflow-hidden">
      <AnimatedBackground particleCount={6} />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">Developer Profile</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-5">
              Your skills,<br />
              <span className="text-white/30">visualized.</span>
            </h2>
            <p className="text-white/35 text-base leading-relaxed mb-8 max-w-sm">
              Every challenge refines your radar. Share your profile with friends, college admissions, and employers — it tells more than any resume ever could.
            </p>
            <Link
              to="/profiles"
              className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors group"
            >
              See example profiles
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/[0.06] to-transparent" />
            <div className="relative rounded-2xl border border-white/[0.06] p-6" style={{ background: "rgba(10,10,10,0.9)" }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red/15 flex items-center justify-center font-bold text-red text-sm">
                  JM
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">Jordan Mitchell</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-mono text-white/30">@jordan_m</span>
                    <span className="px-1.5 py-0.5 bg-red/10 text-red text-[10px] font-mono rounded">Architect</span>
                  </div>
                </div>
                <div className="ml-auto text-right">
                  <div className="font-mono font-bold text-white text-lg">26,540</div>
                  <div className="text-[10px] text-white/30">XP</div>
                </div>
              </div>

              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillData}>
                    <PolarGrid stroke="rgba(255,255,255,0.06)" />
                    <PolarAngleAxis dataKey="skill" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} />
                    <Radar dataKey="value" stroke="#FF3131" fill="#FF3131" fillOpacity={0.12} strokeWidth={1.5} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-4 flex gap-2 flex-wrap">
                {["Python Pioneer", "Data Wrangler", "30 Day Streak"].map((b) => (
                  <div key={b} className="flex items-center gap-1.5 px-2.5 py-1 glass rounded-lg border border-white/[0.06]">
                    <Award className="w-3 h-3 text-red" />
                    <span className="text-[10px] font-mono text-white/50">{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-1/2 h-10 bg-red/8 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}