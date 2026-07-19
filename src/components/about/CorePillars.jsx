import React from "react";
import { motion } from "framer-motion";
import { Target, TrendingUp, Crown } from "lucide-react";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";

const pillars = [
  { num: "01", icon: Target, title: "Focus", desc: "Clear direction. No distractions.", color: "#FF3131" },
  { num: "02", icon: TrendingUp, title: "Growth", desc: "Measure. Improve. Level up.", color: "#34d399" },
  { num: "03", icon: Crown, title: "Mastery", desc: "Join the top 1%. Be remembered.", color: "#fbbf24" },
];

export default function CorePillars() {
  return (
    <section className="relative py-28 overflow-hidden">
      <AnimatedBackground particleCount={12} />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">Core Pillars</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            What we stand on.
          </h2>
          <p className="text-white/35 text-lg max-w-md mx-auto">
            Three principles that shape every decision, every feature, every line of code.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -8 }}
                className="group relative glass rounded-2xl p-8 border border-white/[0.06] transition-all duration-300 hover:border-white/[0.12]"
              >
                {/* Number */}
                <span className="absolute top-6 right-6 font-mono text-xs text-white/15">{p.num}</span>

                {/* Icon with glow */}
                <div className="relative mb-6">
                  <div
                    className="absolute inset-0 rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-300"
                    style={{ background: p.color }}
                  />
                  <div
                    className="relative w-16 h-16 rounded-2xl flex items-center justify-center border transition-all duration-300 group-hover:scale-110"
                    style={{ background: `${p.color}15`, borderColor: `${p.color}30` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: p.color }} />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold text-white mb-2">{p.title}</h3>
                <p className="text-white/40 text-base leading-relaxed">{p.desc}</p>

                {/* Bottom accent line */}
                <div
                  className="mt-6 h-px w-12 group-hover:w-full transition-all duration-500"
                  style={{ background: p.color }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}