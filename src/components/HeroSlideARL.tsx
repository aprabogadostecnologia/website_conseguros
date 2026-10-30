import React, { useState } from "react";
import { ConsultationRequest } from "../types";
import { buildWhatsAppUrl } from "../constants";
import { HeroSlideShell, SlideForm, SlideSuccess, ChoiceButton, fieldClass, labelClass, labelBaseClass } from "./HeroSlideShell";

const WHATSAPP_MESSAGE = "Hola Conseguros, quiero información sobre la intermediación ARL sin costo para mi empresa. ¿Me pueden ayudar?";

const bullets = [
  { title: "Retorno de prevención:", text: <>recupera y reinvierte el <strong className="text-white">38% de tus aportes obligatorios</strong> en capacitaciones y brigadas de emergencia.</> },
  { title: "Auditoría de clasificación:", text: "evaluamos si estás pagando de más por una clasificación de riesgo incorrecta." },
  { title: "Acompañamiento técnico:", text: "diseñamos y auditamos el SG-SST y coordinamos con Sura, Colpatria o Positiva." },
];

const RISK_LABELS = ["I", "II", "III", "IV", "V"];

interface HeroSlideARLProps {
  onBack: () => void;
  onSaveRequest: (req: ConsultationRequest) => void;
}

export default function HeroSlideARL({ onBack, onSaveRequest }: HeroSlideARLProps) {
  const [riskClass, setRiskClass] = useState<number>(2);
  const [employees, setEmployees] = useState<number>(35);
  const [businessName, setBusinessName] = useState("");
  const [warning, setWarning] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const riskLabel = RISK_LABELS[riskClass - 1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim()) {
      setWarning("Por favor ingresa el nombre de la empresa.");
      return;
    }

    setWarning(null);

    const url = buildWhatsAppUrl(
      `Hola Conseguros, quiero información sobre la intermediación ARL sin costo.\n\n` +
      `• Empresa: ${businessName.trim()}\n` +
      `• Número de empleados: ${employees}\n` +
      `• Clase de riesgo: ${riskLabel}`
    );

    onSaveRequest({
      id: "ARL-" + Math.floor(100000 + Math.random() * 900000),
      email: "",
      timestamp: new Date().toLocaleDateString("es-CO", {
        year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
      }),
      status: "pending",
      riskCategory: "Intermediación ARL",
      companySize: `${employees} Empleados (Riesgo ${riskClass})`,
      notes: `Intermediación ARL para ${businessName}: ${employees} trabajadores, riesgo clase ${riskLabel}. Enviado por WhatsApp.`
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  };

  return (
    <HeroSlideShell
      eyebrow="Servicios técnicos de ley"
      title="Intermediación ARL"
      highlight="sin costo"
      bullets={bullets}
      whatsappMessage={WHATSAPP_MESSAGE}
    >
      {!whatsappUrl ? (
        <SlideForm
          title="Solicita tu intermediación ARL"
          onSubmit={handleSubmit}
          warning={warning}
          submitLabel="Solicitar por WhatsApp"
        >
          <div>
            <span className={labelClass}>Clase de riesgo de tu actividad</span>
            <div className="grid grid-cols-5 gap-2">
              {RISK_LABELS.map((label, i) => (
                <ChoiceButton key={label} active={riskClass === i + 1} onClick={() => setRiskClass(i + 1)} className="py-2.5">
                  {label}
                </ChoiceButton>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="arl-employees" className={labelBaseClass}>Número de empleados</label>
              <span className="text-sm font-extrabold text-white">{employees}</span>
            </div>
            <input
              id="arl-employees"
              type="range"
              min="1"
              max="200"
              value={employees}
              onChange={(e) => setEmployees(parseInt(e.target.value))}
              className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-white/15 accent-[#FF8D36]"
            />
          </div>

          <div>
            <label htmlFor="arl-business" className={labelClass}>Nombre de la empresa</label>
            <input
              id="arl-business"
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Ej: Empresa S.A.S"
              className={fieldClass}
            />
          </div>
        </SlideForm>
      ) : (
        <SlideSuccess
          message={<>Abrimos WhatsApp con los datos de <strong className="text-white">{businessName}</strong> ({employees} empleados, riesgo clase {riskLabel}). Solo envía el mensaje y un asesor revisará tu afiliación ARL.</>}
          whatsappUrl={whatsappUrl}
          onReset={() => {
            setWhatsappUrl(null);
            setBusinessName("");
          }}
          onBack={onBack}
        />
      )}
    </HeroSlideShell>
  );
}
