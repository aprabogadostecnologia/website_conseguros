import { useState, useEffect, useRef, ElementType } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Car, HardHat, FileClock, Phone, ArrowLeft, ArrowRight, ShieldCheck, UserCheck, UserPlus } from "lucide-react";
import { buildWhatsAppUrl } from "../constants";

interface SiniestroModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Contact {
  agency: string;
  phone: string;
  featured?: boolean;
}

interface SiniestroType {
  id: string;
  name: string;
  hint: string;
  icon: ElementType;
  coverage?: { name: string; description: string };
  steps: string[];
  contacts: Contact[];
}

const SINIESTRO_TYPES: SiniestroType[] = [
  {
    id: "automovil",
    name: "Accidente de tránsito",
    hint: "Choques, daños o robo de vehículos",
    icon: Car,
    coverage: {
      name: "Póliza Todo Riesgo Autos",
      description: "Cubre daños propios, pérdidas totales y robo del vehículo de la empresa.",
    },
    steps: [
      "Mantén la calma, enciende las luces de parqueo y pon los triángulos de seguridad.",
      "Verifica si hay heridos. Si los hay, llama de inmediato al 123 y no muevas a las personas heridas ni los vehículos.",
      "Toma fotos detalladas de los vehículos, las placas, la señalización vial y el entorno.",
      "No asumas culpas ni firmes acuerdos económicos. Espera a la aseguradora o asesórate legalmente de inmediato.",
      "Permanece en el lugar hasta que lleguen las autoridades y se elabore el reporte oficial.",
    ],
    contacts: [
      { agency: "Conseguros Urgencias Viales", phone: "+57 (310) 555-0199", featured: true },
      { agency: "Seguros SURA", phone: "#434 o 01 8000 51 8888" },
      { agency: "AXA Colpatria", phone: "#247 o 01 8000 513 000" },
      { agency: "Allianz Seguros", phone: "#265 o 01 8000 514 400" },
      { agency: "Mapfre Colombia", phone: "#324 o 01 8000 970 020" },
    ],
  },
  {
    id: "salud_sst",
    name: "Accidente de trabajo",
    hint: "Lesiones de un trabajador en sus labores",
    icon: HardHat,
    coverage: {
      name: "Administradora de Riesgos Laborales (ARL)",
      description: "Cubre atención médica al 100% y prestaciones por incapacidad temporal o permanente.",
    },
    steps: [
      "Presta los primeros auxilios básicos: lo primero es la vida del trabajador.",
      "Comunícate de inmediato con la ARL para solicitar atención médica y el traslado a un centro especializado.",
      "Notifica al jefe directo, al encargado de SST y a tu intermediario de ARL o abogado. Si no tienes, escríbenos.",
      "Reporta el accidente a la ARL diligenciando el formulario FURAT dentro de las 48 horas hábiles siguientes.",
    ],
    contacts: [
      { agency: "Soporte Conseguros SST", phone: "+57 (312) 444-0280", featured: true },
      { agency: "ARL SURA", phone: "01 8000 511 414" },
      { agency: "ARL Positiva", phone: "01 8000 111 170" },
      { agency: "ARL Bolívar", phone: "01 8000 123 322" },
      { agency: "ARL Seguros Alfa", phone: "01 8000 122 532" },
    ],
  },
  {
    id: "reclamacion",
    name: "Reclamación pendiente",
    hint: "Seguimiento a un caso ya reportado",
    icon: FileClock,
    steps: [],
    contacts: [],
  },
];

const ease = [0.25, 1, 0.5, 1] as const;

// The first number before an "o" is the one we dial; strip spaces and formatting.
const toTel = (phone: string) => phone.split(" o ")[0].replace(/[\s()\-]/g, "").replace("#", "%23");

const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.156 5.156 0 11.487 0c3.069.001 5.95 1.192 8.113 3.359s3.355 5.047 3.353 8.117c-.003 6.326-5.157 11.482-11.487 11.482-2.001 0-3.971-.521-5.719-1.517L0 24zm6.59-4.846c1.6.95 3.1 1.45 4.881 1.458 5.176 0 9.385-4.207 9.388-9.392.002-2.511-.973-4.87-2.748-6.649-1.776-1.779-4.137-2.757-6.65-2.759-5.176 0-9.386 4.207-9.389 9.393-.001 1.83.493 3.385 1.477 4.966l-.997 3.642 3.738-.981c.001 0 .001 0 0 0zm10.74-6.853c-.3-.15-1.78-.88-2.05-.98-.28-.1-.47-.15-.67.15-.2.3-.77.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.5-1-.89-1.66-2-1.86-2.3-.2-.3-.02-.47.13-.62.14-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.67-1.62-.92-2.22-.25-.6-.5-.52-.67-.53l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51s1.08 2.92 1.23 3.12c.15.2 2.13 3.25 5.17 4.56.72.31 1.28.5 1.72.64.73.23 1.39.2 1.92.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.08-.13-.28-.2-.58-.35z" />
  </svg>
);

