import { motion } from "motion/react";
import { Handshake, ShieldCheck, BellRing, TrendingUp } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

const values = [
  {
    icon: Handshake,
    title: "Confianza",
    accent: "#121ccf",
    text: "Te explicamos cada cobertura con claridad, sin letra pequeña ni costos ocultos.",
  },
  {
    icon: ShieldCheck,
    title: "Protección",
    accent: "#4CAF50",
    text: "Comparamos entre más de 13 aseguradoras para encontrar la cobertura que de verdad necesitas.",
  },
  {
    icon: BellRing,
    title: "Accesibilidad",
    accent: "#FF8A65",
    text: "Sin contestadores ni esperas eternas: te responde directamente nuestro equipo.",
  },
  {
    icon: TrendingUp,
    title: "Crecimiento",
    accent: "#9C27B0",
    text: "Acompañamos a tu empresa a medida que crece, ajustando tus pólizas en cada etapa.",
  },
];

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.25, 1, 0.5, 1] as const },
});

export default function NosotrosSection() {
  return (
    <section id="nosotros" className="px-4 sm:px-8 md:px-16 bg-white py-16 md:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_1fr] items-center gap-14 lg:gap-20">
        {/* Message + values */}
        <div className="text-left">
          <motion.span
            {...reveal(0)}
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue/[0.06] border border-brand-blue/15 px-3.5 py-1.5 mb-5"
          >
            <span className="h-2 w-2 rounded-full bg-brand-blue" />
            <span className="text-[11px] md:text-xs font-extrabold text-brand-blue tracking-wide">Quiénes somos</span>
          </motion.span>

          <motion.h2
            {...reveal(0.06)}
            className="font-display font-extrabold text-[#0F1740] text-4xl md:text-5xl xl:text-[3.5rem] leading-[1.05] tracking-tight"
          >
            ¿Por qué <span className="text-brand-blue">escogernos?</span>
          </motion.h2>

          <motion.p
            {...reveal(0.12)}
            className="mt-5 text-base md:text-lg text-slate-600 font-medium leading-relaxed max-w-xl"
          >
            Trabajamos cada día para acompañar a las medianas empresas de Colombia en la gestión de sus seguros y servicios relacionados de forma integral.
          </motion.p>

          <div className="mt-9 grid sm:grid-cols-2 gap-3 md:gap-4">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  {...reveal(0.16 + i * 0.06)}
                  whileHover={{ y: -6, transition: { duration: 0.3 } }}
                  style={{ ["--accent" as string]: value.accent }}
                  className="process-step-card rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5"
                >
                  <span className="process-step-icon-box w-11 h-11 rounded-2xl bg-[color-mix(in_srgb,var(--accent)_10%,white)] flex items-center justify-center">
                    <Icon className="process-step-icon w-5 h-5 text-[var(--accent)]" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-[#0F1740]">{value.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{value.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Photo composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="relative mx-auto w-full max-w-[26rem] lg:max-w-[28rem] px-6 sm:px-10 lg:px-0"
        >
          <div className="absolute -inset-10 rounded-full bg-brand-blue/[0.06] blur-3xl pointer-events-none" />

          <div className="relative rounded-[2.5rem] overflow-hidden bg-brand-blue shadow-[0_40px_80px_-30px_rgba(18,28,207,0.45)] aspect-[333/287] lg:aspect-[4/4.2]">
            <img
              src={`${BASE}images/nosotros-cubo-6.png`}
              alt="Familia protegida por Conseguros"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 right-0 sm:right-2 lg:-right-10 w-28 sm:w-36 lg:w-40 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-900/10 p-3"
          >
            <img src={`${BASE}images/nosotros-cubo-2.png`} alt="" aria-hidden="true" loading="lazy" className="w-full h-auto" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute -bottom-8 left-0 sm:left-2 lg:-left-12 w-32 sm:w-40 lg:w-44 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-900/10 p-3"
          >
            <img src={`${BASE}images/nosotros-cubo-5.png`} alt="" aria-hidden="true" loading="lazy" className="w-full h-auto" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
