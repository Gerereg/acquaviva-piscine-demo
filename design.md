# Design System — Acquaviva

Direzione artistica: **Mediterraneo luminoso**. Premium, caldo, solare. Niente bianco freddo, niente look "bootstrap". Foto grandi, molto respiro, tipografia di carattere.

## Palette colori

| Ruolo | Hex | Uso |
|---|---|---|
| **Blu profondo** | `#0A3D4A` | Testi principali, sezioni scure, footer — l'acqua in profondità |
| **Turchese acqua** | `#1FA0A8` | Accento primario, link, dettagli, hover |
| **Azzurro chiaro** | `#BFE3E0` | Sfondi tenui, separatori, dettagli soft |
| **Bianco caldo** | `#FAF7F1` | Sfondo base (MAI bianco puro #FFFFFF) |
| **Sabbia** | `#EDE3D2` | Sfondi alternati di sezione, card |
| **Sole / terracotta** | `#E8A04B` | CTA principali, accenti caldi — contrasto col blu = mediterraneo |
| **Inchiostro** | `#06262E` | Testo su sfondi chiari quando serve massimo contrasto |

Regola: blu/turchese = fiducia e acqua; terracotta = calore e azione (riservato alle CTA).

## Tipografia

- **Display / titoli:** `Fraunces` (serif caldo, di carattere) — pesi 400/500/600, optical size alta per i titoli grandi
- **Testo / UI:** `Inter` — pesi 400/500/600
- Scala tipografica ampia: titoli hero molto grandi (clamp), corpo ≥ 18px
- `font-display: swap` sempre

## Spaziatura & layout
- Sezioni con molto respiro verticale (generoso padding)
- Griglia a 12 colonne, max-width contenuto ~1200–1280px, hero full-bleed
- Angoli morbidi su card e immagini (radius medio-grande)
- Niente bordi netti ovunque: profondità con ombre morbide e sovrapposizioni

## Immagini
- Generate con AI, mood mediterraneo luminoso (sole, acqua turchese, ville, verde mediterraneo)
- Hero full-screen, foto lifestyle (non solo "prodotto")
- Tutte WebP/AVIF, slug parlanti, alt-text descrittivo, `width`/`height` impostati

## Motion (alto impatto / creativo)
Stack: **GSAP + ScrollTrigger** + **Lenis** (smooth scroll).
- Hero: leggero ken-burns/parallax sull'immagine
- Reveal morbidi degli elementi allo scroll (fade + translate)
- Numeri animati (counter) nelle statistiche
- Gallery che si svela progressivamente
- Transizioni di pagina fluide (Astro View Transitions)
- **Regole:** durate brevi (200–600ms), easing morbido, rispettare `prefers-reduced-motion`, mai animazioni che bloccano la lettura o pesano sulla performance

## Tono di voce
Elegante, caldo, sicuro. Parla di sogno e fiducia, non di prezzo. Frasi brevi. Niente cliché tipo "siamo i migliori dal 1990".

## Da NON fare
- ❌ Bianco freddo puro come sfondo
- ❌ Più di 2 famiglie di font
- ❌ Animazioni eccessive che distraggono o rallentano
- ❌ Stock photo evidenti / cliché
- ❌ Testo grigio chiaro illeggibile su bianco
