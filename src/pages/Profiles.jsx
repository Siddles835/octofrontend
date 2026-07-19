import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/octavian/Navbar";
import Footer from "@/components/octavian/Footer";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { Award, Code2, TrendingUp } from "lucide-react";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";
import CountUp from "@/components/octavian/CountUp";
import PageHeader from "@/components/octavian/PageHeader";

const profiles = [
  {
    name: "Aisha Rahman", handle: "@aisha_r", tier: "Master", score: 38500,
    role: "ML Engineer", location: "Singapore",
    avatar: "AR", color: "#FF3131",
    skills: [
      { skill: "Algorithms", value: 96 }, { skill: "ML Models", value: 92 },
      { skill: "Data", value: 88 }, { skill: "Testing", value: 82 },
      { skill: "Performance", value: 91 }, { skill: "Practices", value: 89 },
    ],
    history: [
      { month: "Jan", score: 18000 }, { month: "Feb", score: 24000 }, { month: "Mar", score: 29000 },
      { month: "Apr", score: 33000 }, { month: "May", score: 36000 }, { month: "Jun", score: 38500 },
    ],
    badges: ["Neural Navigator", "Prompt Master", "30 Day Streak"],
    projects: ["Startup Success Predictor", "Image Recognition System", "Personal AI Assistant"],
  },
  {
    name: "Marcus Chen", handle: "@mchen_dev", tier: "Master", score: 35100,
    role: "AI Engineer", location: "New York",
    avatar: "MC", color: "#a78bfa",
    skills: [
      { skill: "Algorithms", value: 90 }, { skill: "ML Models", value: 94 },
      { skill: "Data", value: 85 }, { skill: "Testing", value: 80 },
      { skill: "Performance", value: 88 }, { skill: "Practices", value: 86 },
    ],
    history: [
      { month: "Jan", score: 16000 }, { month: "Feb", score: 22000 }, { month: "Mar", score: 27000 },
      { month: "Apr", score: 31000 }, { month: "May", score: 33500 }, { month: "Jun", score: 35100 },
    ],
    badges: ["AI Engineer", "Data Wrangler", "100 Day Streak"],
    projects: ["Production AI Platform", "RAG System", "AI Agent"],
  },
  {
    name: "Priya Sharma", handle: "@priya_s", tier: "Architect", score: 31420,
    role: "Data Scientist", location: "London",
    avatar: "PS", color: "#34d399",
    skills: [
      { skill: "Algorithms", value: 84 }, { skill: "ML Models", value: 78 },
      { skill: "Data", value: 92 }, { skill: "Testing", value: 75 },
      { skill: "Performance", value: 80 }, { skill: "Practices", value: 82 },
    ],
    history: [
      { month: "Jan", score: 12000 }, { month: "Feb", score: 17000 }, { month: "Mar", score: 22000 },
      { month: "Apr", score: 26000 }, { month: "May", score: 29500 }, { month: "Jun", score: 31420 },
    ],
    badges: ["Python Pioneer", "Data Wrangler", "Consistency Champion"],
    projects: ["Netflix Dataset Analysis", "Smart Task Scheduler", "Social Network Simulator"],
  },
];

function ProfileCard({ profile, isActive, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      onClick={onClick}
      className={`rounded-2xl border p-4 cursor-pointer transition-all duration-300 ${
        isActive ? "border-white/15 bg-white/[0.04]" : "border-white/[0.05] hover:border-white/10"
      }`}
      style={{ background: isActive ? `${profile.color}06` : "rgba(10,10,10,0.6)" }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm" style={{ background: `${profile.color}20`, color: profile.color }}>
          {profile.avatar}
        </div>
        <div>
          <div className="font-medium text-sm text-white/80">{profile.name}</div>
          <div className="text-[10px] font-mono text-white/30">{profile.handle}</div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono" style={{ color: profile.color }}>{profile.tier}</span>
        <CountUp value={profile.score} className="font-mono text-sm font-medium text-white/60" />
      </div>
    </motion.div>
  );
}

export default function Profiles() {
  const [selected, setSelected] = useState(0);
  const profile = profiles[selected];

  return (
    <div className="min-h-screen bg-surface-0 text-foreground">
      <Navbar />

      <div className="pt-28 pb-16 relative overflow-hidden">
        <AnimatedBackground particleCount={12} />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <PageHeader
            eyebrow="Developer Profiles"
            title={<>Skills you can<br /><span className="text-white/25">actually see.</span></>}
            subtitle="Public profiles powered by real performance data. Share with friends, college admissions, and employers — let the numbers speak."
            graphic="profiles"
          />

          <div className="grid lg:grid-cols-[280px_1fr] gap-6">
            <div className="space-y-3">
              {profiles.map((p, i) => (
                <ProfileCard key={p.handle} profile={p} isActive={selected === i} onClick={() => setSelected(i)} />
              ))}
            </div>

            <motion.div
              key={selected}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-white/[0.06] overflow-hidden"
              style={{ background: "rgba(10,10,10,0.8)" }}
            >
              <div className="p-6 border-b border-white/[0.05]" style={{ background: `linear-gradient(135deg, ${profile.color}08 0%, transparent 60%)` }}>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-xl" style={{ background: `${profile.color}20`, color: profile.color, boxShadow: `0 0 30px ${profile.color}25` }}>
                    {profile.avatar}
                  </div>
                  <div className="flex-1">
                    <h2 className="font-display font-bold text-2xl text-white mb-0.5">{profile.name}</h2>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-sm" style={{ color: profile.color }}>{profile.tier}</span>
                      <span className="text-white/30 text-sm">·</span>
                      <span className="text-white/40 text-sm">{profile.role}</span>
                      <span className="text-white/30 text-sm">·</span>
                      <span className="text-white/40 text-sm">{profile.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <CountUp value={profile.score} className="font-mono font-bold text-3xl text-white" />
                    <div className="text-xs text-white/25">XP</div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.05]">
                <div className="p-6">
                  <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-4">Skill Radar</h3>
                  <motion.div initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" }} className="h-52">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={profile.skills}>
                        <PolarGrid stroke="rgba(255,255,255,0.05)" />
                        <PolarAngleAxis dataKey="skill" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} />
                        <Radar dataKey="value" stroke={profile.color} fill={profile.color} fillOpacity={0.1} strokeWidth={1.5} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </motion.div>
                </div>

                <div className="p-6">
                  <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5" />
                    XP History
                  </h3>
                  <motion.div initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }} className="h-52">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={profile.history}>
                        <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.2)", fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis domain={['auto', 'auto']} tick={{ fill: "rgba(255,255,255,0.2)", fontSize: 10 }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{ background: "#111", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, fontSize: 12 }}
                          labelStyle={{ color: "rgba(255,255,255,0.5)" }}
                          itemStyle={{ color: profile.color }}
                        />
                        <Line dataKey="score" stroke={profile.color} strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </motion.div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.05] border-t border-white/[0.05]">
                <div className="p-6">
                  <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">Achievements</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.badges.map((b) => (
                      <div key={b} className="flex items-center gap-1.5 px-2.5 py-1.5 glass rounded-xl border border-white/[0.06]">
                        <Award className="w-3 h-3" style={{ color: profile.color }} />
                        <span className="text-xs text-white/50">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">Capstone Projects</h3>
                  <div className="space-y-2">
                    {profile.projects.map((p) => (
                      <div key={p} className="flex items-center gap-2 text-sm text-white/45">
                        <Code2 className="w-3.5 h-3.5" style={{ color: profile.color }} />
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}