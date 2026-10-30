// Toggle to bring back the email input fields across the site's contact/quote
// forms without deleting their code (WizardModal, ServiceDetailsModal,
// HeroSlideBusiness, QuestionsAndContactSection, EstimatorCalculator).
export const SHOW_EMAIL_FIELDS = false;

// Shared WhatsApp contact number used across all quote/contact forms.
export const WHATSAPP_NUMBER = "573057883941";

// Company track record, shown in the hero and in the TrajectoryStats section.
export const TRAJECTORY_STATS = [
  { value: 35, label: "Años de experiencia" },
  { value: 5000, label: "Vidas protegidas" },
  { value: 84, label: "Procesos exitosos" },
];

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
