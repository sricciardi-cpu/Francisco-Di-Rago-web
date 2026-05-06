"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contacto" className="py-28 px-6 relative overflow-hidden bg-[#060606]">
      {/* Divider top */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent 10%, rgba(124,109,250,0.15) 50%, transparent 90%)" }} />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(124,109,250,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.21, 1.11, 0.81, 0.99] }}
          className="relative rounded-3xl overflow-hidden"
          style={{ background: "#0f0f0f", border: "1px solid #222" }}
        >
          {/* Top gradient line */}
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(124,109,250,0.6), transparent)" }} />

          {/* Inner top glow */}
          <div className="absolute top-0 left-0 right-0 h-48 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 50% -20%, rgba(124,109,250,0.08) 0%, transparent 70%)" }} />

          <div className="relative z-10 px-10 py-16 md:px-20 md:py-20 text-center">
            {/* Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#252525] bg-[#141414] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-[10.5px] font-semibold text-muted uppercase tracking-[2px]">Contacto</span>
            </div>

            <h2 className="text-[clamp(1.9rem,5vw,3.2rem)] font-black text-text leading-[1.08] tracking-[-1.5px] mb-5">
              ¿Tenés un proyecto
              <br />
              <span className="gradient-text">en mente?</span>
            </h2>

            <p className="text-muted text-[15px] max-w-md mx-auto leading-relaxed mb-12">
              Contame tu idea y te respondo en menos de 24 horas con una propuesta concreta. Sin vueltas.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-[15px] text-white
                  transition-shadow duration-200 hover:shadow-[0_0_32px_rgba(37,200,100,0.35)]"
                style={{ background: "#128C7E" }}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </motion.a>

              <motion.a
                href="mailto:tu@email.com"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl border border-[#2a2a2a]
                  font-bold text-[15px] text-text hover:border-accent/35 hover:text-accent
                  transition-all duration-200 hover:shadow-[0_0_24px_rgba(124,109,250,0.1)]"
              >
                <svg width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"
                  className="text-muted group-hover:text-accent transition-colors duration-200">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Enviar email
              </motion.a>
            </div>

            <p className="mt-9 text-[11.5px] text-muted/40 tracking-wide">
              Respuesta en menos de 24 hs · Sin compromiso
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
