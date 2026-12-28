import { useState } from "react";
import { motion } from "motion/react";
import { Car, Building2, HeartPulse, ShieldCheck, ArrowRight, ArrowUpRight, MessageCircle, Check } from "lucide-react";
import { buildWhatsAppUrl, SHOW_QUOTER, TRAJECTORY_STATS } from "../constants";

interface HeroSlideWelcomeProps {
  onSelectSlide: (index: number) => void;
  onScrollToContact: () => void;
}

// `id` matches the hero slide index in App.tsx
const categories = [
  {
    id: 1,
    title: "Auto y moto",
    badge: "Movilidad",
    desc: "Todo riesgo y responsabilidad civil para tu carro o moto.",
    icon: Car,
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 3,
    title: "Salud",
    badge: "Bienestar",
    desc: "Medicina prepagada y pólizas de salud para ti, tu familia o tu equipo.",
    icon: HeartPulse,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 2,
    title: "Empresarial",
    badge: "Patrimonio",
    desc: "Multirriesgo, responsabilidad civil y cumplimiento para tu negocio.",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 4,
    title: "ARL",
    badge: "SST & Ley",
    desc: "Intermediación y acompañamiento en seguridad laboral sin costo.",
    icon: ShieldCheck,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600",
  },
];

const highlights = [
  "Comparamos 13+ aseguradoras",
  "Te acompañamos en el siniestro",
  "Asesoría personalizada",
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 1, 0.5, 1] as const },
});

