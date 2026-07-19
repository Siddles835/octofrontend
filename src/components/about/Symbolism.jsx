import React from "react";
import { motion } from "framer-motion";
import { Mountain, Zap, Moon, Target, TrendingUp, Crown } from "lucide-react";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";

export default function Symbolism() {
  return (
    <section className="relative py-28 overflow-hidden">
      <AnimatedBackground particleCount={12} />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">The Symbolism</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Every mark has meaning.
          </h2>
          <p className="text-white/35 text-lg max-w-md mx-auto">
            The Octavian emblem isn't decoration. Each element represents a principle we build on.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: Mountain, title: "The Peak", desc: "A mountain summit — the ascent every developer undertakes to reach mastery." },
            { icon: Zap, title: "The Beam", desc: "A focused red beam — clarity of direction, cutting through noise and distraction." },
            { icon: Moon, title: "The Dark", desc: "The deep black backdrop — the unknown frontier of skill, waiting to be conquered." },
            { icon: Target, title: "Focus", desc: "Clear direction. No distractions. One path, relentlessly pursued." },
            { icon: TrendingUp, title: "Growth", desc: "Measure. Improve. Level up. Every challenge is a step upward." },
            { icon: Crown, title: "Mastery", desc: "Join the top 1%. Be remembered. Leave a lasting legacy in your craft." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 hover:border-red/20 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-red/10 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-red" />
              </div>
              <h3 className="font-display font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}