import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { ConsultationRequest } from "../types";
import { buildWhatsAppUrl } from "../constants";
import { HeroSlideShell, SlideForm, SlideSuccess, ChoiceButton, labelClass, labelBaseClass } from "./HeroSlideShell";

const WHATSAPP_MESSAGE = "Hola Conseguros, quiero cotizar un seguro de salud colectiva o prepagada. ¿Me pueden ayudar?";

const bullets = [
  { title: "Clínicas de primer nivel:", text: "hospitalización en las clínicas más reconocidas de Colombia." },
  { title: "Especialistas directos:", text: "consultas sin pasar por médico general." },
  { title: "Ahorro tributario:", text: "pólizas deducibles del impuesto sobre la renta para empresas." },
];

const plans = [
  { value: "premium", label: "Medicina prepagada", hint: "Especialistas directos" },
  { value: "standard", label: "Póliza de salud", hint: "Ambulatoria y hospitalaria" },
];

interface HeroSlideHealthProps {
  onBack: () => void;
  onSaveRequest: (req: ConsultationRequest) => void;
}

export default function HeroSlideHealth({ onBack, onSaveRequest }: HeroSlideHealthProps) {
  const [usersCount, setUsersCount] = useState(15);
  const [planType, setPlanType] = useState("premium");
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const planName = planType === "premium" ? "Medicina Prepagada" : "Póliza de Salud Básica";
  const peopleLabel = `${usersCount} ${usersCount === 1 ? "persona" : "personas"}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const url = buildWhatsAppUrl(
      `Hola Conseguros, quiero cotizar un seguro de salud.\n\n` +
      `• Número de personas: ${usersCount}\n` +
      `• Tipo de plan: ${planName}`
    );

    onSaveRequest({
      id: "SAL-" + Math.floor(100000 + Math.random() * 900000),
      email: "",
      timestamp: new Date().toLocaleDateString("es-CO", {
        year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
      }),
      status: "pending",
      riskCategory: "Salud Colectiva / Prepagada",
      companySize: `${usersCount} Asegurados`,
      notes: `Salud para ${usersCount} personas. Plan: ${planName}. Enviado por WhatsApp.`
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  };

  const stepButton =
    "w-11 h-11 shrink-0 rounded-2xl bg-white/[0.06] border border-white/15 text-white flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer";

  return (
    <HeroSlideShell
      eyebrow="Bienestar y salud"
      title="Salud colectiva y"
      highlight="prepagada familiar"
      bullets={bullets}
      whatsappMessage={WHATSAPP_MESSAGE}
    >
      {!whatsappUrl ? (
        <SlideForm
          title="Cotiza tu plan de salud"
          onSubmit={handleSubmit}
          warning={null}
          submitLabel="Solicitar propuesta por WhatsApp"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="health-users" className={labelBaseClass}>Personas a asegurar</label>
              <span className="text-sm font-extrabold text-white">{peopleLabel}</span>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setUsersCount(Math.max(1, usersCount - 1))} className={stepButton} aria-label="Quitar una persona">
                <Minus className="w-4 h-4" />
              </button>
              <input
                id="health-users"
                type="range"
                min="1"
                max="100"
                value={usersCount}
                onChange={(e) => setUsersCount(parseInt(e.target.value))}
                className="flex-1 h-1.5 rounded-lg appearance-none cursor-pointer bg-white/15 accent-[#FF8D36]"
              />
              <button type="button" onClick={() => setUsersCount(Math.min(100, usersCount + 1))} className={stepButton} aria-label="Agregar una persona">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div>
            <span className={labelClass}>Tipo de plan</span>
            <div className="grid grid-cols-2 gap-2.5">
              {plans.map((plan) => (
                <ChoiceButton
                  key={plan.value}
                  active={planType === plan.value}
                  onClick={() => setPlanType(plan.value)}
                  className="px-4 py-3 text-left"
                >
                  <span className="block">{plan.label}</span>
                  <span className={`block text-xs font-medium mt-0.5 ${planType === plan.value ? "text-slate-500" : "text-slate-400"}`}>
                    {plan.hint}
                  </span>
                </ChoiceButton>
              ))}
            </div>
          </div>
        </SlideForm>
      ) : (
        <SlideSuccess
          message={`Abrimos WhatsApp con tu solicitud de salud para ${peopleLabel} (${planName}). Solo envía el mensaje y un asesor te compartirá las opciones con tarifas reales.`}
          whatsappUrl={whatsappUrl}
          onReset={() => setWhatsappUrl(null)}
          onBack={onBack}
        />
      )}
    </HeroSlideShell>
  );
}