export default function HeroSlideWelcome({ onSelectSlide, onScrollToContact }: HeroSlideWelcomeProps) {
  const [highlightCards, setHighlightCards] = useState(false);

  const handleCotizar = () => {
    document.getElementById("hero-seguros")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setHighlightCards(true);
    window.setTimeout(() => setHighlightCards(false), 1600);
  };

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
      {/* Ambient brand glows */}
      <div className="absolute -top-40 -left-32 w-[36rem] h-[36rem] rounded-full bg-brand-blue/[0.07] blur-3xl pointer-events-none" />
      <div className="absolute top-20 -right-40 w-[30rem] h-[30rem] rounded-full bg-[#FF8D36]/[0.08] blur-3xl pointer-events-none" />

      <div className={`relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 pt-[100px] md:pt-[112px] pb-14 md:pb-16 ${
        SHOW_QUOTER ? "" : "lg:min-h-[clamp(640px,100svh,860px)] lg:flex lg:flex-col lg:justify-center"
      }`}>
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-12">
          {/* Message */}
          <div className="w-full lg:w-[58%] text-left">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 shadow-sm px-3.5 py-1.5 mb-5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue/50" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue" />
              </span>
              <span className="text-xs font-extrabold text-slate-600 tracking-wide">
                Asesores en seguros en Colombia
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="font-display font-extrabold text-[#0F1740] text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4rem] xl:text-[4.5rem] tracking-tight"
            >
              Compara. Elige.
              <br />
              <span className="text-brand-blue">Asegúrate.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-5 text-base md:text-lg xl:text-xl text-slate-600 font-medium leading-relaxed max-w-xl"
            >
              Comparamos por ti entre más de 13 aseguradoras de Colombia y te acompañamos en cada paso, desde la elección de tu póliza hasta el siniestro.
            </motion.p>

            <motion.div {...fadeUp(0.24)} className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={SHOW_QUOTER ? handleCotizar : onScrollToContact}
                className="group inline-flex items-center justify-center gap-2.5 pl-6 pr-2 py-2 rounded-full bg-[#FF8D36] hover:bg-[#f07f26] text-[#0F1740] font-extrabold text-sm md:text-[15px] shadow-xl shadow-orange-500/25 transition-all active:scale-[0.98] cursor-pointer"
              >
                {SHOW_QUOTER ? "Cotizar ahora" : "Habla con un asesor"}
                <span className="w-9 h-9 rounded-full bg-white/35 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <a
                href={buildWhatsAppUrl(SHOW_QUOTER ? "Hola Conseguros, quiero cotizar un seguro" : "Hola Conseguros, quiero asesoría para elegir un seguro")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-[#0F1740] font-extrabold text-sm md:text-[15px] transition-all"
              >
                <MessageCircle className="w-4.5 h-4.5 text-emerald-500" />
                Escríbenos por WhatsApp
              </a>
            </motion.div>

            {/* Track record */}
            <motion.dl
              {...fadeUp(0.32)}
              className="mt-8 grid grid-cols-3 max-w-lg divide-x divide-slate-200"
            >
              {TRAJECTORY_STATS.map((stat, i) => (
                <div key={stat.label} className={i === 0 ? "pr-3" : "px-3 md:px-5"}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl md:text-3xl xl:text-4xl font-black leading-none text-brand-blue">
                    +{stat.value.toLocaleString("es-CO")}
                  </dd>
                  <dd aria-hidden="true" className="mt-1.5 text-xs font-extrabold uppercase tracking-[0.04em] sm:tracking-[0.1em] text-slate-600 leading-tight">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Brand visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
            className="hidden lg:flex w-[42%] justify-center"
          >
            <div className={`relative w-full aspect-square ${SHOW_QUOTER ? "max-w-[24rem]" : "max-w-[24rem] xl:max-w-[29rem]"}`}>
              <div className="absolute inset-6 rounded-full bg-gradient-to-br from-brand-blue/10 via-white to-[#FF8D36]/10 border border-white shadow-[0_40px_80px_-40px_rgba(18,28,207,0.35)]" />
              <div className="absolute inset-16 rounded-full border border-dashed border-brand-blue/15" />
              <img
                src={`${import.meta.env.BASE_URL}images/log%20sin%20fondo.png`}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 m-auto w-[58%] h-[58%] object-contain drop-shadow-[0_16px_30px_rgba(18,28,207,0.15)]"
              />

              {highlights.map((text, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: i === 1 ? -16 : 16 }}
                  animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
                  transition={{
                    opacity: { delay: 0.45 + i * 0.12, duration: 0.5 },
                    x: { delay: 0.45 + i * 0.12, duration: 0.5 },
                    y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 },
                  }}
                  className={`absolute flex items-center gap-2.5 rounded-2xl bg-white/90 backdrop-blur border border-slate-100 shadow-lg shadow-slate-900/5 pl-2 pr-4 py-2 ${
                    ["top-[8%] -right-4", "top-[46%] -left-10", "bottom-[8%] right-0"][i]
                  }`}
                >
                  <span className={`w-7 h-7 rounded-xl flex items-center justify-center ${i === 1 ? "bg-[#FF8D36]/15 text-[#FF8D36]" : "bg-brand-blue/10 text-brand-blue"}`}>
                    <Check className="w-4 h-4" strokeWidth={3} />
                  </span>
                  <span className="text-[13px] font-extrabold text-[#0F1740] whitespace-nowrap">{text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Insurance lines: entry point to the quote slides */}
        {SHOW_QUOTER && (
        <div id="hero-seguros" className="mt-10 md:mt-11 scroll-mt-28">
          <motion.p
            {...fadeUp(0.4)}
            className="text-xs md:text-sm font-extrabold uppercase tracking-[0.2em] text-slate-500 mb-3.5"
          >
            ¿Qué quieres asegurar?
          </motion.p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectSlide(cat.id)}
                  {...fadeUp(0.45 + i * 0.07)}
                  className={`group relative overflow-hidden rounded-3xl h-[150px] sm:h-[175px] lg:h-[180px] text-left bg-slate-900 shadow-lg shadow-slate-900/10 hover:shadow-2xl hover:shadow-brand-blue/20 hover:-translate-y-1 transition-[transform,box-shadow] duration-300 cursor-pointer ${
                    highlightCards ? "ring-4 ring-[#FF8D36]/60" : "ring-0"
                  }`}
                >
                  <img
                    src={cat.image}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/10" />

                  <div className="relative h-full flex flex-col justify-between p-4 md:p-5">
                    <div className="flex items-start justify-between">
                      <span className="w-9 h-9 md:w-10 md:h-10 rounded-2xl bg-white/15 backdrop-blur border border-white/20 flex items-center justify-center text-white">
                        <Icon className="w-4.5 h-4.5 md:w-5 md:h-5" />
                      </span>
                      <span className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#FF8D36] group-hover:border-[#FF8D36] transition-colors">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
                      </span>
                    </div>

                    <div>
                      <span className="block text-[9px] md:text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-200 mb-1">
                        {cat.badge}
                      </span>
                      <h3 className="text-lg md:text-xl lg:text-2xl font-black text-white leading-tight">{cat.title}</h3>
                      <p className="hidden sm:block text-xs md:text-[13px] text-slate-300 font-medium leading-snug mt-1.5 line-clamp-2">
                        {cat.desc}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
