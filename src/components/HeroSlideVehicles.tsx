import React, { useState } from "react";
import { Car, Bike } from "lucide-react";
import { ConsultationRequest } from "../types";
import { buildWhatsAppUrl } from "../constants";
import { HeroSlideShell, SlideForm, SlideSuccess, ChoiceButton, fieldClass, selectClass, labelClass } from "./HeroSlideShell";

const WHATSAPP_MESSAGE = "Hola Conseguros, quiero cotizar un seguro para mi carro o moto. ¿Me pueden ayudar?";

const bullets = [
  { title: "Repuestos de marca:", text: "reparaciones en talleres oficiales con repuestos directos." },
  { title: "Asistencia total:", text: "grúa nacional, auxilio vial y conductor elegido." },
  { title: "Defensa legal:", text: "abogado en el sitio y amparo jurídico civil y penal 24/7." },
];

interface HeroSlideVehiclesProps {
  onBack: () => void;
  onSaveRequest: (req: ConsultationRequest) => void;
}

export default function HeroSlideVehicles({ onBack, onSaveRequest }: HeroSlideVehiclesProps) {
  const [vehicleType, setVehicleType] = useState<"carro" | "moto">("carro");
  const [vehicleInfo, setVehicleInfo] = useState("");
  const [vehiclePlan, setVehiclePlan] = useState("premium");
  const [warning, setWarning] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const vehicleLabel = vehicleType === "carro" ? "Carro" : "Moto";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicleInfo.trim()) {
      setWarning("Por favor ingresa la placa, marca o modelo de tu vehículo.");
      return;
    }

    setWarning(null);

    const planLabel = vehiclePlan === "premium" ? "Todo Riesgo" : "Responsabilidad Civil (RCE)";

    const url = buildWhatsAppUrl(
      `Hola Conseguros, quiero cotizar un seguro para mi vehículo.\n\n` +
      `• Tipo: ${vehicleLabel}\n` +
      `• Vehículo: ${vehicleInfo.trim()}\n` +
      `• Cobertura de interés: ${planLabel}`
    );

    onSaveRequest({
      id: "COT-" + Math.floor(100000 + Math.random() * 900000),
      email: "",
      timestamp: new Date().toLocaleDateString("es-CO", {
        year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
      }),
      status: "pending",
      riskCategory: `Vehículos (${vehicleLabel})`,
      companySize: "Individual / Póliza Privada",
      notes: `Vehículo: ${vehicleInfo}. Cobertura de interés: ${planLabel}. Enviado por WhatsApp.`
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  };

  return (
    <HeroSlideShell
      eyebrow="Seguros de vehículos"
      title="Seguros para"
      highlight="carros y motos"
      bullets={bullets}
      whatsappMessage={WHATSAPP_MESSAGE}
    >
      {!whatsappUrl ? (
        <SlideForm
          title="Cotiza el seguro de tu vehículo"
          onSubmit={handleSubmit}
          warning={warning}
          submitLabel={`Cotizar mi ${vehicleType} por WhatsApp`}
        >
          <div>
            <span className={labelClass}>Tipo de vehículo</span>
            <div className="grid grid-cols-2 gap-2.5">
              <ChoiceButton active={vehicleType === "carro"} onClick={() => setVehicleType("carro")} className="py-3 flex items-center justify-center gap-2">
                <Car className="w-4.5 h-4.5" /> Carro
              </ChoiceButton>
              <ChoiceButton active={vehicleType === "moto"} onClick={() => setVehicleType("moto")} className="py-3 flex items-center justify-center gap-2">
                <Bike className="w-4.5 h-4.5" /> Moto
              </ChoiceButton>
            </div>
          </div>

          <div>
            <label htmlFor="vehicle-info" className={labelClass}>Placa, marca o modelo</label>
            <input
              id="vehicle-info"
              type="text"
              value={vehicleInfo}
              onChange={(e) => setVehicleInfo(e.target.value)}
              placeholder="Ej: Mazda CX-30 2024 o placa KLR-123"
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="vehicle-plan" className={labelClass}>Cobertura de interés</label>
            <select id="vehicle-plan" value={vehiclePlan} onChange={(e) => setVehiclePlan(e.target.value)} className={selectClass}>
              <option value="premium">Póliza todo riesgo</option>
              <option value="standard">Responsabilidad civil extracontractual (RCE)</option>
            </select>
          </div>
        </SlideForm>
      ) : (
        <SlideSuccess
          message="Abrimos WhatsApp con los datos de tu vehículo. Solo envía el mensaje y un asesor te compartirá tu cotización."
          whatsappUrl={whatsappUrl}
          onReset={() => {
            setWhatsappUrl(null);
            setVehicleInfo("");
          }}
          onBack={onBack}
        />
      )}
    </HeroSlideShell>
  );
}
