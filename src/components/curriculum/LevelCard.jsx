import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, CheckCircle2, ChevronRight, Award, Code2, Brain, Database, Package, BarChart3, Cpu, Network, Sparkles, Server, Rocket, FolderGit2 } from "lucide-react";

const iconMap = { Code2, Brain, Database, Package, BarChart3, Cpu, Network, Sparkles, Server, Rocket };

export default function LevelCard({ level, index }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = iconMap[level.icon] || Code2;
  const isLocked = level.level > 3; // first 3 unlocked for demo
  const isCurrent = level.level === 2; // the level the user is currently working on

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.05, 0.4) }}
      className="relative flex gap-5"
    >
      {index < 9 && (
        <div className="absolute left-5 top-14 bottom-0 w-px bg-white/[0.05]" />
      )}

      {/* Node */}
      <div className="flex-shrink-0 relative z-10">
        {isCurrent && (
          <motion.div
            animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.15, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-1.5 rounded-xl"
            style={{ background: `${level.color}30`, filter: "blur(10px)" }}
          />
        )}
        <div
          className="relative w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300"
          style={{
            background: isLocked ? "rgba(255,255,255,0.04)" : `${level.color}20`,
            borderColor: isLocked ? "rgba(255,255,255,0.08)" : `${level.color}30`,
            boxShadow: isCurrent ? `0 0 16px ${level.color}60` : "none",
          }}
        >
          {isLocked ? (
            <Lock className="w-4 h-4 text-white/20" />
          ) : (
            <Icon className="w-5 h-5" style={{ color: level.color }} />
          )}
        </div>
      </div>

      {/* Card */}
      <div className="flex-1 mb-5">
        <div
          className={`rounded-2xl border transition-all duration-300 ${isLocked ? "border-white/[0.04] opacity-60" : "border-white/[0.06] hover:border-white/10 cursor-pointer"}`}
          style={{ background: "rgba(10,10,10,0.7)" }}
          onClick={() => !isLocked && setExpanded(!expanded)}
        >
          {/* Header row */}
          <div className="p-5">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-white/20">Level {level.level}</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded" style={{ background: `${level.color}15`, color: level.color }}>
                {level.difficulty}
              </span>
            </div>
            <h3 className={`font-display font-semibold text-lg ${isLocked ? "text-white/40" : "text-white"}`}>{level.title}</h3>
            <p className="text-sm text-white/30 mt-0.5">{level.goal}</p>

            {/* Capstone project — the centerpiece */}
            <div className="mt-4 flex items-center gap-3 p-3 rounded-xl border" style={{ background: `${level.color}08`, borderColor: `${level.color}15` }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${level.color}15` }}>
                <FolderGit2 className="w-[18px] h-[18px]" style={{ color: level.color }} />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Capstone Project</div>
                <div className={`text-sm font-medium truncate ${isLocked ? "text-white/40" : "text-white/80"}`}>{level.capstone}</div>
              </div>
            </div>

            {/* Meta row */}
            <div className="mt-4 flex items-center gap-4 flex-wrap">
              <span className="text-xs text-white/40 font-mono">{level.topics.length} topics</span>
              <span className="text-xs text-white/40 font-mono">{level.problems} problems</span>
              <span className="text-xs font-mono px-2 py-1 rounded-lg" style={{ background: `${level.color}10`, color: level.color }}>
                {level.xp.toLocaleString()} XP
              </span>
              <div className="ml-auto flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" style={{ color: level.color }} />
                <span className="text-[10px] font-mono text-white/40">{level.badge}</span>
              </div>
              {!isLocked && (
                <ChevronRight className="w-4 h-4 text-white/30 transition-transform" style={{ transform: expanded ? "rotate(90deg)" : "rotate(0deg)" }} />
              )}
            </div>
          </div>

          {/* Expanded topics */}
          <AnimatePresence>
            {expanded && !isLocked && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5 border-t border-white/[0.04] pt-4">
                  <h4 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">Topics · {level.topics.length}</h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {level.topics.map((t, ti) => (
                      <div key={t} className="flex items-center gap-2 text-sm text-white/50">
                        <span className="text-[10px] font-mono text-white/20 w-5">{String(ti + 1).padStart(2, "0")}</span>
                        <div className="w-1 h-1 rounded-full" style={{ background: level.color }} />
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}