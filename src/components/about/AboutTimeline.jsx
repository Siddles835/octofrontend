import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";
import SectionGraphic from "@/components/about/SectionGraphic";

const milestones = [
  { year: "2026 Q1", event: "Octavian founded. First AI evaluation engine built." },
  { year: "2026 Q2", event: "Beta launch. The first developers start climbing." },
  { year: "2026 Q3", event: "Prestige system + global leaderboard launched." },
  { year: "2026 Q4", event: "Full 10-level AI/ML curriculum live." },
  { year: "2027+", event: "Octavian profiles become the standard proof of skill." },
];

export default function AboutTimeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section className="relative py-28 overflow-hidden">
      <AnimatedBackground particleCount={8} />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="mb-16 flex items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">Timeline</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
              The road ahead.
            </h2>
          </motion.div>
          <div className="hidden md:block flex-1 max-w-sm">
            <SectionGraphic variant="road" />
          </div>
        </div>

        <div ref={ref} className="relative pl-8">
          {/* Track */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-white/[0.06]" />
          {/* Animated progress line */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-0 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-red to-red/20"
          />

          <div className="space-y-8">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative"
              >
                {/* Node */}
                <div className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full bg-surface-0 border-2 border-red glow-red-sm" />

                <div className="glass-card rounded-xl p-5 border border-white/[0.06]">
                  <div className="font-mono text-xs text-red/70 mb-1.5">{m.year}</div>
                  <div className="text-white/55 text-sm">{m.event}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}