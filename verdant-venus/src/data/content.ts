// Contenuti editoriali centralizzati: realizzazioni (con case study), FAQ, recensioni, guide.
// Testi demo realistici nel tono del brand (vedi brief.md / design.md).

export type Project = {
  slug: string;
  title: string;
  place: string;
  type: "A sfioro" | "Interrata su misura" | "Mosaico" | "Wellness";
  year: number;
  img: string;
  alt: string;
  w: number;
  h: number;
  challenge: string;
  solution: string;
  result: string;
};

export const projects: Project[] = [
  {
    slug: "infinity-sul-mare",
    title: "Infinity sul mare",
    place: "Forte dei Marmi",
    type: "A sfioro",
    year: 2024,
    img: "/media/acquaviva-infinity-mare.webp",
    alt: "Piscina a sfioro affacciata sul mare a Forte dei Marmi",
    w: 1300,
    h: 1100,
    challenge:
      "Una villa fronte mare con un dislivello importante verso il giardino e il vincolo di non ostruire la vista dall'abitazione.",
    solution:
      "Abbiamo progettato una vasca a sfioro sul lato mare, con canale di tracimazione nascosto e rivestimento chiaro per fondere l'acqua con l'orizzonte.",
    result:
      "Una piscina che sembra sospesa sul mare, integrata nel terrazzamento esistente e consegnata in 14 settimane.",
  },
  {
    slug: "giardino-mediterraneo",
    title: "Giardino mediterraneo",
    place: "Pietrasanta",
    type: "Interrata su misura",
    year: 2023,
    img: "/media/acquaviva-villa-tramonto.webp",
    alt: "Villa con piscina interrata e giardino mediterraneo a Pietrasanta",
    w: 1100,
    h: 820,
    challenge:
      "Inserire una piscina in un giardino storico con ulivi secolari da preservare e poca profondità utile.",
    solution:
      "Forma libera disegnata attorno agli alberi esistenti, deck in pietra locale e illuminazione scenografica per le sere d'estate.",
    result:
      "Un'oasi che dialoga con il verde, senza sacrificare un solo ulivo. La famiglia la vive da aprile a ottobre.",
  },
  {
    slug: "mosaico-dautore",
    title: "Mosaico d'autore",
    place: "Viareggio",
    type: "Mosaico",
    year: 2024,
    img: "/media/acquaviva-mosaico-dautore.webp",
    alt: "Piscina rivestita in mosaico verde al sole a Viareggio",
    w: 1100,
    h: 820,
    challenge:
      "Il committente voleva un colore d'acqua che cambiasse con la luce del giorno, senza rinunciare alla durata nel tempo.",
    solution:
      "Rivestimento in mosaico vetroso posato a mano, con sfumatura dal verde salvia al turchese e bordo sfumato verso il fondo.",
    result:
      "Una superficie che vira dal verde al blu col tramonto: un pezzo unico, resistente e facile da mantenere.",
  },
  {
    slug: "spa-sotto-le-stelle",
    title: "Spa sotto le stelle",
    place: "Camaiore",
    type: "Wellness",
    year: 2023,
    img: "/media/acquaviva-tipo-wellness.webp",
    alt: "Area wellness con idromassaggio outdoor immersa nel verde a Camaiore",
    w: 860,
    h: 1080,
    challenge:
      "Il cliente voleva estendere la stagione della piscina anche alle sere fresche di primavera e autunno.",
    solution:
      "Abbiamo aggiunto un'area wellness con idromassaggio riscaldato e nuoto controcorrente, integrata con la vasca principale.",
    result:
      "Una zona relax vissuta tutto l'anno, con un'unica gestione dell'acqua e dei consumi.",
  },
  {
    slug: "vasca-tra-gli-ulivi",
    title: "Vasca tra gli ulivi",
    place: "Lucca",
    type: "A sfioro",
    year: 2022,
    img: "/media/acquaviva-pergola-tramonto.webp",
    alt: "Piscina a sfioro con pergola tra gli ulivi al tramonto, nelle colline di Lucca",
    w: 1600,
    h: 950,
    challenge:
      "Una collina con uliveto e un panorama da valorizzare senza stravolgere il paesaggio agricolo.",
    solution:
      "Vasca a sfioro allineata all'orizzonte e pergola in legno per l'ombra, con materiali che dialogano con la campagna toscana.",
    result:
      "Una piscina che sembra parte del paesaggio da sempre, perfetta per le lunghe sere d'estate.",
  },
];

