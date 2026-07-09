// Dati brand centralizzati — NAP identico ovunque (footer, contatti, JSON-LD).
// Placeholder demo coerenti (vedi sitemap.md).

export const site = {
  name: "Acquaviva",
  legalName: "Acquaviva S.r.l.",
  payoff: "Piscine su misura in Versilia",
  url: "https://acquaviva.example",
  description:
    "Costruzione di piscine su misura, a sfioro e a mosaico in Versilia. Artigianalità, design mediterraneo e assistenza chiavi in mano. Richiedi un sopralluogo gratuito.",
  email: "info@acquaviva.example",
  phone: "+39 0584 000000",
  phoneHref: "+390584000000",
  whatsapp: "+39 333 0000000",
  whatsappHref: "393330000000",
  vat: "IT 01234567890",
  rea: "LU-000000",
  address: {
    street: "Via dei Marmi, 10",
    city: "Pietrasanta",
    region: "LU",
    zip: "55045",
    country: "IT",
  },
  serviceArea: [
    "Forte dei Marmi",
    "Pietrasanta",
    "Viareggio",
    "Lucca",
    "Camaiore",
    "Massa",
  ],
  social: {
    instagram: "https://instagram.com/acquaviva",
    facebook: "https://facebook.com/acquaviva",
  },
  rating: { value: 4.9, count: 87 },
} as const;

export const nav = [
  { label: "Realizzazioni", href: "/realizzazioni" },
  { label: "Piscine", href: "/piscine" },
  { label: "Chi siamo", href: "/chi-siamo" },
  { label: "Come lavoriamo", href: "/come-lavoriamo" },
  { label: "Contatti", href: "/contatti" },
] as const;

// Link WhatsApp con messaggio precompilato
export function whatsappUrl(text = "Ciao Acquaviva, vorrei un preventivo per la mia piscina.") {
  return `https://wa.me/${site.whatsappHref}?text=${encodeURIComponent(text)}`;
}
