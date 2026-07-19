import React from "react";
import { Link } from "react-router-dom";
const LOGO_URL = "https://media.base44.com/images/public/6a37470530860e01c5ea19ee/1f3d2a49c_generated_image.png";

const links = [
  { heading: "Platform", items: [
    { label: "Curriculum", to: "/curriculum" },
    { label: "Rankings", to: "/rankings" },
    { label: "Achievements", to: "/achievements" },
    { label: "Profiles", to: "/profiles" },
  ]},
  { heading: "Company", items: [
    { label: "About", to: "/about" },
    { label: "Blog", to: "#" },
    { label: "Careers", to: "#" },
  ]},
  { heading: "Legal", items: [
    { label: "Privacy", to: "#" },
    { label: "Terms", to: "#" },
    { label: "Cookies", to: "#" },
  ]},
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-12 mt-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src={LOGO_URL} alt="Octavian" className="w-8 h-8 rounded-lg object-cover glow-red-sm" />
              <span className="font-display text-sm font-semibold text-white">Octavian</span>
            </Link>
            <p className="text-xs text-white/25 leading-relaxed max-w-[160px]">
              The performance platform for elite Python developers.
            </p>
          </div>

          {links.map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs font-medium text-white/50 mb-4 uppercase tracking-widest">{col.heading}</h4>
              <div className="space-y-2.5">
                {col.items.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="block text-sm text-white/25 hover:text-white/60 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-white/20 font-mono">© 2026 Octavian. All rights reserved.</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-white/20 font-mono">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}