export default function SiniestroModal({ isOpen, onClose }: SiniestroModalProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const current = SINIESTRO_TYPES.find((t) => t.id === selectedId) ?? null;
  const selectedRef = useRef(selectedId);
  selectedRef.current = selectedId;

  // Lock page scroll; Escape goes back one step, then closes.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (selectedRef.current === null) onClose();
      else setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const emergencyMessage = current
    ? `Hola Conseguros, necesito asistencia prioritaria por un siniestro: *${current.name}*${
        current.coverage ? ` (cobertura: *${current.coverage.name}*)` : ""
      }. Agradezco el contacto de un asesor.`
    : "Hola Conseguros, acabo de tener una emergencia y necesito asesoría prioritaria.";

  const reclamacionMessage = (isClient: boolean) =>
    isClient
      ? "Hola Conseguros, soy cliente y tengo una reclamación pendiente. Quisiera conocer el estado o dar seguimiento a mi caso."
      : "Hola Conseguros, aún no soy cliente pero tengo una reclamación o inquietud pendiente sobre una póliza. Quisiera más información.";

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="siniestro-title">
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Panel */}
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", ease, duration: 0.4 }}
        className="relative w-full sm:w-[92%] max-w-[30rem] h-full bg-white flex flex-col shadow-2xl sm:rounded-l-[2rem] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 sm:pt-7 pb-5 border-b border-slate-100">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 border border-rose-200/70 px-3 py-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
              </span>
              <span className="text-[11px] font-extrabold text-rose-600 tracking-wide">Centro de asistencia de siniestros</span>
            </span>
            <h2
              id="siniestro-title"
              className="mt-3 font-display font-extrabold text-[#0F1740] text-[1.75rem] sm:text-3xl leading-[1.1] tracking-tight"
            >
              {current ? current.name : (
                <>
                  ¿Qué <span className="text-brand-blue">sucedió?</span>
                </>
              )}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-6 sm:px-8 py-6">
          <AnimatePresence mode="wait" initial={false}>
            {!current ? (
              <motion.div
                key="picker"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25, ease }}
              >
                <p className="text-[15px] text-slate-600 leading-relaxed">
                  Elige lo que le pasó a tu empresa y te guiamos paso a paso, con los números de atención inmediata.
                </p>

                <div className="mt-6 space-y-3">
                  {SINIESTRO_TYPES.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.05, duration: 0.35, ease }}
                        className="group w-full flex items-center gap-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 hover:bg-white hover:border-brand-blue/20 hover:shadow-xl hover:shadow-brand-blue/5 p-4 text-left transition-all duration-300 cursor-pointer"
                      >
                        <span className="w-12 h-12 shrink-0 rounded-2xl bg-brand-blue/[0.08] text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-base font-extrabold text-[#0F1740]">{item.name}</span>
                          <span className="block mt-0.5 text-sm text-slate-500">{item.hint}</span>
                        </span>
                        <ArrowRight className="w-4 h-4 shrink-0 text-slate-300 group-hover:text-brand-blue group-hover:translate-x-0.5 transition-all" />
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-3xl bg-rose-50/70 border border-rose-100 p-4 flex items-start gap-3">
                  <span className="w-9 h-9 shrink-0 rounded-xl bg-white text-rose-600 flex items-center justify-center border border-rose-100">
                    <Phone className="w-4 h-4" />
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    <span className="font-extrabold text-[#0F1740]">¿Hay heridos?</span> Llama primero a la línea de emergencias{" "}
                    <a href="tel:123" className="font-extrabold text-rose-600 underline decoration-rose-300 underline-offset-2">123</a>.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.25, ease }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="-ml-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-bold text-slate-500 hover:text-brand-blue hover:bg-brand-blue/[0.06] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Cambiar tipo de siniestro
                </button>

                {current.id === "reclamacion" ? (
                  <div className="mt-5">
                    <p className="text-[15px] text-slate-600 leading-relaxed">
                      Cuéntanos tu situación por WhatsApp y le damos seguimiento de inmediato. Elige la opción que te corresponde:
                    </p>
                    <div className="mt-6 space-y-3">
                      {[
                        { client: true, icon: UserCheck, title: "Soy cliente Conseguros", text: "Consulta el estado de tu caso" },
                        { client: false, icon: UserPlus, title: "Aún no soy cliente", text: "Te orientamos sobre tu reclamación" },
                      ].map(({ client, icon: Icon, title, text }) => (
                        <a
                          key={title}
                          href={buildWhatsAppUrl(reclamacionMessage(client))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group w-full flex items-center gap-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 hover:bg-white hover:border-emerald-300/60 hover:shadow-xl hover:shadow-emerald-500/5 p-4 transition-all duration-300"
                        >
                          <span className="w-12 h-12 shrink-0 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                            <Icon className="w-5 h-5" />
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-base font-extrabold text-[#0F1740]">{title}</span>
                            <span className="block mt-0.5 text-sm text-slate-500">{text}</span>
                          </span>
                          <WhatsAppIcon className="w-5 h-5 shrink-0 text-emerald-500" />
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 space-y-8">
                    {/* Coverage */}
                    {current.coverage && (
                      <div className="flex items-start gap-3 rounded-3xl bg-brand-blue/[0.04] border border-brand-blue/10 p-4">
                        <span className="w-9 h-9 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center">
                          <ShieldCheck className="w-4 h-4" />
                        </span>
                        <div>
                          <span className="block text-[11px] font-extrabold uppercase tracking-wider text-brand-blue">Póliza que responde</span>
                          <span className="block mt-0.5 text-sm font-extrabold text-[#0F1740]">{current.coverage.name}</span>
                          <span className="block mt-1 text-sm text-slate-600 leading-relaxed">{current.coverage.description}</span>
                        </div>
                      </div>
                    )}

                    {/* Steps */}
                    <section>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Qué hacer ahora</h3>
                      <ol className="mt-4">
                        {current.steps.map((step, idx) => (
                          <li key={idx} className="relative flex gap-4 pb-5 last:pb-0">
                            {idx < current.steps.length - 1 && (
                              <span className="absolute left-[15px] top-8 bottom-0 w-px bg-slate-200" aria-hidden="true" />
                            )}
                            <span className="relative w-8 h-8 shrink-0 rounded-full bg-white border border-brand-blue/20 text-brand-blue text-sm font-extrabold flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <p className="pt-1 text-sm text-slate-700 leading-relaxed">{step}</p>
                          </li>
                        ))}
                      </ol>
                    </section>

                    {/* Contacts */}
                    <section>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Líneas de atención</h3>
                      <div className="mt-3 rounded-3xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
                        {current.contacts.map((contact) => (
                          <a
                            key={contact.agency}
                            href={`tel:${toTel(contact.phone)}`}
                            className={`group flex items-center gap-3 px-4 py-3 transition-colors ${
                              contact.featured ? "bg-brand-blue/[0.04] hover:bg-brand-blue/[0.08]" : "hover:bg-slate-50"
                            }`}
                          >
                            <span
                              className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-colors ${
                                contact.featured
                                  ? "bg-brand-blue text-white"
                                  : "bg-slate-100 text-slate-500 group-hover:bg-brand-blue group-hover:text-white"
                              }`}
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </span>
                            <span className="flex-1 min-w-0">
                              <span className="block text-sm font-bold text-[#0F1740]">{contact.agency}</span>
                              <span className="block text-[13px] font-semibold text-slate-500 tabular-nums">{contact.phone}</span>
                            </span>
                            <ArrowRight className="w-4 h-4 shrink-0 text-slate-300 group-hover:text-brand-blue transition-colors" />
                          </a>
                        ))}
                      </div>
                    </section>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 pt-4 pb-6 border-t border-slate-100 space-y-3">
          {current?.id !== "reclamacion" && (
            <a
              href={buildWhatsAppUrl(emergencyMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-full font-extrabold text-sm shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98]"
            >
              <WhatsAppIcon />
              Hablar con un asesor ahora
            </a>
          )}
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Líneas habilitadas 24/7 en Colombia
          </div>
        </div>
      </motion.aside>
    </div>
  );
}
