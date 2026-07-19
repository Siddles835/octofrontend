import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

// Parallax background layers that drift on scroll
function ParallaxBackground() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -350]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Deep red ambient orb - top */}
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full"
      >
        <div
          className="w-full h-full rounded-full"
          style={{ background: "radial-gradient(ellipse at center, rgba(255,49,49,0.14) 0%, rgba(255,32,32,0.04) 40%, transparent 70%)" }}
        />
      </motion.div>

      {/* Bottom red glow */}
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full"
      >
        <div
          className="w-full h-full rounded-full"
          style={{ background: "radial-gradient(ellipse at center, rgba(255,49,49,0.08) 0%, transparent 70%)" }}
        />
      </motion.div>

      {/* Grid that recedes on scroll */}
      <motion.div style={{ y: y3 }} className="absolute inset-0 bg-dot-grid opacity-50" />
    </motion.div>
  );
}

// Floating orb that reacts to mouse position
function MouseOrb() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 60, damping: 30 });
  const springY = useSpring(y, { stiffness: 60, damping: 30 });

  useEffect(() => {
    const move = (e) => {
      x.set((e.clientX / window.innerWidth - 0.5) * 80);
      y.set((e.clientY / window.innerHeight - 0.5) * 80);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div className="absolute inset-0 pointer-events-none" style={{ x: springX, y: springY }}>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
        style={{ background: "radial-gradient(ellipse at center, rgba(255,49,49,0.10) 0%, transparent 70%)" }}
      />
    </motion.div>
  );
}

// Abstract floating particles
function AbstractParticles() {
  const particles = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 1.5 + 0.5,
    duration: Math.random() * 12 + 10,
    delay: Math.random() * 8,
    opacity: Math.random() * 0.25 + 0.05,
    isRed: i < 8,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.isRed ? "rgba(255,49,49,0.6)" : "rgba(255,255,255,0.4)",
            opacity: p.opacity,
          }}
          animate={{ y: [0, -30, 0], x: [0, 15, -10, 0], opacity: [p.opacity, p.opacity * 2.5, p.opacity] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

// Rotating beam rings
function BeamSystem() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
      <motion.div
        className="absolute rounded-full border border-red/5"
        style={{ width: 700, height: 700 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute rounded-full border border-white/[0.03]"
        style={{ width: 500, height: 500 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ width: 320, height: 320 }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-red/60" style={{ boxShadow: "0 0 8px rgba(255,49,49,0.8)" }} />
      </motion.div>
      <motion.div
        className="absolute"
        animate={{ rotate: -360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        style={{ width: 420, height: 420 }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white/30" style={{ boxShadow: "0 0 6px rgba(255,255,255,0.3)" }} />
      </motion.div>
    </div>
  );
}

// Animated code-like vertical lines
function VerticalLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[15, 30, 50, 70, 85].map((pct, i) => (
        <motion.div
          key={i}
          className="absolute top-0 bottom-0 w-px"
          style={{ left: `${pct}%`, background: `rgba(255,255,255,0.018)` }}
          initial={{ scaleY: 0, originY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 2, delay: i * 0.3, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

export default function HeroSection() {
  const [typed, setTyped] = useState("");
  const text = "elite developer.";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= text.length) {
        setTyped(text.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 70);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface-0">
      <ParallaxBackground />
      <VerticalLines />
      <BeamSystem />
      <AbstractParticles />
      <MouseOrb />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-surface-0 to-transparent pointer-events-none z-10" />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto pt-10">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-10 px-3.5 py-1.5 rounded-full glass border border-red/20 text-xs font-mono text-white/60"
        >
          <Sparkles className="w-3 h-3 text-red" />
          The AI & ML mastery platform for Python developers
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="font-display text-[52px] sm:text-[64px] md:text-[88px] lg:text-[104px] font-bold tracking-[-0.03em] leading-[0.95] text-white mb-8"
        >
          Become an<br />
          <span className="text-gradient-red">{typed}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
            className="inline-block w-[3px] h-[0.85em] bg-red ml-1 align-middle"
          />
        </motion.h1>

        {/* Subline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="text-white/40 text-lg md:text-xl font-light tracking-wide mb-12 max-w-lg mx-auto leading-relaxed"
        >
          Learn Python. Build real AI products. Earn a rank<br className="hidden sm:block" />
          that actually means something — then show it off.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            to="/register"
            className="group inline-flex items-center gap-2.5 px-6 py-3 bg-red hover:bg-red/90 text-white font-semibold text-[15px] rounded-xl transition-all duration-200 glow-red"
          >
            Begin Your Journey
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            to="/curriculum"
            className="inline-flex items-center gap-2 px-6 py-3 glass border border-white/[0.08] text-white/60 hover:text-white/80 font-medium text-[15px] rounded-xl transition-all duration-200"
          >
            Explore curriculum
          </Link>
        </motion.div>

        {/* Real curriculum stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 flex items-center justify-center gap-6 sm:gap-10 text-center"
        >
          {[
            { value: "10", label: "levels" },
            { value: "600+", label: "problems" },
            { value: "80", label: "topics" },
            { value: "10", label: "capstone projects" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <span className="text-white font-semibold text-lg sm:text-xl font-mono">{stat.value}</span>
              <span className="text-white/30 text-[10px] sm:text-xs">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}