export const faqs = [
  {
    q: "Quanto costa una piscina su misura?",
    a: "Dipende da dimensioni, tipologia e finiture. Una piscina interrata su misura parte in genere da alcune decine di migliaia di euro; una a sfioro o a mosaico richiede più lavorazione. Dopo il sopralluogo gratuito ti diamo un preventivo chiaro e senza sorprese.",
  },
  {
    q: "Quanto tempo serve per realizzarla?",
    a: "In media dalle 10 alle 16 settimane dalla firma del progetto, a seconda della complessità e della stagione. Ti diamo un cronoprogramma definito fin dall'inizio e ti aggiorniamo a ogni fase.",
  },
  {
    q: "Vi occupate anche dei permessi?",
    a: "Sì. Ti affianchiamo nella parte burocratica e nella progettazione a norma, coordinandoci con il tuo tecnico o mettendone a disposizione uno di fiducia.",
  },
  {
    q: "In quali zone lavorate?",
    a: "Operiamo in tutta la Versilia e la Costa Toscana: Forte dei Marmi, Pietrasanta, Viareggio, Camaiore, Lucca, Massa e provincia.",
  },
  {
    q: "Che manutenzione richiede una piscina a mosaico?",
    a: "Meno di quanto si pensi. Il mosaico vetroso di qualità è resistente e facile da pulire; ti lasciamo istruzioni chiare e restiamo disponibili con un servizio di assistenza dedicato.",
  },
];

export const reviews = [
  {
    quote:
      "Avevamo un giardino in pendenza e pensavamo fosse impossibile. Hanno disegnato una piscina a sfioro che sembra nata con la villa. Seguiti in ogni dettaglio.",
    name: "Famiglia Bertelli",
    place: "Forte dei Marmi",
  },
  {
    quote:
      "Trasparenza totale fin dal primo preventivo. Tempi rispettati, cantiere pulito. La spa serale è diventata il nostro posto preferito.",
    name: "Marco e Giulia",
    place: "Pietrasanta",
  },
  {
    quote:
      "Il mosaico è una meraviglia, cambia colore con la luce del tramonto. Lavoro da veri artigiani. Consigliatissimi.",
    name: "Sig.ra Lombardi",
    place: "Viareggio",
  },
];

export const guides = [
  {
    slug: "quanto-costa-una-piscina-a-sfioro",
    title: "Quanto costa una piscina a sfioro? La guida onesta",
    excerpt:
      "Cosa incide davvero sul prezzo di una piscina a sfioro e come leggere un preventivo senza sorprese.",
    date: "2026-05-12",
    body: [
      "Il costo di una piscina a sfioro dipende da tre fattori principali: le dimensioni della vasca, il dislivello del terreno e le finiture scelte. Lo sfioro richiede una vasca di compenso e un sistema di ricircolo più elaborato rispetto a una piscina a skimmer, ed è questo a incidere sul prezzo.",
      "In Versilia, per una villa con vista, il valore aggiunto è l'effetto 'acqua sospesa': per ottenerlo serve una progettazione idraulica precisa. Diffida dei preventivi troppo bassi: spesso nascondono voci escluse (movimento terra, locale tecnico, illuminazione).",
      "Il nostro consiglio: parti sempre da un sopralluogo. Solo vedendo il terreno possiamo dirti cosa è davvero possibile e darti un numero affidabile, non una forbice generica.",
    ],
  },
  {
    slug: "permessi-e-tempi-costruzione-piscina",
    title: "Permessi e tempi: cosa aspettarti prima del primo tuffo",
    excerpt:
      "Autorizzazioni, cronoprogramma e stagionalità: come organizzare i lavori per essere pronti per l'estate.",
    date: "2026-04-03",
    body: [
      "Costruire una piscina interrata richiede quasi sempre un titolo edilizio. La procedura cambia in base al Comune e ai vincoli paesaggistici, molto presenti sulla costa toscana. Ti affianchiamo nella parte burocratica per evitare sorprese.",
      "Sui tempi: dalla firma del progetto servono in media 10–16 settimane. Per essere pronti a giugno, l'ideale è iniziare l'iter tra l'autunno e l'inverno precedenti.",
      "Un cronoprogramma chiaro fin dall'inizio è il modo migliore per non rincorrere la stagione. Te lo consegniamo con il preventivo.",
    ],
  },
  {
    slug: "mosaico-o-rivestimento-quale-scegliere",
    title: "Mosaico, PVC o piastrella: quale rivestimento scegliere",
    excerpt:
      "Estetica, durata e manutenzione a confronto per scegliere la finitura giusta per la tua piscina.",
    date: "2026-03-08",
    body: [
      "Il rivestimento decide il colore dell'acqua, la sensazione al tatto e la manutenzione negli anni. Il mosaico vetroso è il più pregiato: cambia riflesso con la luce ed è durevole, ma richiede posa artigianale.",
      "La membrana in PVC armato è più economica e veloce da posare, con una gamma di colori ampia; la piastrella in gres è un ottimo compromesso tra estetica e costo.",
      "Non esiste una scelta 'migliore' in assoluto: dipende dal budget, dallo stile della villa e da quanto conta per te l'effetto materico. In sopralluogo ti facciamo toccare i campioni.",
    ],
  },
];
