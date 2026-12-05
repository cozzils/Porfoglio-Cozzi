# Portfolio di Luca Cozzi

Sito statico in Astro. Design: serigrafia/cartoleria (carta, cobalto, lime, rosa; League Gothic, Bodoni Moda, Schibsted Grotesk). Cursore 3D con Three.js e comparse con GSAP, entrambi in lazy-load. Vedi `PRODUCT.md`, `DESIGN.md`.

## Comandi
- `npm install` · `npm run dev` · `npm run build` · `npm run preview`

## Prima di pubblicare (placeholder gialli nel sito)
- Prezzi delle 3 offerte, testimonianza e screenshot AF Elektra, P.IVA/dati fiscali, link di prenotazione call. (Nessuna foto: scelta di Luca.)
- `src/site.ts`: `formEndpoint` (Formspree/Web3Forms) e `bookingUrl`.
- Privacy: bozza in `src/pages/privacy.astro`, da far validare.
- Analytics: commento in `src/layouts/Base.astro`.
- Il vecchio sito (HTML/CSS/JS) resta nella storia di `main` e nel tag `backup-pre-restyling-2026-12-05`.
- Aggiungere `?static` all'URL disattiva occhi e animazioni di comparsa (utile per catture e stampa).
