"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { href: "#servicios", label: "Servicios" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(9,9,9,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(1.5)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center shrink-0
            group-hover:bg-accent-light transition-colors duration-200">
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <polygon points="7,1 2,7 6,7 5,13 12,6 7,6" fill="white" />
            </svg>
          </div>
          <span className="text-[15px] font-bold text-text tracking-tight">
            Alpha<span className="text-accent">Sites</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="text-[13.5px] font-medium text-muted hover:text-text transition-colors duration-200">
              {l.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a href="#contacto"
            className="px-5 py-2.5 rounded-lg bg-accent text-white font-semibold text-[13.5px]
              hover:bg-accent-light transition-all duration-200
              hover:shadow-[0_0_20px_rgba(124,109,250,0.4)] hover:-translate-y-px">
            Hablemos
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px]"
          aria-label="Menu"
        >
          <span className={`w-5 h-[1.5px] bg-text origin-center transition-all duration-300
            ${open ? "rotate-45 translate-y-[6.5px]" : ""}`} />
          <span className={`w-5 h-[1.5px] bg-text transition-all duration-300
            ${open ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`w-5 h-[1.5px] bg-text origin-center transition-all duration-300
            ${open ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.22, ease: "easeInOut" }}
        className="overflow-hidden md:hidden border-t border-[#181818]"
        style={{ background: "rgba(9,9,9,0.98)", backdropFilter: "blur(20px)" }}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="py-3 text-[15px] font-medium text-muted hover:text-text
                transition-colors duration-150 border-b border-[#181818] last:border-0">
              {l.label}
            </a>
          ))}
          <a href="#contacto" onClick={() => setOpen(false)}
            className="mt-3 py-3 rounded-xl bg-accent text-white font-semibold text-center
              text-[15px] hover:bg-accent-light transition-colors duration-200">
            Hablemos
          </a>
        </div>
      </motion.div>
    </motion.nav>
  );
}
