import { useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckSquare, ArrowRight, Award, BookOpen, ClipboardList, Layers, LifeBuoy, Search, Sparkles } from "lucide-react";
import { AdvisoryStep } from "../types";
import { closePanel, openPanel, useHash } from "../hashPanel";
import { useDialog } from "../useDialog";

export default function ProcessSection() {
  const hash = useHash();
  const panelRef = useRef<HTMLDivElement>(null);

  const steps: AdvisoryStep[] = [
    {
      id: "step1",
      number: "Paso 01",
      title: "Diligencias el perfil",
      description: "Analizamos tu entorno en 5 minutos para perfilar tus riesgos clave.",
      badgeBg: "bg-[#FFF3EF]",
      textCol: "text-[#B23C17]",
      accentColor: "#FF8A65",
      icon: ClipboardList,
      details: [
        "Identificación de clasificación ARL de los colaboradores.",
        "Segmentación geográfica de oficinas, bodegas o depósitos.",
        "Inventario estimado de activos fijos, maquinaria y TI.",
        "Cruces rápidos con siniestralidad histórica empresarial."
      ]
    },
    {
      id: "step2",
      number: "Paso 02",
      title: "Analizamos el mercado",
      description: "Cotizamos en paralelo con las aseguradoras AAA más sólidas del país.",
      badgeBg: "bg-[#E8E9FF]",
      textCol: "text-brand-blue",
      accentColor: "#121ccf",
      icon: Search,
      details: [
        "Envío de cotizaciones simultáneas a Sura, AXA Colpatria, Allianz y Mapfre.",
        "Negociación directa de primas en bloque aprovechando nuestro volumen.",
        "Auditoría técnica de deducibles para evitar cobros sorpresa.",
        "Redacción estricta para eliminar cláusulas de exclusión ambiguas."
      ]
    },
    {
      id: "step3",
      number: "Paso 03",
      title: "Filtramos un Top 3",
      description: "Depuramos y seleccionamos exclusivamente las 3 mejores opciones técnicas.",
      badgeBg: "bg-[#F3E5F5]",
      textCol: "text-[#9C27B0]",
      accentColor: "#9C27B0",
      icon: Layers,
      details: [
        "Descarte inmediato de ofertas con garantías de retención excesivas.",
        "Elaboración de un comparativo interactivo cara a cara.",
        "Recepción de asesoría en español directo y sin tecnicismos legales redundantes.",
        "Calificación de solvencia operativa de los talleres de reparación asignados."
      ]
    },
    {
      id: "step4",
      number: "Paso 04",
      title: "Tú decides y gestionamos",
      description: "Eliges la opción perfecta y nosotros nos encargamos del papeleo digital.",
      badgeBg: "bg-[#E8F5E9]",
      textCol: "text-[#2E7D32]",
      accentColor: "#4CAF50",
      icon: Award,
      details: [
        "Firma digital segura y ágil sin requerir traslados físicos.",
        "Emisión prioritaria de pólizas y facturas integradas en 24 horas.",
        "Carga automática al módulo de alertas preventivas de renovación.",
        "Acompañamiento en siniestros y reclamos complejos, según el alcance de tu póliza."
      ]
    },
    {
      id: "step_siniestro",
      number: "Paso 05",
      title: "Te acompañamos en el siniestro",
      description: "Activamos protocolos inmediatos de soporte para mitigar impactos financieros.",
      badgeBg: "bg-red-50",
      textCol: "text-red-700",
      accentColor: "#ef4444",
      icon: LifeBuoy,
      details: [
        "Defensa técnica y jurídica in situ en caso de accidentes graves.",
        "Asistencia inmediata para grúas, auxilio vial o médico nacional.",
        "Radicación veloz de reclamación ante aseguradoras en 2 horas.",
        "Seguimiento diario del estatus de reclamación e indemnizaciones."
      ]
    }
  ];

  const activeStep = steps.find((s) => hash === `proceso-${s.id}`);
  useDialog(panelRef, closePanel, !!activeStep);

  return (
    <section className="py-12 md:py-14 px-8 md:px-16 bg-surface relative overflow-hidden">
      <style>{`
        @keyframes routeFlow {
          from {
            stroke-dashoffset: 460;
          }
          to {
            stroke-dashoffset: -460;
          }
        }
      `}</style>

      {/* Decorative Organic Connecting Wave for Desktop */}
      <div className="absolute left-[8%] right-[8%] top-[55%] -translate-y-1/2 h-32 hidden lg:block pointer-events-none z-0">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 1000 100" fill="none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="process-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF8A65" />
              <stop offset="25%" stopColor="#121ccf" />
              <stop offset="50%" stopColor="#9C27B0" />
              <stop offset="75%" stopColor="#4CAF50" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          
          {/* Subtle dashed guiding wave */}
          <path
            d="M 0 50 C 125 -10, 125 110, 250 50 C 375 -10, 375 110, 500 50 C 625 -10, 625 110, 750 50 C 875 -10, 875 110, 1000 50"
            stroke="url(#process-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="14 12"
            className="opacity-30"
          />

          {/* Flowing animated light energy runner */}
          <path
            d="M 0 50 C 125 -10, 125 110, 250 50 C 375 -10, 375 110, 500 50 C 625 -10, 625 110, 750 50 C 875 -10, 875 110, 1000 50"
            stroke="url(#process-grad)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="100 400"
            filter="url(#glow)"
            className="opacity-90"
            style={{
              animation: "routeFlow 10s linear infinite"
            }}
          />
        </svg>
      </div>

      {/* Decorative Serpentine Connecting Wave for Mobile/Tablet */}
      <div className="absolute left-1/2 top-[18%] bottom-[5%] w-24 -translate-x-1/2 lg:hidden pointer-events-none z-0">
        <svg className="w-full h-full overflow-visible" fill="none" preserveAspectRatio="none" viewBox="0 0 100 1000">
          {/* guiding wave */}
          <path
            d="M 50 0 C 10 100, 90 150, 50 250 C 10 350, 90 400, 50 500 C 10 600, 90 650, 50 750 C 10 850, 90 900, 50 1000"
            stroke="url(#process-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="14 12"
            className="opacity-25"
          />
          {/* glowing runner */}
          <path
            d="M 50 0 C 10 100, 90 150, 50 250 C 10 350, 90 400, 50 500 C 10 600, 90 650, 50 750 C 10 850, 90 900, 50 1000"
            stroke="url(#process-grad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="80 500"
            filter="url(#glow)"
            className="opacity-80"
            style={{
              animation: "routeFlow 14s linear infinite"
            }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-blue font-extrabold tracking-[0.25em] text-sm md:text-base uppercase block mb-4">
            PROCEDIMIENTO CLARO
          </span>
          <h2 className="font-display font-extrabold text-[#0F1740] text-4xl md:text-5xl xl:text-[3.5rem] leading-[1.05] mb-6 tracking-tight text-balance">
            ¿Cómo funciona nuestra asesoría proactiva?
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto text-base md:text-lg font-medium leading-relaxed">
            Desde la primera consulta virtual gratuita hasta el acompañamiento legal de siniestralidad. Siempre estamos de tu lado.
          </p>
        </div>

        {/* Steps Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
          {steps.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -6 }}
              style={{ ["--accent" as string]: item.accentColor }}
              className="process-step-card bg-white/92 backdrop-blur-md p-6 rounded-[2rem] border border-gray-100/90 shadow-xs flex flex-col items-center text-center relative group"
            >
              <div className="process-step-icon-box w-16 h-16 bg-slate-50/80 rounded-2xl flex items-center justify-center mb-5 shadow-xs border border-gray-100/30">
                <item.icon className="process-step-icon w-7 h-7 text-gray-700" />
              </div>

              <span className={`process-step-badge px-4 py-1.5 ${item.badgeBg} ${item.textCol} text-sm font-black rounded-full mb-5`}>
                {item.number}
              </span>

              <h3 className="text-xl font-bold text-[#0F1740] mb-6 leading-snug">
                {item.title}
              </h3>

              <button
                onClick={() => openPanel(`proceso-${item.id}`)}
                className="mt-auto min-h-11 text-slate-600 text-sm font-semibold flex items-center hover:text-brand-blue transition-colors group/btn cursor-pointer"
              >
                Ver más detalles
                <ArrowRight className="w-4 h-4 ml-1.5 shrink-0 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Detail Centered Modal (portal a body para escapar del stacking context de la sección) */}
        {createPortal(
        <AnimatePresence>
          {activeStep && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-slate-950/40 backdrop-blur-sm"
            >
              {/* Back drop click closer */}
              <div className="absolute inset-0" onClick={closePanel} />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } }}
                transition={{ type: "spring", damping: 30, stiffness: 220 }}
                ref={panelRef}
                tabIndex={-1}
                role="dialog"
                aria-modal="true"
                aria-labelledby="process-title"
                className="relative outline-none w-full max-w-3xl bg-white max-h-[90vh] md:max-h-[85vh] shadow-2xl rounded-[2.5rem] p-6 md:p-10 flex flex-col justify-between overflow-y-auto z-10"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-6 mb-6">
                    <div className="flex items-center space-x-3">
                      <span className={`px-4 py-1.5 shrink-0 text-xs font-bold rounded-full ${activeStep.badgeBg} ${activeStep.textCol}`}>
                        {activeStep.number}
                      </span>
                      <h2 id="process-title" className="text-xl sm:text-2xl font-extrabold text-[#0F1740] tracking-tight">{activeStep.title}</h2>
                    </div>
                    <button
                      onClick={closePanel}
                      aria-label="Cerrar"
                      className="shrink-0 w-11 h-11 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-base text-gray-600 mb-8 font-medium leading-relaxed">
                    {activeStep.description}
                  </p>

                  <div className="space-y-6">
                    <div className="text-xs font-bold text-slate-600 uppercase tracking-widest flex items-center select-none">
                      <Sparkles className="w-4.5 h-4.5 mr-1.5 text-brand-blue" />
                      Estructura del proceso Conseguros
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2">
                      {activeStep.details.map((detail, idx) => (
                        <div
                          key={idx}
                          className="flex items-start bg-slate-50 p-4.5 rounded-2xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/50 transition-all duration-300 shadow-2xs"
                        >
                          <div className={`p-1 rounded-lg mr-3 shrink-0 ${activeStep.badgeBg} ${activeStep.textCol} flex items-center justify-center`}>
                            <CheckSquare className="w-4.5 h-4.5" />
                          </div>
                          <span className="text-sm font-semibold text-gray-700 leading-relaxed">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 p-5 rounded-2xl bg-blue-50 border border-blue-100 flex items-start space-x-4 text-brand-blue">
                    <BookOpen className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider">Beneficios Clave</div>
                      <p className="text-xs text-blue-900/85 mt-1.5 leading-relaxed font-medium">
                        Evaluamos riesgos complementarios sin cobro adicional, asegurando que tu PYME adquiera solamente las coberturas requeridas por ley o por sanidad de negocio.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-100 mt-8 flex justify-end">
                  <button
                    onClick={closePanel}
                    className="w-full md:w-auto px-8 py-4 bg-brand-blue text-white cursor-pointer rounded-full font-bold text-sm transition-all text-center flex items-center justify-center space-x-2 hover:brightness-105 active:scale-[0.98]"
                  >
                    <span>Cerrar detalle</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body)}
      </div>
    </section>
  );
}
