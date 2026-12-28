// Toggle to bring back the email input fields across the site's contact/quote
// forms without deleting their code (WizardModal, ServiceDetailsModal,
// HeroSlideBusiness, QuestionsAndContactSection, EstimatorCalculator).
export const SHOW_EMAIL_FIELDS = false;

// Toggle for the automatic quoter, hidden until the rates are agreed. Controls the
// hero insurance cards (and the slides they open), the calculator section
// ("cotizar") and its footer link. Set to true to bring everything back.
export const SHOW_QUOTER: boolean = false;

// Shared WhatsApp contact number used across all quote/contact forms.
export const WHATSAPP_NUMBER = "573057883941";
export const WHATSAPP_DISPLAY = "+57 305 788 3941";

export const BUSINESS_HOURS = "Lunes a viernes, 7:00 a. m. a 6:00 p. m.";

// Company details shown in the footer and in the legal texts. `nit` is only
// displayed once it is filled in.
export const COMPANY = {
  name: "Conseguros S.A.S.",
  nit: "901868956-1",
  address: "AK 15 #88-66, piso 2, Bogotá, Colombia",
  email: "consegurosltda@hotmail.com",
};

// Social links appear in the footer only when they have a URL.
export const SOCIAL_LINKS = { instagram: "", linkedin: "", facebook: "" };

// Company track record, shown in the hero and in the TrajectoryStats section.
export const TRAJECTORY_STATS = [
  { value: 35, label: "Años de experiencia" },
  { value: 5000, label: "Vidas protegidas" },
  { value: 84, label: "Procesos exitosos" },
];

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
