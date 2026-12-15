export const BUSINESS = {
  name: "Sri Vinayaka Travels",
  tagline: "Your Journey, Our Responsibility",
  proprietor: "Doraswami Reddy",
  location: "Tirupati, Andhra Pradesh, India",
  phoneDisplay: "9703230850",
  phoneHref: "tel:+919703230850",
  // Confirmed active WhatsApp number in international format (country code + number).
  whatsappNumber: "919703230850",
} as const;

export function getWhatsAppHref(message: string): string | null {
  const number = BUSINESS.whatsappNumber.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
