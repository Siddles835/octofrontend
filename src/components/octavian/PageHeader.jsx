import React from "react";
import { motion } from "framer-motion";
import SectionGraphic from "@/components/about/SectionGraphic";

export default function PageHeader({ eyebrow, title, subtitle, graphic, subtitleWidth = "max-w-md" }) {
  return (
    <div className="mb-12 relative">
      <div className="spotlight absolute top-0 left-0 right-0 h-80 pointer-events-none" />
      <div className="flex items-center justify-between gap-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1"
        >
          <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-4">{eyebrow}</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">{title}</h1>
          <p className={`text-white/35 text-lg ${subtitleWidth}`}>{subtitle}</p>
        </motion.div>
        <div className="hidden lg:block w-80 shrink-0">
          <SectionGraphic variant={graphic} />
        </div>
      </div>
    </div>
  );
}