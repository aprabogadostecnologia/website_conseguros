import type { FormEvent, ReactNode } from "react";
import { motion } from "motion/react";
import { AlertCircle, ArrowRight, Check, CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../constants";

// Shared layout and form pieces for the product slides of the hero
// (HeroSlideVehicles, HeroSlideBusiness, HeroSlideHealth, HeroSlideARL).

export const fieldClass =
  "w-full bg-white/[0.06] border border-white/15 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#FF8D36] focus:ring-2 focus:ring-[#FF8D36]/25 transition";

export const selectClass = `${fieldClass} appearance-none cursor-pointer [&>option]:bg-slate-900 [&>option]:text-white`;

export const labelBaseClass = "block text-xs font-bold text-slate-300";
export const labelClass = `${labelBaseClass} mb-2`;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.25, 1, 0.5, 1] as const },
});

interface Bullet {
  title: ReactNode;
  text: ReactNode;
}

interface HeroSlideShellProps {
  eyebrow: string;
  title: string;
  highlight: string;
  bullets: Bullet[];
  whatsappMessage: string;
  children: ReactNode;
}

export function HeroSlideShell({ eyebrow, title, highlight, bullets, whatsappMessage, children }: HeroSlideShellProps) {
  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 xl:gap-16 text-left">
      {/* Message */}
      <div className="w-full lg:w-[46%]">
        <motion.span
          {...fadeUp(0)}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 backdrop-blur px-3.5 py-1.5 mb-5"
        >
          <span className="h-2 w-2 rounded-full bg-[#FF8D36]" />
          <span className="text-[11px] md:text-xs font-extrabold text-white/90 tracking-wide">{eyebrow}</span>
        </motion.span>

        <motion.h2
          {...fadeUp(0.06)}
          className="font-display font-extrabold text-white text-4xl md:text-5xl xl:text-[3.5rem] leading-[1.05] tracking-tight"
        >
          {title}
          <br />
          <span className="text-[#9AA6FF]">{highlight}</span>
        </motion.h2>

        <motion.ul {...fadeUp(0.14)} className="mt-6 md:mt-7 space-y-3.5">
          {bullets.map((bullet, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-0.5 w-6 h-6 shrink-0 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-[#FF8D36]">
                <Check className="w-3.5 h-3.5" strokeWidth={3} />
              </span>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                <strong className="text-white font-bold">{bullet.title}</strong> {bullet.text}
              </p>
            </li>
          ))}
        </motion.ul>

        <motion.a
          {...fadeUp(0.22)}
          href={buildWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-white/80 hover:text-white transition-colors"
        >
          <MessageCircle className="w-4.5 h-4.5 text-emerald-400" />
          <span>¿Prefieres hablar directo? Escríbenos por WhatsApp</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </motion.a>
      </div>

      {/* Form card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.12, ease: [0.25, 1, 0.5, 1] }}
        className="w-full lg:w-[50%] xl:w-[46%] max-w-xl"
      >
        <div className="w-full bg-slate-950/55 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

interface SlideFormProps {
  title: string;
  onSubmit: (e: FormEvent) => void;
  warning: string | null;
  submitLabel: string;
  children: ReactNode;
}

export function SlideForm({ title, onSubmit, warning, submitLabel, children }: SlideFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div>
        <h3 className="text-lg md:text-xl font-extrabold text-white">{title}</h3>
        <p className="mt-1 text-xs md:text-sm text-slate-400 flex items-center gap-1.5">
          <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
          Un asesor te responde por WhatsApp
        </p>
      </div>

      {children}

      {warning && (
        <div role="alert" className="p-3 bg-red-500/10 border border-red-500/25 rounded-2xl flex items-center gap-2 text-red-300 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="font-semibold">{warning}</span>
        </div>
      )}

      <button
        type="submit"
        className="group w-full flex items-center justify-center gap-2.5 bg-[#FF8D36] hover:bg-[#f07f26] text-[#0F1740] py-3.5 rounded-full text-sm md:text-[15px] font-extrabold shadow-xl shadow-orange-500/25 transition-all active:scale-[0.99] cursor-pointer"
      >
        <MessageCircle className="w-4.5 h-4.5" />
        {submitLabel}
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}

interface ChoiceButtonProps {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}

export function ChoiceButton({ active, onClick, children, className = "" }: ChoiceButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-2xl border text-sm font-bold transition-all cursor-pointer ${
        active
          ? "bg-white text-[#0F1740] border-white shadow-lg shadow-black/20"
          : "bg-white/[0.06] text-slate-300 border-white/15 hover:text-white hover:bg-white/10"
      } ${className}`}
    >
      {children}
    </button>
  );
}

interface SlideSuccessProps {
  message: ReactNode;
  whatsappUrl: string;
  onReset: () => void;
  onBack: () => void;
}

export function SlideSuccess({ message, whatsappUrl, onReset, onBack }: SlideSuccessProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-5"
    >
      <div className="pt-2">
        <div className="w-14 h-14 rounded-full bg-emerald-400/15 text-emerald-300 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl md:text-2xl font-extrabold text-white">¡Ya casi está!</h3>
        <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-sm mx-auto">{message}</p>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 rounded-full text-sm font-extrabold transition-colors"
      >
        <MessageCircle className="w-4.5 h-4.5" />
        Abrir WhatsApp de nuevo
      </a>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={onReset}
          className="py-3 px-4 rounded-full bg-white/[0.06] hover:bg-white/10 border border-white/15 text-white text-sm font-bold transition-colors cursor-pointer"
        >
          Nueva solicitud
        </button>
        <button
          type="button"
          onClick={onBack}
          className="py-3 px-4 rounded-full bg-white hover:bg-slate-100 text-[#0F1740] text-sm font-extrabold transition-colors cursor-pointer"
        >
          Ver otros seguros
        </button>
      </div>
    </motion.div>
  );
}
