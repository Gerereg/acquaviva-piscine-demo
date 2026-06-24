# Checklist completa sito web — dall'idea al post-lancio

Ordine cronologico reale: dalla primissima cosa (capire cosa stai costruendo e per chi) fino alle settimane dopo il go-live.
Le icone indicano solo la **priorità**, non l'ordine:
🔴 bloccante · 🟠 importante · ⚪ consigliato

---

## FASE 0 — Strategia & discovery (prima di scrivere una riga di codice)

### STEP 1 — Definisci nicchia e obiettivo
- 🔴 Identifica la nicchia / settore (es. coperture edili, hotel, studio dentistico)
- 🔴 Definisci l'obiettivo del sito (generare lead? prenotazioni? vetrina?)
- 🔴 Definisci il pubblico target e l'area geografica (città/zona servita)
- 🟠 Definisci l'azione principale che l'utente deve compiere (la CTA chiave)
- ⚪ Definisci 2–3 obiettivi misurabili (es. X form/mese)

### STEP 2 — Analisi competitor & reference
- 🔴 Trova 3–5 siti competitor reali nella stessa nicchia/zona
- 🟠 Trova 2–3 siti "reference" che ti piacciono come stile/struttura
- 🟠 Annota: sezioni che usano tutti, CTA, struttura menu, tono
- 🟠 Identifica cosa fare meglio dei competitor (punto di differenza)
- ⚪ Salva screenshot/link in una cartella `/reference`

### STEP 3 — Raccolta materiali dal cliente
- 🔴 Dati aziendali reali: ragione sociale, P.IVA, REA, indirizzo, telefono, email
- 🔴 Logo (vettoriale se possibile) + colori del brand
- 🟠 Foto reali (lavori, sede, team) — niente solo stock
- 🟠 Testi/servizi o almeno i punti chiave da cui scrivere
- ⚪ Recensioni/testimonianze reali

### STEP 4 — Brief & documenti di progetto (i file `.md`)
- 🔴 Scrivi `brief.md`: nicchia, obiettivo, target, competitor, CTA, tono
- 🔴 Scrivi `CLAUDE.md`: stack, comandi (build/dev/test), convenzioni, struttura cartelle, cosa NON fare
- 🟠 Scrivi `sitemap.md`: elenco pagine + sezioni di ciascuna
- 🟠 Scrivi `contenuti.md`: testi reali pagina per pagina (o dove prenderli)
- ⚪ Scrivi `design.md`: palette, font, stile (moodboard a parole)

### STEP 5 — Decisioni tecniche & setup progetto
- 🔴 Scegli lo stack (es. Next.js + Tailwind + TypeScript) e congelalo
- 🔴 Inizializza il progetto e fai `git init` + primo commit "scheletro"
- 🟠 Configura linter + formatter (ESLint, Prettier) e TypeScript
- 🟠 Decidi hosting (Vercel/Netlify) e provider mail (ZeptoMail)
- ⚪ Imposta cartelle: `/reference`, `/assets`, struttura componenti

---

## FASE 1 — Costruzione (su staging)

### STEP 6 — Struttura & layout
- 🔴 Costruisci la sitemap reale: pagine + navigazione + footer
- 🟠 Layout base (header, footer, griglia) prima dei contenuti
- 🟠 Definisci i componenti riutilizzabili (card, hero, sezioni)

### STEP 7 — Contenuti reali
- 🔴 Rimuovi ogni lorem ipsum / placeholder
- 🔴 Inserisci info reali complete: nome, telefono, email, indirizzo, P.IVA
- 🟠 Foto reali del cliente nelle sezioni chiave
- 🟠 CTA principali chiare e cliccabili da ogni pagina
- 🟠 Telefono = link `tel:`, email = `mailto:`/form, WhatsApp = `wa.me`
- ⚪ Tono di voce coerente su tutte le pagine

### STEP 8 — Immagini & performance
- 🟠 Rinomina con slug parlanti (`apex-rifacimento-tetto.webp`)
- 🟠 Converti in WebP/AVIF
- 🟠 Ridimensiona al reale (max 1600w hero, 800w card)
- 🟠 `width`/`height` su ogni `<img>` (evita layout shift / CLS)
- 🟠 Alt-text descrittivo su tutte le immagini
- ⚪ Comprimi (Squoosh/TinyPNG): nessun file > 200 KB
- ⚪ `loading="lazy"` sotto la fold
- ⚪ Video hero con `preload="metadata"` + `poster`
- ⚪ Page loader (no FOUC) · font con `font-display: swap`

### STEP 9 — Mobile & UI/UX
- 🔴 `<meta viewport>` impostato
- 🟠 Tap target ≥ 44×44px
- 🟠 Testo leggibile senza zoom (body ≥ 16px)
- 🟠 Nessun overflow orizzontale (test a 320px)
- 🟠 Titoli mai spezzati a metà parola
- 🟠 Menu hamburger funzionante
- ⚪ Spaziature/colori/font coerenti · stati hover/focus · errori form chiari

