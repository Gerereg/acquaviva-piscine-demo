# CLAUDE.md — Vesta (sito demo cucine su misura)

Leggi anche: `brief.md` (strategia), `design.md` (direzione artistica + token), `sitemap.md`
(pagine, copy, NAP). **`design.md` è la fonte di verità**: colori, font e misure si usano
SEMPRE come token, mai hex sparsi.

## Cos'è
Sito demo ad alto impatto per **Vesta — Cucine su misura**, atelier immaginario in Brianza
(Lentate sul Seveso). Obiettivo unico: **generazione lead** (form "Richiedi il tuo progetto",
oppure telefono / WhatsApp). Niente booking online. Vedi `brief.md`.

## Stack
- **Astro** + **Tailwind CSS v4** (token in `@theme`, dentro `global.css`)
- **TypeScript** (build senza errori)
- **GSAP** + **ScrollTrigger** (reveal, counter, parallax), **Lenis** (smooth scroll)
- **Astro View Transitions** (transizioni di pagina)
- Font self-hosted via Fontsource: **Bricolage Grotesque** (display) + **Inter** (testo),
  `font-display: swap`.

## Struttura
- App Astro nella sottocartella **`site/`**. Comandi dalla cartella `vesta/`:
  `npm --prefix site run dev` / `... run build` / `... run preview`.
- Componenti `.astro` piccoli in `site/src/components/`; ogni sezione home un componente
  (`Hero.astro`, `Manifesto.astro`, `Materie.astro`, `Anatomia.astro`, `Realizzazioni.astro`,
  `Processo.astro`, `Recensioni.astro`, `Atelier.astro`, `FinalCTA.astro`).
- Segno distintivo come componente riusabile `ui/BrassRule.astro` (il "filetto d'ottone").
- Dati brand/NAP centralizzati in `site/src/data/site.ts` (single source).

## Convenzioni
- **Token** dal `design.md`: `graphite ink stone oak brass ember sage` + scala tipografica
  clamp. Mai hex inline. `ember` SOLO sulle CTA.
- Media in `site/public/media/`, WebP/MP4/WebM, slug parlanti, `width`/`height` sempre,
  alt descrittivi, `loading="lazy"` sotto la fold.
- Italiano ovunque, `<html lang="it">`. Mobile-first, no overflow a 320px, tap target ≥ 44px,
  corpo ≥ 18px.

## Animazioni
- Rispettare SEMPRE `prefers-reduced-motion`. Durate 200–600ms, easing morbido.
- Non bloccare la lettura, non far calare Lighthouse mobile < 85.

## SEO
- `<title>` + meta description unici (città + servizio), un solo `<h1>`, gerarchia heading.
- Open Graph + Twitter card 1200×630. JSON-LD `LocalBusiness` con NAP da `sitemap.md`.

## Da NON fare (sintesi — dettaglio in brief.md/design.md)
- ❌ Lorem ipsum (usare i testi reali in `sitemap.md`).
- ❌ `#FFFFFF` puro come sfondo (usare `stone #ECE6DC`).
- ❌ > 2 famiglie di font. Gradienti decorativi (solo scrim funzionale).
- ❌ `ember` fuori dalle CTA. Filetto brass come cornice/gabbia continua.
- ❌ Prenotazione online. `console.log`/secret/API key nel client. Build con errori TS.

## Asset (stock reale, ottimizzati — niente AI generativa)
- Video hero: **Mixkit** (licenza libera). Foto: **Unsplash** (8–10, mood materico).
- Pipeline locale: `ffmpeg` (video → WebM VP9 + MP4 H.264 + poster WebP, ~1024px, no audio),
  `cwebp` (foto → WebP q≈72). File in `site/public/media/` con slug parlanti.

## Metodo (replicabile — perché il design viene pulito)
1. **Brief opinionato PRIMA del codice** (`design.md` + `brief.md`): vincoli concreti e
   misurabili, non aggettivi. Palette con hex e ruoli, font con pesi, divieti espliciti.
2. **Skill `frontend-design`** per il metodo: ragionare in token, UN SOLO segno distintivo
   (qui il "filetto d'ottone"), evitare i 3 default da AI, auto-critica prima di costruire.
3. **Verifica visiva**: screenshot desktop + mobile dopo ogni step, correggere i bug reali.

## Stato del progetto
- [x] Brief, design system, sitemap (questi file)
- [x] Scaffold Astro 7 + Tailwind v4 + GSAP/Lenis + Fontsource in `site/` (base riusata
  dal progetto Acquaviva, contenuti/token/font tutti Vesta)
- [x] Asset reali ottimizzati in `site/public/media/`: video hero Mixkit (WebM 456KB +
  MP4 592KB + poster WebP) + 9 foto Unsplash WebP + OG 1200×630
- [x] Home page (10 sezioni della sitemap), build verde, verifica screenshot desktop +
  mobile, nessun overflow a 320px, niente errori console
- [x] Pagine stub interne anti-404: `/realizzazioni`, `/privacy`, `/cookie`
- [ ] Pagine interne complete, performance/Lighthouse, deploy (vedi `CHECKLIST` Acquaviva)

## Crediti media (tutto stock reale, nessuna AI generativa)
- **Video hero:** Mixkit clip 27210 "carpenter sanding a table" (licenza libera, no
  attribuzione). Transcodificato con `ffmpeg` → WebM VP9 + MP4 H.264 (~1024px, no audio) +
  poster WebP.
- **Foto:** Unsplash (9 scatti: 2 macro materia legno/pietra, interni cucine reali,
  bottega di falegnameria). Scaricate `fm=webp&q=72` con crop mirati e slug parlanti.
- **Sostituzione:** per usare scatti reali dell'azienda, rimpiazzare i file in
  `site/public/media/` mantenendo gli stessi nomi.
- **Segno distintivo:** `ui/BrassRule.astro` (il filetto d'ottone, nodo a farfalla).
  Logo/favicon = stesso nodo a farfalla in ottone.
