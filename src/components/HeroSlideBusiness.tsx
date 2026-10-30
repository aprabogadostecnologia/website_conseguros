import React, { useState } from "react";
import { ConsultationRequest } from "../types";
import { SHOW_EMAIL_FIELDS, buildWhatsAppUrl } from "../constants";
import { HeroSlideShell, SlideForm, SlideSuccess, fieldClass, selectClass, labelClass } from "./HeroSlideShell";

const WHATSAPP_MESSAGE = "Hola Conseguros, quiero cotizar un seguro empresarial para mi negocio. ¿Me pueden ayudar?";

const bullets = [
  { title: "Multirriesgo comercial:", text: "protección integral para oficinas, maquinaria, inventarios y sucursales." },
  { title: "Responsabilidad civil (RCE):", text: "amparo frente a reclamaciones de terceros por daños." },
  { title: "Lucro cesante:", text: "compensación de ingresos si tu operación se detiene por un siniestro." },
];

const sectorLabels: Record<string, string> = {
  comercio: "Comercio / Oficinas",
  fabrica: "Fábrica / Manufactura",
  servicios: "Servicios Profesionales",
  construccion: "Construcción / Obra Civil",
};

interface HeroSlideBusinessProps {
  onBack: () => void;
  onSaveRequest: (req: ConsultationRequest) => void;
}

export default function HeroSlideBusiness({ onBack, onSaveRequest }: HeroSlideBusinessProps) {
  const [businessName, setBusinessName] = useState("");
  const [businessSector, setBusinessSector] = useState("comercio");
  const [businessEmail, setBusinessEmail] = useState("");
  const [businessPoliza, setBusinessPoliza] = useState("");
  const [warning, setWarning] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim()) {
      setWarning("Por favor ingresa el nombre o NIT de la empresa.");
      return;
    }
    if (SHOW_EMAIL_FIELDS && (!businessEmail.trim() || !businessEmail.includes("@"))) {
      setWarning("Por favor ingresa un correo corporativo válido.");
      return;
    }
    if (!businessPoliza.trim()) {
      setWarning("Por favor cuéntanos qué póliza deseas cotizar.");
      return;
    }

    setWarning(null);

    const url = buildWhatsAppUrl(
      `Hola Conseguros, quiero cotizar un seguro empresarial.\n\n` +
      `• Empresa / NIT: ${businessName.trim()}\n` +
      `• Sector: ${sectorLabels[businessSector]}\n` +
      `• Póliza de interés: ${businessPoliza.trim()}` +
      (SHOW_EMAIL_FIELDS && businessEmail.trim() ? `\n• Correo: ${businessEmail.trim()}` : "")
    );

    onSaveRequest({
      id: "EMP-" + Math.floor(100000 + Math.random() * 900000),
      email: businessEmail,
      timestamp: new Date().toLocaleDateString("es-CO", {
        year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
      }),
      status: "pending",
      riskCategory: "Seguro Empresarial / PYME",
      companySize: sectorLabels[businessSector] || "N/A",
      notes: `Empresa: ${businessName}. Sector: ${sectorLabels[businessSector]}. Póliza de interés: ${businessPoliza}. Enviado por WhatsApp.`
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  };

  return (
    <HeroSlideShell
      eyebrow="Protección empresarial"
      title="Tranquilidad para tu"
      highlight="pyme o negocio"
      bullets={bullets}
      whatsappMessage={WHATSAPP_MESSAGE}
    >
      {!whatsappUrl ? (
        <SlideForm
          title="Cotiza el seguro de tu empresa"
          onSubmit={handleSubmit}
          warning={warning}
          submitLabel="Solicitar cotización por WhatsApp"
        >
          <div>
            <label htmlFor="business-name" className={labelClass}>Nombre de la empresa o NIT</label>
            <input
              id="business-name"
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Ej: Inversiones ABC S.A.S. o 900.123.456-1"
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="business-sector" className={labelClass}>Sector o actividad económica</label>
            <select id="business-sector" value={businessSector} onChange={(e) => setBusinessSector(e.target.value)} className={selectClass}>
              <option value="comercio">Comercio, bodegas u oficinas</option>
              <option value="fabrica">Fábrica, manufactura e industria</option>
              <option value="servicios">Servicios profesionales o consultorías</option>
              <option value="construccion">Construcción y obras de ingeniería</option>
            </select>
          </div>

          {SHOW_EMAIL_FIELDS && (
            <div>
              <label htmlFor="business-email" className={labelClass}>Correo electrónico corporativo</label>
              <input
                id="business-email"
                type="email"
                value={businessEmail}
                onChange={(e) => setBusinessEmail(e.target.value)}
                placeholder="Ej: gerencia@empresa.com"
                className={fieldClass}
              />
            </div>
          )}

          <div>
            <label htmlFor="business-poliza" className={labelClass}>¿Qué póliza deseas cotizar?</label>
            <input
              id="business-poliza"
              type="text"
              value={businessPoliza}
              onChange={(e) => setBusinessPoliza(e.target.value)}
              placeholder="Ej: Responsabilidad civil, multirriesgo, cumplimiento…"
              className={fieldClass}
            />
          </div>
        </SlideForm>
      ) : (
        <SlideSuccess
          message="Abrimos WhatsApp con los datos de tu empresa. Solo envía el mensaje y un asesor comparará opciones entre nuestras aseguradoras aliadas."
          whatsappUrl={whatsappUrl}
          onReset={() => {
            setWhatsappUrl(null);
            setBusinessName("");
            setBusinessPoliza("");
          }}
          onBack={onBack}
        />
      )}
    </HeroSlideShell>
  );
}
