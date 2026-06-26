# Design System — Vesta

Direzione artistica: **"Materico, caldo, luce da bottega."**
Materia tattile protagonista (venatura del legno, acciaio spazzolato, pietra, fiamma).
Foto grandi, molto respiro. **Zero gradienti decorativi** (ammesso SOLO lo scrim
funzionale sotto i testi sovrimpressi). Niente look "interior generico".

Pensa in **token**, non in aggettivi. Ogni colore e ogni misura qui sotto va mappata nel
theme Tailwind v4 (`@theme` in CSS) e usata SEMPRE tramite token, mai hex sparsi nel markup.

---

## 1. Colore — palette (7 token)

| Token | Nome | Hex | Uso |
|---|---|---|---|
| `graphite` | Grafite caldo | `#211E1A` | Sezioni scure, footer, testo forte su chiaro |
| `ink` | Inchiostro | `#2A2622` | Testo corrente su sfondo chiaro |
| `stone` | Pietra | `#ECE6DC` | **Sfondo base** (MAI `#FFFFFF` puro) |
| `oak` | Quercia | `#B7855A` | Legno: accento materico, sfondi sezione alternati |
| `brass` | Ottone | `#A8854C` | **FILETTO/inlay + micro-dettagli** = segno distintivo |
| `ember` | Brace | `#C2541E` | **CTA e accenti caldi — RISERVATO all'azione** |
| `sage` | Salvia | `#6F7558` | Secondario naturale, bilancia i toni caldi |

Derivati ammessi (solo per scrim, bordi, stati hover — stessa famiglia, non nuovi colori):
- `stone-200 #E3DBCD` (card su pietra), `graphite-700 #2E2A25` (superfici scure soft).
- Scrim hero: `rgba(33,30,26,0.55)` lineare dal basso (funzionale, non decorativo).

**Regole d'uso (vincolanti):**
- Sfondo pagina = `stone`. Sezioni scure = `graphite`. Alternanza calda = `oak` (usato
  pieno con parsimonia, max 1–2 sezioni) e `sage` per blocchi naturali.
- `ember` **compare SOLO** su: bottoni CTA, link CTA, barra mobile. Mai su titoli/icone deco.
- `brass` è il filo conduttore: filetti, nodo del giunto, underline di eyebrow e numeri,
  hairline 1px. Mai grandi campiture d'ottone.
- Contrasto minimo testo/sfondo **AA**: corpo ≥ 4.5:1, display ≥ 3:1. Verificare ink↔stone
  e stone↔graphite.

---

## 2. Tipografia — max 2 famiglie + 1 registro

- **Display / titoli:** **Bricolage Grotesque** (500 / 600 / 700) — grottesco architettonico,
  di carattere. Self-hosted via `@fontsource/bricolage-grotesque`.
- **Testo / UI:** **Inter** (400 / 500 / 600). Self-hosted via `@fontsource-variable/inter`.
- `font-display: swap` su entrambe. Niente terza famiglia.
- **Terzo registro (non un font): "eyebrow"** — Inter 600, **maiuscoletto spaziato**,
  `letter-spacing: 0.18em`, usato per didascalie da catalogo: `MATERIALE · FINITURA · LUOGO`.

### Scala tipografica (clamp, mobile-first)
| Ruolo | Size | Font / peso | LH | Tracking |
|---|---|---|---|---|
| Hero display | `clamp(2.75rem, 7vw, 6rem)` | Bricolage 600 | 0.98 | -0.02em |
| Titolo sezione | `clamp(2rem, 4vw, 3.25rem)` | Bricolage 600 | 1.02 | -0.015em |
| Sottotitolo / H3 | `clamp(1.5rem, 2.5vw, 2rem)` | Bricolage 500 | 1.1 | -0.01em |
| Numero stat | `clamp(2.5rem, 5vw, 4rem)` | Bricolage 600 | 1 | -0.02em |
| Corpo large | `1.25rem` (20px) | Inter 400 | 1.55 | 0 |
| Corpo | `1.125rem` (18px) **min** | Inter 400 | 1.6 | 0 |
| Eyebrow | `0.8125rem` (13px) | Inter 600 UPPER | 1.2 | 0.18em |
| Caption / dato | `0.875rem` (14px) | Inter 500 | 1.4 | 0.02em |

Corpo **mai sotto 18px**. Titoli hero a peso 600 (non 700: il grottesco resta sobrio).

---

