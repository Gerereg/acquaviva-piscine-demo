// Dati brand centralizzati — NAP identico ovunque (footer, contatti, JSON-LD).
// Placeholder demo coerenti (vedi sitemap.md).

export const site = {
  name: "Vesta",
  legalName: "Vesta Cucine S.r.l.",
  payoff: "Cucine fatte a mano, su misura per come vivi.",
  url: "https://vesta.example",
  description:
    "Vesta progetta e costruisce cucine su misura in legno massello, acciaio e pietra nella sua falegnameria in Brianza. Sopralluogo e progetto su misura: richiedi il tuo progetto.",
  email: "progetti@vestacucine.it",
  phone: "+39 0362 555 120",
  phoneHref: "+390362555120",
  whatsapp: "+39 351 555 0120",
  whatsappHref: "393515550120",
  vat: "09876543210",
  rea: "MB-1543210",
  address: {
    street: "Via dei Falegnami 14",
    city: "Lentate sul Seveso",
    region: "MB",
    zip: "20823",
    country: "IT",
  },
  hours: "Lun–Ven 9–18 · Sabato su appuntamento",
  serviceArea: [
    "Milano",
    "Monza e Brianza",
    "Como",
    "Lecco",
    "Varese",
  ],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Via+dei+Falegnami+14+Lentate+sul+Seveso",
  social: {
    instagram: "https://instagram.com/vestacucine",
    pinterest: "https://pinterest.com/vestacucine",
  },
} as const;

export const nav = [
  { label: "Materie", href: "/#materie" },
  { label: "Realizzazioni", href: "/#realizzazioni" },
  { label: "Come lavoriamo", href: "/#come-lavoriamo" },
  { label: "Atelier", href: "/#atelier" },
] as const;
