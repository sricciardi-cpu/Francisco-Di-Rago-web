"use client";

export default function Footer() {
  return (
    <footer className="border-t border-[#141414] py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center
            group-hover:bg-accent-light transition-colors duration-200">
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
              <polygon points="7,1 2,7 6,7 5,13 12,6 7,6" fill="white" />
            </svg>
          </div>
          <span className="text-[13.5px] font-bold text-text tracking-tight">
            Alpha<span className="text-accent">Sites</span>
          </span>
        </a>

        <p className="text-[11.5px] text-muted/45">
          &copy; 2026 AlphaSites
        </p>

        <div className="flex items-center gap-6">
          {["#servicios", "#portfolio", "#contacto"].map((href) => (
            <a key={href} href={href}
              className="text-[12px] text-muted/60 hover:text-muted transition-colors duration-200 capitalize">
              {href.replace("#", "")}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
