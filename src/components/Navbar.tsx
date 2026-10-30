import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, ShieldAlert, MessageCircle } from "lucide-react";
import { ConsultationRequest } from "../types";
import { buildWhatsAppUrl } from "../constants";

interface NavbarProps {
  onOpenWizard: () => void;
  onSaveConsultation: (req: ConsultationRequest) => void;
  onOpenSiniestro: () => void;
}

// Ordered as they appear on the page. "inicio" is the hero, where the quote forms live.
const NAV_LINKS = [
  { id: "inicio", label: "Cotiza" },
  { id: "nosotros", label: "Nosotros" },
  { id: "nuestros-servicios", label: "Servicios" },
  { id: "proceso", label: "Proceso" },
  { id: "contacto", label: "Contacto" },
];

// Height reserved for the floating header when scrolling to a section.
const HEADER_OFFSET = 88;

export default function Navbar({ onOpenWizard, onOpenSiniestro }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState("inicio");

  // Compact state + active section tracking
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 12);

      let current = "inicio";
      for (const link of NAV_LINKS.slice(1)) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top - HEADER_OFFSET - 40 <= 0) {
          current = link.id;
        }
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Lock page scroll and allow Escape while the mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  const handleScroll = (id: string) => {
    setMobileMenuOpen(false);
    if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (!element) return;

    // Sections above the target load lazily and grow while we scroll, so keep
    // re-aiming at the target for a short while if its position shifts.
    const targetTop = () => element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    let lastTarget = targetTop();
    window.scrollTo({ top: lastTarget, behavior: "smooth" });

    const startedAt = performance.now();
    const follow = () => {
      const next = targetTop();
      if (Math.abs(next - lastTarget) > 2) {
        lastTarget = next;
        window.scrollTo({ top: next, behavior: "smooth" });
      }
      if (performance.now() - startedAt < 2000) requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);
  };

  return (
    <>
      <header className="sticky top-0 z-45 px-3 sm:px-6 lg:px-10 pt-3 pb-2 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-7xl mx-auto flex items-center justify-between gap-4 rounded-full border pl-4 pr-2 sm:pl-6 lg:pl-7 transition-all duration-300 ${
            isScrolled
              ? "py-1.5 bg-white/95 border-slate-200/80 shadow-[0_10px_30px_-12px_rgba(15,23,64,0.25)]"
              : "py-2 bg-white/80 border-slate-200/60 shadow-[0_4px_20px_-12px_rgba(15,23,64,0.15)]"
          } backdrop-blur-xl`}
        >
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleScroll("inicio")}
            className="flex items-center shrink-0 cursor-pointer select-none"
            aria-label="Conseguros, ir al inicio"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/conegurosSinFondo.png`}
              alt="Conseguros"
              className={`w-auto object-contain transition-all duration-300 ${isScrolled ? "h-9 md:h-11" : "h-10 md:h-13"}`}
              referrerPolicy="no-referrer"
            />
          </button>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleScroll(link.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative px-4 py-2 rounded-full text-[14px] font-bold transition-colors cursor-pointer ${
                    isActive ? "text-brand-blue" : "text-slate-600 hover:text-[#0F1740] hover:bg-slate-100/70"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-brand-blue/[0.08] ring-1 ring-brand-blue/15"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Header CTAs */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSiniestro}
              className="group flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-full text-[12px] font-extrabold text-rose-600 bg-rose-50 hover:bg-rose-600 hover:text-white border border-rose-200 hover:border-rose-600 transition-all cursor-pointer"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75 group-hover:bg-white" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500 group-hover:bg-white" />
              </span>
              <span>¿Tuviste un accidente?</span>
            </button>

            <button
              type="button"
              onClick={onOpenWizard}
              className="group flex items-center gap-2 pl-5 pr-1.5 py-1.5 rounded-full bg-brand-blue hover:bg-[#0d15a8] text-white text-[13px] font-extrabold shadow-lg shadow-brand-blue/25 transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>Agenda tu asesoría</span>
              <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>

          {/* Mobile: urgencia + hamburger */}
          <div className="lg:hidden flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenSiniestro}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-gradient-to-r from-rose-500 to-red-600 text-white shadow-[0_3px_12px_rgba(244,63,94,0.3)] active:scale-[0.95] transition-all animate-attention cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[10px] font-black uppercase tracking-wider">Urgencia</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100/80 hover:bg-slate-200/80 text-[#0F1740] transition-colors cursor-pointer"
              aria-label="Abrir menú"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex justify-end lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
            <motion.div
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: [0.25, 1, 0.5, 1], duration: 0.35 }}
              className="relative w-[85%] max-w-sm bg-white h-full flex flex-col shadow-2xl rounded-l-[2rem]"
            >
              <div className="flex items-center justify-between px-6 pt-6 pb-5 border-b border-slate-100">
                <img
                  src={`${import.meta.env.BASE_URL}images/conegurosSinFondo.png`}
                  alt="Conseguros"
                  className="h-10 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                  aria-label="Cerrar menú"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-1" aria-label="Navegación móvil">
                {NAV_LINKS.map((link, i) => {
                  const isActive = activeId === link.id;
                  return (
                    <motion.button
                      key={link.id}
                      type="button"
                      onClick={() => handleScroll(link.id)}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.04 }}
                      className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-left text-lg font-extrabold transition-colors cursor-pointer ${
                        isActive ? "bg-brand-blue/[0.07] text-brand-blue" : "text-[#0F1740] hover:bg-slate-50"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight className={`w-4 h-4 ${isActive ? "opacity-100" : "opacity-30"}`} />
                    </motion.button>
                  );
                })}
              </nav>

              <div className="px-6 pt-4 pb-6 border-t border-slate-100 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenWizard();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-brand-blue hover:bg-[#0d15a8] text-white py-3.5 rounded-full font-extrabold text-sm shadow-lg shadow-brand-blue/25 transition-all cursor-pointer"
                >
                  Agenda tu asesoría
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={buildWhatsAppUrl("Hola Conseguros, quiero hablar con un asesor.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-bold text-sm text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Escríbenos por WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSiniestro();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-bold text-sm text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
                  </span>
                  Reportar siniestro
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
