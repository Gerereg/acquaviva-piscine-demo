# CLAUDE.md — Acquaviva (sito demo piscine)

Leggi anche: `brief.md` (strategia), `design.md` (direzione artistica), `sitemap.md` (pagine/contenuti).

## Cos'è
Sito demo ad alto impatto visivo per un'azienda immaginaria di piscine su misura in Versilia (brand: **Acquaviva**). Obiettivo: generazione lead. Vedi `brief.md`.

## Stack
- **Astro** + **Tailwind CSS** (utility-first)
- **TypeScript**
- **GSAP** + **ScrollTrigger** per le animazioni allo scroll
- **Lenis** per lo smooth scroll
- **Astro View Transitions** per le transizioni di pagina
- Font: **Fraunces** (titoli) + **Inter** (testo) — self-hosted o Fontsource, con `font-display: swap`

## Comandi
```bash
npm install        # installa dipendenze
npm run dev        # server di sviluppo
npm run build      # build di produzione
npm run preview    # anteprima della build
```
> Nota: il progetto va ancora scaffoldato (`npm create astro@latest`). Vedi sezione Setup.

## Setup iniziale (prima volta)
1. `npm create astro@latest` (template minimal/empty)
2. Aggiungere Tailwind: `npx astro add tailwind`
3. Installare: `npm i gsap lenis @fontsource/fraunces @fontsource/inter`
4. `git init` + primo commit "scheletro"
5. Configurare la palette di `design.md` nel theme Tailwind

## Convenzioni
- **Design system = `design.md`**: usare SEMPRE i colori/font/spaziature definiti lì. Mappare la palette in `tailwind.config` come token (es. `sea`, `aqua`, `sand`, `sun`).
- Componenti `.astro` piccoli e riutilizzabili in `src/components/`.
- Sezioni della home come componenti separati (`Hero.astro`, `PoolTypes.astro`, `Process.astro`, ...).
- Immagini: WebP/AVIF, slug parlanti (`acquaviva-infinity-tramonto.webp`), `width`/`height` sempre, alt-text descrittivo, `loading="lazy"` sotto la fold.
- Italiano ovunque, `<html lang="it">`.
- Mobile-first. Niente overflow orizzontale a 320px. Tap target ≥ 44px. Body ≥ 16px.

## Regole sulle animazioni
- Rispettare `prefers-reduced-motion`.
- Durate brevi (200–600ms), easing morbido.
- Le animazioni non devono bloccare la lettura né far calare Lighthouse mobile sotto 85.

## SEO (built-in fin da subito)
- `<title>` + meta description unici per pagina (con città + servizio).
- Open Graph + Twitter card (immagine 1200×630).
- JSON-LD Schema.org `LocalBusiness`.
- Un solo `<h1>` per pagina, gerarchia heading corretta.

## Da NON fare
- ❌ Niente lorem ipsum: usare i testi reali (li scriviamo, vedi `sitemap.md`).
- ❌ Niente bianco freddo puro (#FFF) come sfondo: usare `#FAF7F1`.
- ❌ Niente più di 2 famiglie di font.
- ❌ Niente `console.log`/`debugger` in produzione.
- ❌ Niente secret/API key nel client.
- ❌ Non rcompilare con `tsc`/build con errori.

## Stato del progetto
- [x] Brief, design system, sitemap definiti
- [x] Scaffold Astro + Tailwind + dipendenze (progetto in `verdant-venus/`)
- [x] Media reali integrati: video hero (Mixkit) + foto (Unsplash), ottimizzati WebM/WebP in `public/media/`
- [x] Home page (tutte le sezioni della sitemap, build verde, mobile ok) — direzione "editoriale immersivo", gradienti decorativi rimossi, segno distintivo "linea d'acqua"
- [ ] Pagine interne (Realizzazioni, Piscine, Chi siamo, Come lavoriamo, Contatti, Privacy/Cookie)
- [ ] SEO, legale, form, performance, deploy (vedi `CHECKLIST-RILASCIO.md`)

> Nota: la base Astro è nella sottocartella `verdant-venus/` (nome generato dallo scaffold).
> Comandi dalla root: `npm --prefix verdant-venus run dev` / `... run build`.

## Metodo (perché il design è venuto pulito — replicabile)
Il risultato non è venuto da "tanti prompt", ma da tre cose moltiplicate. Replicare in quest'ordine:
1. **Brief opinionato PRIMA del codice** (`design.md` + `brief.md`): vincoli concreti, non aggettivi. Palette con hex e ruoli, font con pesi, divieti espliciti (es. "MAI #FFF", "terracotta solo CTA"). È ciò che impedisce lo scivolamento nei look generici.
2. **Skill `frontend-design`** per il *metodo*: ragionare in token, scegliere **un solo segno distintivo** (qui la "linea d'acqua"), evitare i 3 default da AI, auto-critica prima di costruire.
3. **Loop di verifica visiva**: screenshot dopo ogni step (preview MCP) → trovati e corretti bug reali (layer CSS, z-index) invece di consegnare alla cieca.

Regola d'oro: se un design viene anonimo, di solito manca il punto 1 (si è partiti dal codice).

## Crediti media (tutto stock, nessuna AI generativa)
- **Video hero:** Mixkit (licenza libera, no attribuzione obbligatoria) — clip acqua piscina.
- **Foto:** Unsplash (8 scatti, piscine/ville mediterranee).
- **Pipeline:** scaricati e ottimizzati in locale con `ffmpeg` (video → WebM/MP4 + poster) e `cwebp` (foto → WebP). File in `verdant-venus/public/media/` con slug parlanti.
- **Sostituzione:** per usare scatti reali dei cantieri, rimpiazzare i file mantenendo gli stessi nomi.
