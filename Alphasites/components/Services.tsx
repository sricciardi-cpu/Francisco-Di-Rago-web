"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    title: "Sitio profesional",
    description: "Para profesionales, consultores y emprendedores. Perfil claro, servicios y contacto en un sitio que transmite credibilidad.",
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>,
    span: "col-span-1",
  },
  {
    title: "Tienda online",
    description: "Catálogo de productos con fotos, precios y pedidos directos por WhatsApp o pago integrado. Ideal para marcas que quieren vender sin comisiones.",
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>,
    span: "col-span-1 md:col-span-2",
    featured: true,
  },
  {
    title: "Landing page",
    description: "Una página enfocada 100% en convertir visitas en clientes. Perfecta para campañas, lanzamientos o servicios específicos.",
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
    span: "col-span-1",
  },
  {
    title: "Sitio inmobiliario",
    description: "Cartera de propiedades filtrable por tipo, galería de fotos con swipe, perfil del asesor y datos de contacto siempre visibles.",
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path strokeLinecap="round" strokeLinejoin="round" d="M9 22V12h6v10"/></svg>,
    span: "col-span-1 md:col-span-2",
    featured: true,
  },
  {
    title: "Presencia completa",
    description: "Dominio, hosting, analytics y email profesional. Todo configurado y funcionando desde el día uno.",
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path strokeLinecap="round" strokeLinejoin="round" d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
    span: "col-span-1",
  },
  {
    title: "Actualizaciones",
    description: "Cambios de contenido, fotos, precios o secciones cuando los necesitás. El sitio evoluciona con tu negocio.",
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>,
    span: "col-span-1",
  },
];

function ServiceCard({ svc, i }: { svc: typeof services[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.07, ease: [0.21, 1.11, 0.81, 0.99] }}
      className={`${svc.span} group relative rounded-2xl border border-[#222] bg-card p-7 overflow-hidden cursor-default
        hover:border-accent/30 transition-all duration-400 hover:-translate-y-1
        hover:shadow-[0_12px_40px_rgba(124,109,250,0.08)]`}
    >
      {/* Top accent line for featured */}
      {svc.featured && (
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(124,109,250,0.5), transparent)" }} />
      )}

      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: "radial-gradient(circle at 25% 25%, rgba(124,109,250,0.05) 0%, transparent 55%)" }}
      />

      {/* Icon */}
      <div className="mb-5 w-9 h-9 rounded-lg bg-[#1c1c1c] border border-[#282828] flex items-center justify-center text-accent
        group-hover:bg-accent/10 group-hover:border-accent/20 transition-all duration-300">
        {svc.icon}
      </div>

      <h3 className="text-[15px] font-semibold text-text mb-2.5 tracking-[-0.2px]">{svc.title}</h3>
      <p className="text-[13.5px] text-muted leading-relaxed">{svc.description}</p>

      {/* Arrow hint */}
      <div className="mt-5 flex items-center gap-1.5 text-accent/40 group-hover:text-accent/70 transition-colors duration-300">
        <div className="w-4 h-px bg-current" />
        <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
        </svg>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="servicios" className="py-28 px-6 relative bg-[#060606]">
      {/* Subtle divider glow top */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 10%, rgba(124,109,250,0.15) 50%, transparent 90%)" }} />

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
              <span className="text-[10.5px] font-semibold text-muted uppercase tracking-[2px]">Servicios</span>
            </div>
            <h2 className="text-[clamp(2rem,4.5vw,3rem)] font-black text-text leading-[1.08] tracking-[-1.5px]">
              Lo que construimos
              <br />
              <span className="gradient-text">para tu negocio</span>
            </h2>
          </div>
          <p className="text-muted text-[14px] max-w-xs leading-relaxed md:text-right">
            Cada proyecto es distinto. Trabajamos desde el concepto hasta el lanzamiento.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {services.map((s, i) => <ServiceCard key={s.title} svc={s} i={i} />)}
        </div>
      </div>

      {/* Divider glow bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 10%, rgba(124,109,250,0.12) 50%, transparent 90%)" }} />
    </section>
  );
}
