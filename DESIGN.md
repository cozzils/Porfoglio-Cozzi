---
name: Luca Cozzi - portfolio
description: Un oggetto da cartoleria in serigrafia: nome enorme che scorre, adesivi inclinati, un cursore 3D lime. Carta calda, blu cobalto, lime e rosa.
colors:
  paper: "#F3EEE3"
  ink: "#101014"
  cobalt: "#2A3BFF"
  lime: "#D6F25B"
  pink: "#FFA6CF"
  placeholder-yellow: "#FFE14D"
typography:
  display:
    fontFamily: "League Gothic, Arial Narrow, Impact, sans-serif"
    fontSize: "clamp(4.2rem, 11vw, 10.5rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.005em"
  serif-italic:
    fontFamily: "Bodoni Moda, Didot, Georgia, serif"
    fontSize: "clamp(3rem, 8vw, 8rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sticker: "12px"
  pill: "999px"
  frame: "20px"
spacing:
  page-pad: "clamp(20px, 4vw, 56px)"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "16px 28px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "16px 28px"
  sticker-pink:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sticker}"
---

# Design System: Luca Cozzi - portfolio

## Overview
Un oggetto da cartoleria stampato in serigrafia, non un'interfaccia "tech". Il nome LUCA COZZI scorre in cima in League Gothic enorme; titoli che mescolano Bodoni corsivo e condensato maiuscolo; adesivi inclinati; un cursore 3D lime che invita a cliccare. Direzione fissata da Luca (riferimento: cydstumpel.nl, "poco AI e che catturi l'occhio"): ne prende il linguaggio, nessun asset. Modo: Persuade.

## Colors
- **Carta (#F3EEE3):** il fondo di default, caldo.
- **Blu cobalto (#2A3BFF):** colore di campo: sezione "Come lavoro" interamente cobalto, wordmark, pulsante primario.
- **Lime (#D6F25B):** fascia scorrevole, caso studio a campo intero, cursore 3D, adesivi.
- **Rosa (#FFA6CF):** sezione contatti a campo intero, badge circolare, adesivi.
- **Inchiostro (#101014):** testo e filetti da 2px. **Giallo segnaposto (#FFE14D):** solo per i campi da compilare, sempre con bordo tratteggiato.
Contrasto verificato AA (Lighthouse accessibilita' 100). Il testo su cobalto e' carta; su lime/rosa e' inchiostro.

## Typography
League Gothic maiuscolo per nomi, titoli di sezione e righe; Bodoni Moda corsivo per frasi, sottotitoli e navigazione; Schibsted Grotesk per testo corrente e moduli. Titoli piu' grandi del limite abituale per scelta del riferimento. Tracking mai sotto -0.02em.

## Layout
Pagina a righe a tutta larghezza separate da filetti da 2px (servizi, passi del metodo, tappe, progetti): niente card uguali. Una colonna sotto 860px; il palco hero passa dopo il testo. Padding laterale `--pad`.

## Elevation & Depth
Piatto. Nessuna ombra; profondita' solo dal cambio di campo colore e dal cursore 3D (materiale toon con contorno nero).

## Shapes
Adesivi con raggio 12px e rotazione di pochi gradi; pillole per azioni e tag; badge circolare con testo su tracciato; cornici tratteggiate da 20px per i segnaposto.

## Components
- **Pillola primaria:** cobalto con testo carta, diventa inchiostro al passaggio.
- **Adesivo:** League Gothic maiuscolo su rosa, lime o cobalto, inclinato; entra con rimbalzo.
- **Riga servizio:** a tutta larghezza; all'hover diventa cobalto.
- **Occhi:** due cerchi geometrici con pupille che seguono il puntatore (con movimento ridotto restano fermi).
- **Cursore 3D:** estruso, lime con contorno nero, segue il puntatore; solo se il dispositivo lo consente, altrimenti disegno statico.

## Do's and Don'ts
- Fai: un campo colore per sezione, adesivi con parole vere (mai decorazioni vuote), segnaposto gialli visibili per ogni dato mancante.
- Fai: lasciare il contenuto visibile senza JavaScript e con movimento ridotto.
- Non: eyebrow sopra i titoli, numeri di sezione, card uguali con icona, ombre nette, gradienti sul testo, sfere o nodi luminosi (look "AI" da evitare).
- Non: copiare asset, testi o illustrazioni del sito di riferimento.
