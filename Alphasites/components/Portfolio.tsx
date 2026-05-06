"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    name: "Francisco di Rago",
    tagline: "Asesor Inmobiliario · Century 21",
    description:
      "Sitio profesional con perfil personal, cartera de propiedades filtrable por tipo y galería de fotos con swipe en cada propiedad.",
    tags: ["Inmobiliaria", "Propiedades"],
    url: "https://alphasites.vercel.app",
    accent: "#d4a574",
    accentDim: "rgba(212,165,116,0.18)",
    accentGlow: "rgba(212,165,116,0.12)",
    bg: "#090704",
  },
  {
    name: "Camisetas Zeus",
    tagline: "Indumentaria deportiva online",
    description:
      "Catálogo de indumentaria deportiva con fotos, precios y pedidos directos. Diseño oscuro y energético que refleja la identidad de la marca.",
    tags: ["Indumentaria", "Catálogo online"],
    url: "https://camisetaszeus.com",
    accent: "#e8202f",
    accentDim: "rgba(232,32,47,0.18)",
    accentGlow: "rgba(232,32,47,0.1)",
    bg: "#090304",
  },
];

/* ── Real estate mockup ── */
function RealEstateMockup({ accent }: { accent: string }) {
  return (
    <div className="w-full h-full flex flex-col text-[0]" style={{ background: "#0c0904" }}>
      {/* Browser bar */}
      <div className="flex items-center gap-1.5 px-3.5 py-2.5 shrink-0" style={{ background: "#161208", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
        <div className="ml-2.5 flex-1 h-4 rounded bg-white/[0.04] flex items-center px-2.5">
          <div className="w-2.5 h-2.5 rounded-full border border-white/15 mr-1.5" />
          <span className="text-[8px] text-white/20 font-mono">alphasites.vercel.app</span>
        </div>
      </div>

      {/* Site header */}
      <div className="flex items-center justify-between px-4 py-2.5 shrink-0" style={{ background: "#0d0a06", borderBottom: `2px solid ${accent}` }}>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded" style={{ background: accent }} />
          <div>
            <div className="h-[7px] w-20 rounded-sm bg-white/30 mb-1" />
            <div className="h-[5px] w-14 rounded-sm" style={{ background: accent + "70" }} />
          </div>
        </div>
        <div className="flex gap-2.5">
          {[56, 72].map((w, i) => (
            <div key={i} className="rounded-sm" style={{ height: 7, width: w, background: i === 0 ? accent : "rgba(255,255,255,0.12)" }} />
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Photo col */}
        <div className="w-2/5 shrink-0" style={{ background: "#1a1208", borderRight: `1px solid rgba(255,255,255,0.04)` }}>
          <div className="w-full h-full flex items-center justify-center">
            <svg width="36" height="36" fill="none" stroke={accent + "50"} strokeWidth="1" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
        {/* Text col */}
        <div className="flex-1 p-4 flex flex-col gap-2.5">
          <div className="h-[9px] w-16 rounded-sm" style={{ background: accent + "80" }} />
          <div className="h-[7px] w-[90%] rounded-sm bg-white/20" />
          <div className="h-[7px] w-[75%] rounded-sm bg-white/14" />
          <div className="h-[7px] w-[85%] rounded-sm bg-white/14" />
          <div className="mt-1 h-[7px] w-[60%] rounded-sm bg-white/10" />

          <div className="mt-3 pt-3" style={{ borderTop: `1px solid rgba(255,255,255,0.06)` }}>
            <div className="text-[7px] font-semibold uppercase tracking-wider mb-2" style={{ color: accent + "90" }}>Propiedades</div>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-md overflow-hidden" style={{ background: "#1a1208", border: `1px solid ${accent}18` }}>
                  <div className="h-8" style={{ background: "#252010" }}>
                    <div className="w-full h-full flex items-center justify-center">
                      <svg width="12" height="12" fill="none" stroke={accent + "55"} strokeWidth="1.2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                  </div>
                  <div className="p-1.5">
                    <div className="h-[5px] w-full rounded-sm bg-white/15 mb-1" />
                    <div className="h-[4px] w-2/3 rounded-sm" style={{ background: accent + "55" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Zeus mockup ── */
function ZeusMockup({ accent }: { accent: string }) {
  return (
    <div className="w-full h-full flex flex-col text-[0]" style={{ background: "#090204" }}>
      {/* Browser bar */}
      <div className="flex items-center gap-1.5 px-3.5 py-2.5 shrink-0" style={{ background: "#130306", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
        <div className="ml-2.5 flex-1 h-4 rounded bg-white/[0.04] flex items-center px-2.5">
          <div className="w-2.5 h-2.5 rounded-full border border-white/15 mr-1.5" />
          <span className="text-[8px] text-white/20 font-mono">camisetaszeus.com</span>
        </div>
      </div>

      {/* Site header */}
      <div className="flex items-center justify-between px-4 py-2.5 shrink-0" style={{ background: "#100203", borderBottom: `2px solid ${accent}` }}>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: accent }}>
            <svg width="10" height="12" viewBox="0 0 10 14" fill="white">
              <polygon points="6,0 1,8 5,8 4,14 9,6 5,6" />
            </svg>
          </div>
          <div className="h-[8px] w-14 rounded-sm bg-white/30" />
        </div>
        <div className="flex gap-2">
          {[44, 44, 28].map((w, i) => <div key={i} className="h-[6px] rounded-sm bg-white/12" style={{ width: w }} />)}
        </div>
      </div>

      {/* Hero banner */}
      <div className="flex items-center gap-3 px-4 py-3 shrink-0" style={{ background: "#0d0204", borderBottom: `1px solid rgba(255,255,255,0.04)` }}>
        <div className="flex-1">
          <div className="h-[11px] w-[55%] rounded-sm bg-white/25 mb-1.5" />
          <div className="h-[8px] w-[40%] rounded-sm bg-white/15 mb-2.5" />
          <div className="h-[22px] w-[30%] rounded" style={{ background: accent }} />
        </div>
        <div className="w-14 h-14 rounded-lg flex items-center justify-center shrink-0" style={{ background: "#1a0408" }}>
          <svg width="28" height="28" fill="none" stroke={accent + "60"} strokeWidth="1.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
      </div>

      {/* Products */}
      <div className="flex-1 p-3 overflow-hidden">
        <div className="grid grid-cols-4 gap-2 h-full">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-xl overflow-hidden flex flex-col" style={{ background: "#160306", border: `1px solid ${accent}18` }}>
              <div className="flex-1 flex items-center justify-center" style={{ background: "#1f0409" }}>
                <svg width="20" height="20" fill="none" stroke={accent + "45"} strokeWidth="1.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <div className="p-1.5">
                <div className="h-[5px] w-full rounded-sm bg-white/14 mb-1" />
                <div className="h-[5px] w-3/5 rounded-sm" style={{ background: accent + "55" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ p, i }: { p: typeof projects[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: i * 0.12, ease: [0.21, 1.11, 0.81, 0.99] }}
      whileHover={{ y: -6, boxShadow: `0 24px 64px ${p.accentGlow}` }}
      className="group relative flex flex-col rounded-2xl border border-[#1e1e1e] bg-card overflow-hidden transition-[border-color] duration-400"
      style={{ borderColor: "#1e1e1e" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = p.accent + "35"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#1e1e1e"; }}
    >
      {/* Mockup */}
      <div className="relative h-72 overflow-hidden shrink-0" style={{ background: p.bg }}>
        <div className="absolute inset-0">
          {i === 0 ? <RealEstateMockup accent={p.accent} /> : <ZeusMockup accent={p.accent} />}
        </div>
        {/* Gradient overlay bottom */}
        <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
          style={{ background: `linear-gradient(to top, ${p.bg} 0%, transparent 100%)` }} />
        {/* Hover top glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 50% -10%, ${p.accentGlow} 0%, transparent 60%)` }} />
        {/* Number badge */}
        <div className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full border border-white/10 bg-black/50 backdrop-blur flex items-center justify-center">
          <span className="text-[10px] font-bold text-white/50">0{i + 1}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-7 flex flex-col flex-1">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {p.tags.map((t) => (
            <span key={t} className="text-[11px] font-semibold px-2.5 py-[3px] rounded-full border"
              style={{ color: p.accent, borderColor: p.accent + "30", background: p.accent + "0d" }}>
              {t}
            </span>
          ))}
        </div>

        <h3 className="text-[20px] font-extrabold text-text tracking-tight mb-0.5">{p.name}</h3>
        <p className="text-[12px] text-muted mb-3">{p.tagline}</p>
        <p className="text-[13.5px] text-muted leading-relaxed flex-1">{p.description}</p>

        <div className="mt-6 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold transition-colors duration-200"
            style={{ color: p.accent }}>
            Visitar sitio
            <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M7 7h10v10" />
            </svg>
          </span>
          <span className="text-[11px] text-muted/50 font-mono">2026</span>
        </div>
      </div>
    </motion.a>
  );
}

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="portfolio" className="py-28 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#252525] bg-[#111] mb-5">
              <span className="text-[10.5px] font-semibold text-muted uppercase tracking-[2px]">Portfolio</span>
            </div>
            <h2 className="text-[clamp(2rem,4.5vw,3rem)] font-black text-text leading-[1.08] tracking-[-1.5px]">
              Proyectos reales,
              <br />
              <span className="gradient-text">resultados reales</span>
            </h2>
          </div>
          <p className="text-muted text-[14px] max-w-xs leading-relaxed md:text-right">
            Cada sitio entregado es personalizado, optimizado y funciona desde el día uno.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