### STEP 10 — SEO on-page
- 🔴 `<title>` + meta description unici per pagina (città + servizio)
- 🔴 `<html lang="it">`
- 🟠 Open Graph + Twitter card + immagine 1200×630
- 🟠 JSON-LD Schema.org (LocalBusiness / RoofingContractor / Hotel…)
- ⚪ Un solo `<h1>` per pagina + gerarchia heading corretta
- ⚪ `<link rel="canonical">` (no duplicati www/non-www)

### STEP 11 — Legale & Privacy (IT)
- 🔴 Ragione sociale + P.IVA + REA in footer
- 🔴 Privacy Policy aggiornata (GDPR)
- 🔴 Cookie Policy + banner consenso (se GA4/marketing)
- 🟠 Cookie di tracciamento bloccati finché non c'è consenso
- ⚪ Termini di servizio (se vendita/servizi)

### STEP 12 — Form & lead capture (su staging)
- 🔴 Form punta a endpoint reale (no `mailto:`)
- 🔴 ZeptoMail Mail Agent configurato + SPF/DKIM verificati
- 🔴 Checkbox consenso privacy + link alla policy
- 🟠 Validazione lato client **e** lato server
- 🟠 Messaggio di successo/errore visibile all'utente
- 🟠 Rate limit (max ~5 invii/min/IP) + honeypot nascosto
- 🔴 Test di invio reale + verifica non-spam (mail-tester.com)
- ⚪ Email di notifica al cliente + autorisposta all'utente

### STEP 13 — Sicurezza
- 🔴 Nessun secret / API key esposto nel client
- 🟠 Security headers (CSP, X-Frame-Options, Referrer-Policy)
- 🟠 SPF + DKIM + DMARC sul dominio
- ⚪ DMARC almeno `p=none` per monitorare
- ⚪ `npm audit` OK (zero high/critical) · mail-tester ≥ 9/10

### STEP 14 — Qualità del codice & build
- 🔴 `tsc --noEmit` pulito
- 🟠 Build di **produzione** completata senza errori
- 🟠 Niente `console.log`/`debugger` in produzione
- ⚪ Codice morto rimosso · TODO/FIXME gestiti · bundle sotto controllo

### STEP 15 — Revisione finale pre-lancio
- 🔴 Tutti i link funzionano (no 404, no `href="#"`)
- 🔴 `robots.txt` presente e non blocca il sito
- 🟠 `sitemap.xml` raggiungibile e referenziata in `robots.txt`
- 🟠 Proofreading finale: nessun refuso
- 🟠 Favicon + apple-touch-icon presenti
- ⚪ Backup/snapshot del progetto prima del go-live

---

## FASE 2 — Rilascio (giorno del go-live)

### STEP 16 — Cutover: dominio, DNS, HTTPS
- 🔴 Dominio puntato a Cloudflare (nameserver)
- 🔴 Propagazione DNS completata (`dig` / `nslookup`)
- 🔴 Certificato SSL valido
- 🔴 Redirect 301 http → https
- 🟠 Redirect www ↔ apex (un solo canonico)
- 🟠 Nessun mixed-content
- ⚪ HSTS attivo

### STEP 17 — Smoke test in produzione (subito dopo)
- 🔴 Home + tutte le pagine chiave caricano sul dominio live
- 🔴 Invio form reale **dal sito in produzione** → mail ricevuta
- 🟠 Testato su Chrome, Safari, Firefox + iOS + Android
- 🟠 Lighthouse mobile ≥ 85
- 🟠 Pagina 404 personalizzata funzionante

---

## FASE 3 — Post-lancio

### STEP 18 — Analytics & Search Console (a sito live)
- 🟠 GA4 property + flusso Web creati
- 🟠 Tag GA4 su tutte le pagine
- 🟠 Verificato in tempo reale (gli hit arrivano)
- 🟠 Consent Mode v2 attivo (se banner cookie)
- 🟠 Search Console: proprietà + verifica
- 🟠 `sitemap.xml` inviata a Search Console
- ⚪ Eventi tracciati (submit form, click tel/wa/email)
- ⚪ Indicizzazione richiesta per home + pagine chiave
- ⚪ GA4 ↔ Search Console collegati

### STEP 19 — Local SEO & presenza
- 🟠 Google Business Profile collegato + link al sito
- 🟠 NAP (Nome, Indirizzo, Telefono) identico ovunque
- ⚪ Schema.org LocalBusiness con `geo` + `openingHours`
- ⚪ PagineGialle, Yelp, Subito (se rilevante)

### STEP 20 — Monitoraggio & consegna al cliente
- 🟠 Uptime monitor attivo (UptimeRobot)
- 🟠 Cliente ha credenziali + guida + contatti di supporto

### STEP 21 — Follow-up (dopo ~2 settimane)
- ⚪ Ricontrollo indicizzazione + dati GA4
- ⚪ Report iniziale al cliente (traffico, prime conversioni)
