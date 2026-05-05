"use client";

import { motion } from "framer-motion";

const fadeUp = { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.11 } } };

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg">

      {/* Animated blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ x: [0, 40, -20, 0], y: [0, -50, 25, 0], scale: [1, 1.15, 0.92, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[20%] w-[580px] h-[580px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(124,109,250,0.13) 0%, transparent 68%)", filter: "blur(50px)" }}
        />
        <motion.div
          animate={{ x: [0, -40, 30, 0], y: [0, 40, -25, 0], scale: [1, 0.88, 1.12, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute bottom-[20%] right-[15%] w-[450px] h-[450px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(167,139,250,0.09) 0%, transparent 68%)", filter: "blur(60px)" }}
        />
      </div>

      {/* Floating squares */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { size: 48, left: "8%",  top: "22%", rot: 12,  delay: 0 },
          { size: 28, left: "18%", top: "62%", rot: -20, delay: 1.2 },
          { size: 64, left: "78%", top: "18%", rot: 30,  delay: 0.5 },
          { size: 36, left: "88%", top: "55%", rot: -15, delay: 2 },
          { size: 20, left: "55%", top: "75%", rot: 45,  delay: 1.5 },
        ].map((s, i) => (
          <motion.div
            key={i}
            className="absolute border border-accent/[0.08] rounded-lg"
            style={{ width: s.size, height: s.size, left: s.left, top: s.top, rotate: `${s.rot}deg` }}
            animate={{ y: [0, -14, 0], opacity: [0.25, 0.55, 0.25], rotate: [`${s.rot}deg`, `${s.rot + 8}deg`, `${s.rot}deg`] }}
            transition={{ duration: 5 + i * 0.8, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-28 pb-16 text-center w-full">
        <motion.div variants={stagger} initial="initial" animate="animate">

          {/* Badge */}
          <motion.div variants={fadeUp} transition={{ duration: 0.55 }}>
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-accent/25 bg-accent/[0.07] mb-9">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-[11.5px] font-semibold text-accent-light tracking-widest uppercase">
                Disponible para nuevos proyectos
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.65 }}
            className="text-[clamp(2.8rem,7.5vw,6rem)] font-black leading-[1.02] tracking-[-3px] text-text mb-6"
          >
            Tu negocio merece
            <br />
            <span className="gradient-text">una web que funcione</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.65 }}
            className="text-[clamp(1rem,2.2vw,1.2rem)] text-muted max-w-xl mx-auto mb-11 leading-[1.8] font-light"
          >
            Sitios web a medida para profesionales y marcas que quieren
            causar una primera impresión que valga.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.65 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contacto"
              className="relative px-8 py-4 rounded-xl bg-accent text-white font-bold text-[15px] hover:bg-accent-light transition-all duration-300 hover:shadow-[0_0_40px_rgba(124,109,250,0.45)] hover:-translate-y-0.5 overflow-hidden group"
            >
              <span className="relative z-10">Hablemos de tu proyecto</span>
              <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a
              href="#portfolio"
              className="group px-8 py-4 rounded-xl border border-[#2a2a2a] text-muted font-semibold text-[15px] hover:border-accent/35 hover:text-text transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2.5"
            >
              Ver portfolio
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-20 pt-10 border-t border-white/[0.05] grid grid-cols-3 gap-4 max-w-md mx-auto"
          >
            {[
              { value: "100%", label: "Entregados" },
              { value: "< 2s", label: "Carga promedio" },
              { value: "A medida", label: "Sin plantillas" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-[1.5rem] font-extrabold text-text tracking-tight mb-0.5">{s.value}</div>
                <div className="text-[11px] text-muted uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-[10px] text-muted/50 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-muted/30 to-transparent"
        />
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