## 3. Layout & spaziatura
- **Container** max-width `1280px`; gutter `1.25rem` (20px) mobile / `2rem` (32px) ≥ md.
- **Padding verticale sezione**: `clamp(4.5rem, 10vw, 9rem)`. Respiro generoso.
- Griglia editoriale **asimmetrica** nelle realizzazioni (non una grid regolare 3×).
- Radius: immagini/card `4px` (sobrio, da falegnameria — non angoli morbidi "app").
  Bottoni `2px`. Niente radius grandi "bolla".
- Profondità con **ombre morbide e basse** (`0 1px 2px rgba(33,30,26,.06)`), non bordi netti
  ovunque. I bordi quando servono sono **filetti brass 1px**.
- Mobile-first. Niente overflow orizzontale a 320px. Tap target ≥ 44px.

---

## 4. SEGNO DISTINTIVO (uno solo) — "il filetto d'ottone"
Una **sottile linea inlay in ottone (`brass`, 1px)** con un piccolo **nodo**, ispirata al
**giunto di falegnameria** (incastro a coda di rondine). È l'unico elemento memorabile:
tutto il resto resta sobrio.

**Geometria del nodo (spec):**
- Il filetto è una linea 1px `brass`. Al centro (o ancorato a sinistra sotto un eyebrow)
  porta un **nodo**: piccolo rombo `8px` ruotato 45° OPPURE una tacca a coda di rondine
  (trapezio 14×8px) — un solo motivo, riusato ovunque.
- **Usi ammessi (3, non di più):**
  1. **Divisore di sezione** — filetto orizzontale con nodo (centrato su mobile, ancorato a
     sinistra del container su desktop).
  2. **Underline** sotto eyebrow e sotto i **numeri** delle statistiche/processo (24–32px).
  3. **Micro-dettaglio** d'angolo (registro/segno di squadra) nell'hero e nelle card materia.
- Implementato come **componente** `BrassRule.astro` + util CSS, mai ridisegnato a mano.
- **Vietato:** usare il filetto come cornice continua attorno a tutto, o come griglia di
  hairline diffusa (sarebbe "broadsheet" generico). È un accento, non una gabbia.

---

## 5. Immagini & media
- **Asset reali stock** (Mixkit video, Unsplash foto). **Niente AI generativa.**
- Hero: **video full-bleed** (mani che lavorano il legno / dettaglio cucina / fiamma su
  piano), ~1024px, no audio, **WebM (VP9) + MP4 (H.264) + poster WebP**. `<video>` con
  `poster`, `muted`, `playsinline`, `autoplay`, `loop`; fermo su `prefers-reduced-motion`.
- Foto: **WebP** (q≈72), slug parlanti (`vesta-isola-quercia.webp`), `width`/`height`
  SEMPRE, `alt` descrittivo, `loading="lazy"` + `decoding="async"` sotto la fold.
- Macro di materia (acciaio, legno, pietra, laccato) per la sezione "Le nostre materie".

---

## 6. Motion
Stack: **GSAP + ScrollTrigger** + **Lenis** (smooth scroll) + **Astro View Transitions**.
- Reveal: `opacity 0→1` + `translateY 16px→0`, stagger 60–80ms.
- **Counter animati** sulle 3 statistiche (30+, 600+, 100%).
- **Parallax** hero leggerissimo (≤ 8% di movimento).
- Hover micro-interazioni su card (sollevamento ombra + nodo brass che "si chiude").
- **Vincoli:** durate **200–600ms**, easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- **`prefers-reduced-motion`: SEMPRE rispettato** → niente transform/parallax/autoplay,
  stato finale statico. Le animazioni non devono far calare Lighthouse mobile < 85.

---

## 7. Tono di voce (copy)
Artigiano, caldo, sicuro. Parla di **mani, materia, tempo, misura**. Frasi brevi.
Niente cliché, niente superlativi vuoti. Italiano ovunque, `<html lang="it">`.

---

## Da NON fare (design)
- ❌ `#FFFFFF` puro come sfondo (usa `stone #ECE6DC`).
- ❌ Più di 2 famiglie di font.
- ❌ Gradienti decorativi (solo scrim funzionale sotto testo).
- ❌ `ember #C2541E` fuori dalle CTA.
- ❌ Filetto brass come cornice/gabbia continua o hairline-grid da broadsheet.
- ❌ Render/stock photo cliché evidenti. Angoli "bolla" da app. Ombre dure.
- ❌ Hex sparsi nel markup invece dei token. `console.log`/secret nel client.
