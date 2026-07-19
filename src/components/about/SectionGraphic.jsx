import React from "react";
import { motion } from "framer-motion";

export default function SectionGraphic({ variant }) {
  if (variant === "proof") {
    return (
      <div className="relative w-full h-40 flex items-center justify-center overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-red/5 blur-3xl" />

        {/* Outer ring */}
        <motion.div
          className="absolute rounded-full border border-red/10"
          style={{ width: 200, height: 200 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-red/60" style={{ boxShadow: "0 0 8px rgba(255,49,49,0.6)" }} />
        </motion.div>

        {/* Middle ring */}
        <motion.div
          className="absolute rounded-full border border-white/[0.05]"
          style={{ width: 150, height: 150 }}
          animate={{ rotate: -360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/30" />
        </motion.div>

        {/* Inner ring */}
        <motion.div
          className="absolute rounded-full border border-red/15"
          style={{ width: 100, height: 100 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-red" style={{ boxShadow: "0 0 6px rgba(255,49,49,0.8)" }} />
        </motion.div>

        {/* Center badge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "backOut" }}
          className="relative w-16 h-16 rounded-2xl glass-strong flex items-center justify-center border border-red/20 glow-red"
        >
          <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="#FF3131" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <motion.path
              d="M5 13l4 4L19 7"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            />
          </svg>
        </motion.div>

        {/* Floating particles */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-red/40"
            style={{ width: 1.5, height: 1.5, left: `${20 + i * 12}%`, top: `${30 + (i % 3) * 20}%` }}
            animate={{ y: [0, -20, 0], opacity: [0, 0.8, 0] }}
            transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </div>
    );
  }

  if (variant === "values") {
    const bars = [0.35, 0.6, 0.45, 0.75, 0.55, 0.85];
    return (
      <div className="relative w-full h-40 flex items-end justify-center gap-2 overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-40 rounded-full bg-red/5 blur-3xl" />

        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="relative rounded-t-lg"
            style={{
              width: 20,
              background: "linear-gradient(to top, rgba(255,49,49,0.02), rgba(255,49,49,0.12))",
              border: "1px solid rgba(255,49,49,0.08)",
              borderBottom: "none",
            }}
            initial={{ height: 0 }}
            whileInView={{ height: `${h * 100}%` }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: "easeOut" }}
          >
            <motion.div
              className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-red"
              style={{ boxShadow: "0 0 10px rgba(255,49,49,0.6)" }}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 + 0.4 }}
            />
          </motion.div>
        ))}

        {/* Floating particles */}
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={`p-${i}`}
            className="absolute rounded-full bg-red/30"
            style={{ width: 1.5, height: 1.5, left: `${15 + i * 15}%` }}
            animate={{ y: [0, -30, 0], opacity: [0, 0.6, 0] }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.7 }}
          />
        ))}
      </div>
    );
  }

  if (variant === "road") {
    return (
      <div className="relative w-full h-40 overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-red/5 blur-3xl" />

        <svg viewBox="0 0 300 120" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <motion.path
            d="M20,110 C80,100 100,70 150,55 C200,40 240,25 280,15"
            fill="none"
            stroke="rgba(255,49,49,0.2)"
            strokeWidth="2"
            strokeDasharray="6 6"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
          <motion.path
            d="M20,110 C80,100 100,70 150,55 C200,40 240,25 280,15"
            fill="none"
            stroke="rgba(255,49,49,0.4)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
          />
        </svg>

        {/* Milestone nodes */}
        {[
          { x: "6%", y: "92%" },
          { x: "33%", y: "62%" },
          { x: "66%", y: "35%" },
          { x: "93%", y: "12%" },
        ].map((pos, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-red"
            style={{
              left: pos.x,
              top: pos.y,
              transform: "translate(-50%, -50%)",
              width: i === 3 ? 12 : 8,
              height: i === 3 ? 12 : 8,
              boxShadow: i === 3 ? "0 0 16px rgba(255,49,49,0.8)" : "0 0 8px rgba(255,49,49,0.5)",
            }}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.3 + 0.5, ease: "backOut" }}
          >
            {i === 3 && (
              <motion.div
                className="absolute inset-0 rounded-full border border-red"
                animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.div>
        ))}

        {/* Floating particles */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`p-${i}`}
            className="absolute rounded-full bg-red/30"
            style={{ width: 1.5, height: 1.5, left: `${10 + i * 15}%` }}
            animate={{ y: [0, -20, 0], opacity: [0, 0.5, 0] }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </div>
    );
  }

  if (variant === "curriculum") {
    return (
      <div className="relative w-full h-40 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-red/5 blur-3xl" />
        <svg viewBox="0 0 100 160" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <motion.path
            d="M50,150 L50,10"
            fill="none"
            stroke="rgba(255,49,49,0.15)"
            strokeWidth="2"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        {[
          { y: "8%", label: "10" },
          { y: "28%", label: "07" },
          { y: "50%", label: "05" },
          { y: "72%", label: "03" },
          { y: "92%", label: "01" },
        ].map((node, i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3"
            style={{ top: node.y }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
          >
            <div className="w-8 h-8 rounded-xl glass-strong border border-red/20 flex items-center justify-center">
              <span className="font-mono text-[10px] text-red">{node.label}</span>
            </div>
            <div className="w-16 h-px bg-gradient-to-r from-red/30 to-transparent" />
          </motion.div>
        ))}
      </div>
    );
  }

  if (variant === "rankings") {
    return (
      <div className="relative w-full h-40 flex items-end justify-center gap-3 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full bg-red/5 blur-3xl" />
        {[
          { h: 0.4, color: "#fbbf24", label: "3" },
          { h: 0.6, color: "#94a3b8", label: "2" },
          { h: 0.85, color: "#FF3131", label: "1" },
        ].map((bar, i) => (
          <motion.div
            key={i}
            className="relative rounded-t-xl flex items-center justify-center"
            style={{
              width: 48,
              background: `linear-gradient(to top, ${bar.color}08, ${bar.color}20)`,
              border: `1px solid ${bar.color}20`,
              borderBottom: "none",
            }}
            initial={{ height: 0 }}
            whileInView={{ height: `${bar.h * 100}%` }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-mono text-xs font-bold" style={{ color: bar.color }}>{bar.label}</span>
            {i === 2 && (
              <motion.div
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red glow-red-sm"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.div>
        ))}
      </div>
    );
  }

  if (variant === "profiles") {
    return (
      <div className="relative w-full h-40 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-red/5 blur-3xl rounded-full" />
        <svg viewBox="0 0 200 160" className="w-full h-full">
          {[0.3, 0.5, 0.7, 0.9].map((scale, i) => (
            <polygon
              key={i}
              points="100,20 170,60 170,120 100,160 30,120 30,60"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
              transform={`translate(${100 - 100 * scale}, ${80 - 80 * scale}) scale(${scale})`}
            />
          ))}
          <motion.polygon
            points="100,40 150,70 140,120 100,140 60,110 55,65"
            fill="rgba(255,49,49,0.1)"
            stroke="#FF3131"
            strokeWidth="1.5"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "backOut" }}
            style={{ transformOrigin: "center" }}
          />
          {[
            { x: 100, y: 40 },
            { x: 150, y: 70 },
            { x: 140, y: 120 },
            { x: 100, y: 140 },
            { x: 60, y: 110 },
            { x: 55, y: 65 },
          ].map((v, i) => (
            <motion.circle
              key={i}
              cx={v.x}
              cy={v.y}
              r="3"
              fill="#FF3131"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.08 }}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (variant === "achievements") {
    return (
      <div className="relative w-full h-40 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-red/5 blur-3xl rounded-full" />
        <motion.div
          className="absolute rounded-full border-2 border-dashed border-red/15"
          style={{ width: 140, height: 140 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute rounded-full border border-red/20"
          style={{ width: 100, height: 100 }}
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="relative w-16 h-16 rounded-full glass-strong border-2 border-red/30 flex items-center justify-center glow-red"
        >
          <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#FF3131">
            <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6L7.9 14 2 9.4h7.6z" />
          </svg>
        </motion.div>
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${20 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
          >
            <svg viewBox="0 0 24 24" className="w-3 h-3" fill="#FF3131">
              <path d="M12 0l2 10 10 2-10 2-2 10-2-10L0 12l10-2z" />
            </svg>
          </motion.div>
        ))}
      </div>
    );
  }

  return null;
}