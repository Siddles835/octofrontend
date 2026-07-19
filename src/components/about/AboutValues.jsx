import React from "react";
import { motion } from "framer-motion";
import { Target, TrendingUp, Users, Zap } from "lucide-react";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";
import SectionGraphic from "@/components/about/SectionGraphic";

const values = [
  { num: "01", icon: Target, title: "Performance over perception", desc: "We believe skill should be measured, not assumed. No buzzwords, no soft claims.", color: "#FF3131" },
  { num: "02", icon: TrendingUp, title: "Growth is the metric", desc: "We don't just measure where you are. We track how fast you're moving.", color: "#34d399" },
  { num: "03", icon: Users, title: "Community of standards", desc: "Everyone holds the same bar. Respect is earned through code.", color: "#60a5fa" },
  { num: "04", icon: Zap, title: "Speed of feedback", desc: "Instant AI scoring means instant improvement. Days shouldn't separate action from insight.", color: "#a78bfa" },
];

export default function AboutValues() {
  return (
    <section className="relative py-28 overflow-hidden">
      <AnimatedBackground particleCount={10} />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="mb-16 flex items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">Our Values</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
              What we believe.
            </h2>
          </motion.div>
          <div className="hidden md:block flex-1 max-w-sm">
            <SectionGraphic variant="values" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative glass rounded-2xl p-7 border border-white/[0.06] transition-all duration-300 hover:border-white/[0.12]"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="relative shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:scale-110"
                    style={{ background: `${v.color}15`, borderColor: `${v.color}25` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: v.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[10px] text-white/20">{v.num}</span>
                      <h3 className="font-display text-base font-semibold text-white">{v.title}</h3>
                    </div>
                    <p className="text-sm text-white/35 leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}