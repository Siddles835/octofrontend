import React, { useEffect, useMemo } from "react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";

export default function AnimatedBackground({ showBeams = false, particleCount = 18, className = "" }) {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 30 });

  useEffect(() => {
    const move = (e) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 50);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 50);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        duration: Math.random() * 10 + 8,
        delay: Math.random() * 6,
        opacity: Math.random() * 0.2 + 0.05,
        isRed: i < 5,
      })),
    [particleCount]
  );

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Top orb */}
      <motion.div
        style={{ y: y1, x: springX }}
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px]"
      >
        <div
          className="w-full h-full rounded-full"
          style={{ background: "radial-gradient(ellipse at center, rgba(255,49,49,0.10) 0%, transparent 70%)" }}
        />
      </motion.div>

      {/* Bottom-right orb */}
      <motion.div
        style={{ y: y2, x: springY }}
        className="absolute bottom-0 right-1/4 w-[400px] h-[300px]"
      >
        <div
          className="w-full h-full rounded-full"
          style={{ background: "radial-gradient(ellipse at center, rgba(255,49,49,0.05) 0%, transparent 70%)" }}
        />
      </motion.div>

      {/* Dot grid */}
      <motion.div style={{ y: y3 }} className="absolute inset-0 bg-dot-grid opacity-30" />

      {/* Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.isRed ? "rgba(255,49,49,0.5)" : "rgba(255,255,255,0.3)",
            opacity: p.opacity,
          }}
          animate={{ y: [0, -30, 0], x: [0, 15, -10, 0], opacity: [p.opacity, p.opacity * 2, p.opacity] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}

      {/* Beam rings */}
      {showBeams && (
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="absolute rounded-full border border-red/5"
            style={{ width: 500, height: 500 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute rounded-full border border-white/[0.03]"
            style={{ width: 350, height: 350 }}
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
        </div>
      )}
    </div>
  );
}