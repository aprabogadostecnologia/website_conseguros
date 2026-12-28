import { useRef } from "react";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { BUSINESS_HOURS, COMPANY, WHATSAPP_DISPLAY } from "../constants";
import { useDialog } from "../useDialog";

export type LegalDocumentId = "terminos" | "tratamiento-de-datos";

const LAST_UPDATED = "28 de diciembre de 2026";

const Mail = () => (
  <a href={`mailto:${COMPANY.email}`} className="font-bold text-brand-blue underline underline-offset-2 break-words">
    {COMPANY.email}
  </a>
);

const Identification = () => (
  <ul>
    <li>Razón social: {COMPANY.name}</li>
    {COMPANY.nit && <li>NIT: {COMPANY.nit}</li>}
    <li>Domicilio y dirección: {COMPANY.address}</li>
    <li>Correo electrónico: <Mail /></li>
    <li>Teléfono y WhatsApp: {WHATSAPP_DISPLAY}</li>
    <li>Horario de atención: {BUSINESS_HOURS}</li>
  </ul>
);

interface LegalSection {
  title: string;
  body: ReactNode;
}

const TERMS: LegalSection[] = [
  {
    title: "Quiénes somos",
    body: (
      <>
        <p>Este sitio pertenece a {COMPANY.name} (en adelante, “Conseguros”).</p>
        <Identification />
        <p>Al usar el sitio aceptas estos términos. Si no estás de acuerdo con ellos, puedes dejar de usarlo en cualquier momento.</p>
      </>
    ),
  },
  {
    title: "Qué hacemos y qué no",
    body: (
      <>
        <p>Conseguros es una agencia de seguros. Presta servicios de intermediación y asesoría en seguros: te ayuda a identificar tus riesgos, a comparar alternativas y a hacer seguimiento a tus pólizas y reclamaciones.</p>
        <p><strong>Conseguros no es una aseguradora.</strong> No asume riesgos, no expide pólizas a nombre propio y no decide sobre el pago de siniestros. Esas obligaciones son de la aseguradora con la que contrates.</p>
      </>
    ),
  },
  {
    title: "La información del sitio es orientativa",
    body: (
      <>
        <p>Las coberturas, beneficios y deducibles descritos aquí son ejemplos generales. No son una oferta comercial, una cotización ni una promesa de cobertura.</p>
        <p>Las condiciones que te aplican, incluidas las exclusiones, garantías, valores asegurados, primas y deducibles, son las que figuren en la póliza y en el clausulado de la aseguradora. Léelos antes de contratar y pídenos que te aclaremos lo que necesites.</p>
      </>
    ),
  },
  {
    title: "Cuándo quedas asegurado",
    body: (
      <p>Escribirnos, pedir asesoría o recibir una propuesta no te da cobertura. El seguro existe solo cuando la aseguradora acepta el riesgo, y opera desde la fecha y en las condiciones que indique la póliza. Paga la prima dentro del plazo pactado: la mora puede terminar el contrato (artículo 1068 del Código de Comercio).</p>
    ),
  },
  {
    title: "Tus deberes de información",
    body: (
      <>
        <p>Debes entregar información veraz, completa y actualizada. En particular, el tomador debe declarar con sinceridad los hechos que determinan el estado del riesgo. La inexactitud o la reticencia pueden causar la nulidad relativa del seguro o reducir la indemnización (artículo 1058 del Código de Comercio).</p>
        <p>Si nos das información de otras personas, como empleados o familiares, debes contar con su autorización.</p>
      </>
    ),
  },
  {
    title: "Siniestros y reclamaciones",
    body: (
      <>
        <p>La sección de siniestros es una guía. Si hay heridos o peligro, llama primero al 123.</p>
        <ul>
          <li><strong>Aviso:</strong> debes informar el siniestro a la aseguradora dentro de los tres días siguientes a la fecha en que lo conociste o debiste conocerlo, salvo que la póliza te dé más tiempo (artículo 1075 del Código de Comercio).</li>
          <li><strong>Pago:</strong> la aseguradora debe pagar dentro del mes siguiente a la fecha en que acredites tu derecho (artículo 1080 del Código de Comercio).</li>
          <li><strong>Prescripción:</strong> las acciones derivadas del seguro prescriben, por regla general, en dos años desde que conociste o debiste conocer el hecho y, en todo caso, en cinco años desde que nace el derecho (artículo 1081 del Código de Comercio).</li>
        </ul>
        <p>Un mensaje a Conseguros no reemplaza el aviso a la aseguradora ni el reporte del accidente de trabajo a la ARL. Los teléfonos de las aseguradoras los administran ellas y pueden cambiar.</p>
      </>
    ),
  },
  {
    title: "Costo de la asesoría",
    body: (
      <p>La asesoría de intermediación no tiene un cobro adicional para ti: la remunera la aseguradora mediante una comisión. Si un servicio distinto llegara a tener costo, te lo informaremos antes y solo se prestará si lo aceptas.</p>
    ),
  },
  {
    title: "Atención por WhatsApp y enlaces de terceros",
    body: (
      <p>Los botones de contacto abren WhatsApp, un servicio de un tercero con sus propias condiciones y políticas. Respondemos en este horario: {BUSINESS_HOURS.toLowerCase()} No envíes por ese medio contraseñas ni datos de tarjetas.</p>
    ),
  },
  {
    title: "Propiedad intelectual",
    body: (
      <p>La marca, el logo, los textos y el diseño del sitio pertenecen a Conseguros o se usan con licencia. No puedes reproducirlos con fines comerciales sin autorización escrita. Las marcas de las aseguradoras pertenecen a sus titulares.</p>
    ),
  },
  {
    title: "Responsabilidad",
    body: (
      <p>Procuramos que el sitio esté disponible y actualizado, pero puede tener interrupciones o errores. Conseguros responde por sus obligaciones como intermediario según la ley. Nada en estos términos limita los derechos que la ley te reconoce como consumidor.</p>
    ),
  },
  {
    title: "Peticiones, quejas y reclamos",
    body: (
      <>
        <p>Escríbenos a <Mail /> con tu nombre, tus datos de contacto y la descripción del caso.</p>
        <p>Si tu inconformidad es con la aseguradora, también puedes acudir a ella, a su Defensor del Consumidor Financiero o a la Superintendencia Financiera de Colombia. Según el asunto, puedes acudir además a la Superintendencia de Industria y Comercio (<a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer" className="font-bold text-brand-blue underline underline-offset-2">www.sic.gov.co</a>).</p>
      </>
    ),
  },
  {
    title: "Ley aplicable y cambios",
    body: (
      <p>Estos términos se rigen por las leyes de la República de Colombia, entre ellas el Código de Comercio, la Ley 1480 de 2011 (Estatuto del Consumidor) y la Ley 1328 de 2009 (protección al consumidor financiero), en lo que resulte aplicable. Podemos actualizarlos; la versión vigente es la publicada aquí, con su fecha.</p>
    ),
  },
];

const PRIVACY: LegalSection[] = [
  {
    title: "Responsable del tratamiento",
    body: (
      <>
        <Identification />
        <p>Esta política desarrolla la Ley 1581 de 2012 y el Decreto 1377 de 2013, compilado en el Decreto 1074 de 2015.</p>
      </>
    ),
  },
  {
    title: "Qué datos tratamos",
    body: (
      <>
        <ul>
          <li><strong>Datos que nos envías por WhatsApp, correo o teléfono:</strong> nombre, número de contacto, empresa, NIT o documento, y los datos del bien o de las personas que quieres asegurar, como la placa de un vehículo.</li>
          <li><strong>Datos de pólizas y siniestros:</strong> los necesarios para gestionar tu póliza o tu reclamación.</li>
          <li><strong>Datos técnicos de navegación:</strong> el sitio usa servicios de terceros para alojar la página, las fuentes y algunas imágenes. Al cargarla, esos proveedores pueden recibir tu dirección IP y datos de tu navegador.</li>
        </ul>
        <p>Este sitio no tiene cuentas de usuario ni usa cookies propias de publicidad o analítica.</p>
      </>
    ),
  },
  {
    title: "Para qué los usamos",
    body: (
      <ul>
        <li>Responder tus consultas y asesorarte.</li>
        <li>Pedir cotizaciones a las aseguradoras y tramitar la expedición, renovación o modificación de tus pólizas.</li>
        <li>Acompañarte en el aviso y la reclamación de siniestros.</li>
        <li>Cumplir obligaciones legales y atender a las autoridades.</li>
        <li>Enviarte información comercial, solo si lo autorizas, por los canales que elijas y en los horarios de la Ley 2300 de 2023. Puedes pedir que dejemos de hacerlo cuando quieras.</li>
      </ul>
    ),
  },
  {
    title: "Datos sensibles y de menores de edad",
    body: (
      <>
        <p>Los seguros de salud, vida o riesgos laborales pueden requerir datos de salud, que son sensibles. <strong>No estás obligado a autorizar su tratamiento.</strong> Si hacen falta, te diremos cuáles y para qué, y pediremos tu autorización explícita. No los envíes en tu primer mensaje.</p>
        <p>Los datos de niñas, niños y adolescentes se tratan solo cuando responde a su interés superior y respeta sus derechos fundamentales, con autorización de su representante legal. Responder preguntas sobre ellos es facultativo.</p>
      </>
    ),
  },
  {
    title: "Tu autorización",
    body: (
      <p>Tratamos tus datos con tu autorización previa, expresa e informada, salvo en los casos que la ley exceptúa. Puedes darla por escrito, de forma oral o mediante conductas inequívocas, como escribirnos para pedir asesoría después de conocer esta política. El silencio nunca se entiende como autorización.</p>
    ),
  },
  {
    title: "Con quién los compartimos",
    body: (
      <>
        <p>Solo con quienes los necesitan para las finalidades anteriores: aseguradoras, ARL, entidades de salud, ajustadores, proveedores de tecnología y autoridades competentes. No vendemos tus datos.</p>
        <p>Algunos proveedores, como WhatsApp, pueden almacenar información fuera de Colombia. En esos casos aplicamos las reglas de la Ley 1581 de 2012 sobre transferencia y transmisión internacional de datos.</p>
      </>
    ),
  },
  {
    title: "Tus derechos",
    body: (
      <ul>
        <li>Conocer, actualizar y rectificar tus datos.</li>
        <li>Pedir prueba de la autorización que nos diste.</li>
        <li>Saber qué uso les hemos dado.</li>
        <li>Revocar la autorización o pedir que eliminemos tus datos, salvo que exista un deber legal o contractual de conservarlos.</li>
        <li>Acceder gratis a los datos que hayamos tratado.</li>
        <li>Presentar quejas ante la Superintendencia de Industria y Comercio, una vez agotado el trámite de consulta o reclamo ante nosotros.</li>
      </ul>
    ),
  },
  {
    title: "Cómo ejercerlos",
    body: (
      <>
        <p>El área de Atención al Cliente recibe las solicitudes en <Mail /> o en {COMPANY.address}. Incluye tu nombre e identificación, un medio de contacto, qué solicitas y los documentos que lo soporten.</p>
        <ul>
          <li><strong>Consultas:</strong> respondemos en máximo diez días hábiles. Si no es posible, te diremos por qué y contestaremos dentro de los cinco días hábiles siguientes.</li>
          <li><strong>Reclamos</strong> (corregir, actualizar o suprimir): respondemos en máximo quince días hábiles desde el día siguiente al recibo. Si no es posible, te diremos por qué y contestaremos dentro de los ocho días hábiles siguientes.</li>
          <li><strong>Reclamo incompleto:</strong> te pediremos completarlo dentro de los cinco días siguientes. Si pasan dos meses sin respuesta, entenderemos que desististe.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Seguridad y conservación",
    body: (
      <p>Aplicamos medidas técnicas, humanas y administrativas razonables para proteger tus datos. Los conservamos mientras sean necesarios para las finalidades descritas y durante los plazos legales y contractuales. Después los eliminamos.</p>
    ),
  },
  {
    title: "Vigencia y cambios",
    body: (
      <p>Esta política rige desde el {LAST_UPDATED}. Los datos se tratarán mientras dure la relación contigo y los plazos legales aplicables. Avisaremos en este sitio los cambios sustanciales antes de aplicarlos, y pediremos una nueva autorización si cambia la finalidad.</p>
    ),
  },
];

const DOCUMENTS: Record<LegalDocumentId, { title: string; sections: LegalSection[] }> = {
  terminos: { title: "Términos del servicio", sections: TERMS },
  "tratamiento-de-datos": { title: "Política de tratamiento de datos personales", sections: PRIVACY },
};

interface LegalModalProps {
  documentId: LegalDocumentId;
  onClose: () => void;
}

export default function LegalModal({ documentId, onClose }: LegalModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialog(panelRef, onClose);
  const { title, sections } = DOCUMENTS[documentId];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
      />
      <motion.div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-title"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 15 }}
        transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
        className="relative w-full max-w-3xl max-h-[92dvh] bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col outline-none"
      >
        <div className="shrink-0 flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-5 border-b border-slate-100">
          <div>
            <h2 id="legal-title" className="font-display font-extrabold text-[#0F1740] text-2xl sm:text-3xl leading-[1.1] tracking-tight">
              {title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">Última actualización: {LAST_UPDATED}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div tabIndex={0} role="region" aria-label={title} className="overflow-y-auto px-6 sm:px-8 py-6 space-y-7 text-[15px] text-slate-700 leading-relaxed">
          {sections.map((section, i) => (
            <section key={section.title} className="space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5">
              <h3 className="text-lg font-extrabold text-[#0F1740]">{i + 1}. {section.title}</h3>
              {section.body}
            </section>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
