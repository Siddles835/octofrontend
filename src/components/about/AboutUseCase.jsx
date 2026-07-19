import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Share2, Briefcase } from "lucide-react";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";
import SectionGraphic from "@/components/about/SectionGraphic";

const useCases = [
  { icon: GraduationCap, title: "For college applications", desc: "Show admissions officers a verified skill radar, not just a GPA.", color: "#FF3131" },
  { icon: Share2, title: "To brag to friends", desc: "Climb the leaderboard. Earn badges. Let your rank do the talking.", color: "#a78bfa" },
  { icon: Briefcase, title: "When applying for jobs", desc: "Share your profile link. Employers see real, quantified engineering ability.", color: "#34d399" },
];

export default function AboutUseCases() {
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
            <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">Why People Use It</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
              Proof, not promises.
            </h2>
          </motion.div>
          <div className="hidden md:block flex-1 max-w-sm">
            <SectionGraphic variant="proof" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {useCases.map((u, i) => {
            const Icon = u.icon;
            return (
              <motion.div
                key={u.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative glass-card rounded-2xl p-7 border border-white/[0.06] transition-all duration-300 hover:border-white/[0.12]"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 border transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${u.color}15`, borderColor: `${u.color}25` }}
                >
                  <Icon className="w-5 h-5" style={{ color: u.color }} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{u.title}</h3>
                <p className="text-sm text-white/35 leading-relaxed">{u.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}