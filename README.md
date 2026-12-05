# Portfolio di Luca Cozzi

Sito statico in Astro. 3D con Three.js caricato in lazy-load (solo se il dispositivo lo consente), animazioni con GSAP.

## Comandi
- `npm install` · `npm run dev` · `npm run build` · `npm run preview`

## Prima di pubblicare (placeholder gialli nel sito)
- Prezzi delle 3 offerte, testimonianza e screenshot AF Elektra, foto, P.IVA/dati fiscali, link di prenotazione call.
- `src/site.ts`: `formEndpoint` (Formspree/Web3Forms) e `bookingUrl`.
- Privacy: bozza in `src/pages/privacy.astro`, da far validare.
- Analytics: commento in `src/layouts/Base.astro`.
- Il vecchio sito (HTML/CSS/JS) resta nella storia di `main` e nel tag `backup-pre-restyling-2026-12-05`.
