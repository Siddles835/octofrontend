import React from "react";
import { motion } from "framer-motion";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";

export default function BrandMeaning() {
  return (
    <section className="relative py-28 overflow-hidden">
      <AnimatedBackground particleCount={10} />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-3xl bg-red/10 blur-2xl" />
          <img
            src="https://media.base44.com/images/public/6a37470530860e01c5ea19ee/001be6f0c_ChatGPTImageJun21202602_40_40PM.png"
            alt="Octavian brand meaning"
            className="relative w-full rounded-2xl border border-white/[0.08] glow-red-sm"
          />
        </motion.div>
      </div>
    </section>
  );
}