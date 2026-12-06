export const FARM_CONFIG = {
  name: "Сыроварня Козетт",
  tagline: "Ремесленные сыры, натуральный мёд и общение с животными в Липецкой области",
  location: "Липецкая область, Россия",
  // Reemplaza con tu usuario real de MAX y número de WhatsApp
  contacts: {
    maxUrl: "https://max.ru",
    whatsappNumber: "79000000000", // Formato internacional sin +
    defaultMessage: "Здравствуйте! Пишу с сайта Сыроварни Козетт.",
  },
  seo: {
    title: "Сыроварня Козетт — Фермерские продукты и эко-визиты в Липецке",
    description:
      "Натуральные сыры и масло из молока нубийских и камерунских коз, домашний мёд, фермерские яйца и прогулки с животными в Липецкой области.",
  },
};

export function getWhatsAppLink(customText?: string): string {
  const text = encodeURIComponent(customText || FARM_CONFIG.contacts.defaultMessage);
  return `https://wa.me{FARM_CONFIG.contacts.whatsappNumber}?text=${text}`;
}

export function getMaxLink(): string {
  return FARM_CONFIG.contacts.maxUrl;
}
