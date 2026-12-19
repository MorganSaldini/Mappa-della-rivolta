---
name: reel-mappa
description: Crea reel Instagram (1080x1920) per @mappadellarivolta con voce narrante ElevenLabs, scene animate in stile "carta e ritagli" e "petrolio", effetti sonori su ogni entrata e chiusura con Salva/Condividi/Segui animati. Usala per qualsiasi reel con voce, su storia, dati o cronaca delle piazze.
---

# Reel con voce — Mappa della Rivolta

Rispondi in italiano semplice, con passaggi numerati. Questa skill si aggiunge a `storia-instagram-mappa`: le sue regole (dati veri, paletti legali, voce non da IA, riga finale sulle fonti) valgono anche qui e prevalgono in caso di dubbio.

## 0. Skill collegate (usale in automatico)
- **hook-mappa** per la frase d'apertura (scegli tra i 6 ganci).
- **copione-reel** se l'utente ha mandato un reel di riferimento.
- **piano-contenuti** (punteggio) prima di consegnare il copione o il video.

## 1. Scegli lo schema (prima di scrivere)
Il ritmo segue una curva a **picchi ripetuti**: l'attenzione non deve mai calare a zero. Ogni 4–8 secondi c'è un nuovo picco: un numero che sale, una parola che sbatte, un timbro, una domanda.

**Schema A, "Risultato → come → anello aperto → chi → rivelazione"** (storia, conquiste):
1. Hook: mostra il risultato ("Puoi andare dal medico senza dire che lavoro fai").
2. Come si è ottenuto (data, legge, citazione).
3. Anello aperto a metà: "Com'era prima? Se non lo sai te lo diciamo alla fine."
4. Chi l'ha ottenuto (lotte, scioperi; mai nomi di politici).
5. Rivelazione promessa (com'era prima).
6. Oggi + chiusura.

**Schema B, "Hook → domanda/attesa → re-hook → domanda/attesa → risposta → chiusura"** (cronaca, spiegoni):
1. Hook forte (fatto o numero).
2. Domanda o pausa che crea attesa ("E sai perché?").
3. Re-hook: un secondo fatto che rilancia ("Ma oggi risuonava anche un'altra parola: carovita").
4. Seconda domanda o attesa.
5. Risposta (i luoghi, i dati, il come).
6. Chiusura con chiamata all'azione.

**Schema C, "Cronaca ora per ora"**: hook, piazze in sequenza (una per picco), correzioni o revoche, chiusura.

Durata: 35–60 secondi. Chiedi all'utente quale schema usare solo se non è chiaro; altrimenti proponi tu e vai avanti.

## 2. Fatti e fonti
- Verifica ogni fatto con una ricerca il giorno stesso; numeri di piazza sempre con chi li dà ("oltre 3.500 secondo Bari News24"); stime diverse si mostrano entrambe.
- Prima della pubblicazione ricontrolla com'è andata: se in una città ci sono stati scontri, quella città non si mostra.
- Le fonti stanno in piccolo nell'ultima scena, con la riga obbligatoria: "La mappa riporta informazioni pubbliche con la loro fonte."

## 3. Testo per la voce (ElevenLabs)
- Voce: **Adriatico – Warm Italian Narrator** (voice_id `covxL85MSd0uUrktE45z`), modello **eleven_v4** (o v3). Stability 50%, Similarity 75%, Style 0–10%.
- Numeri e anni in lettere ("millenovecentosettantotto", "tremilacinquecento").
- Tag audio in inglese, pochi: `[calm]` sull'hook, `[serious]`/`[firm]` sui fatti, `[curious]` `[softly]` sull'anello aperto, `[sighs]` sull'ingiustizia, `[determined]` sulla frase forte, `[warm]` sulla chiusura; pause con `[short pause]` `[long pause]` e i puntini. Con v2/Turbo usa invece `<break time="0.8s" />`.
- Chiudi il testo con `[long pause]` perché l'ultima parola non venga tagliata.
- Chiusura tipo: "Salva il video, se ti è stato utile. E condividilo con qualcuno che non lo sa." Il "Segui" resta scritto sullo schermo (tre inviti a voce sono troppi).
- Se generi tu con lo strumento ElevenLabs e non puoi scaricare il file (dominio non consentito), dai all'utente i link diretti ai file e chiedi di allegarli.

## 4. Allinea le scene alla voce
1. `python3 scripts/trascrivi.py voce.mp3` (modello: scarica `sherpa-onnx-whisper-small.tar.bz2` dalle release GitHub di k2-fsa/sherpa-onnx, `pip install sherpa-onnx`). Stampa le pause e il testo di ogni pezzo con i tempi.
2. Fissa l'inizio di ogni scena **sulle pause** e l'entrata di ogni elemento **sulla parola** che lo nomina.
3. Se unisci due file voce: taglia nella pausa, 0,25 s di silenzio, poi `loudnorm=I=-15:TP=-1.5`.

## 5. Grafica
Parti da un esempio in `esempi/` (copialo in `strumenti/social/` del repository, dove c'è `motore.mjs`):
- `reel-storia-ssn23.mjs`: schema A, fondo carta, tessera che si timbra e si strappa, contatori, barra di caricamento, finale Instagram.
- `reel-cronaca-piazze19.mjs`: schema B, video della community come sfondo (render con sfondo trasparente + ffmpeg overlay), mappa d'Italia con città che compaiono, polaroid dei luoghi, email che si scrive.

Stili (si possono mescolare per segnare un cambio di tema):
- **C "Carta e ritagli"**: fondo `foto-v16/carta.jpg`, etichette nere/rosse ruotate, evidenziatore rosso (`.hl` con `display:inline-block` per non coprire la riga sopra).
- **A "Petrolio"**: fondo `#0d4a5c`, giallo `#ffc857`, testo bianco. Usalo per date, numeri, "oggi", "un'altra parola".
- Colori fissi: rosso `#c8322a`, inchiostro `#1c1b1f`. Titoli Barlow Condensed (T), testo Source Sans 3 (C).
- Zone sicure: niente testo importante sopra 250 px o sotto 1620 px.
- Primo fotogramma = copertina (0,6 s).

**Finale Instagram** (sempre): icone disegnate di segnalibro e aeroplanino, non il logo di Instagram. Tocco con cerchio che si allarga → il segnalibro si riempie, l'aeroplanino vola via e torna, il bottone blu "Segui" diventa grigio "Segui già".

## 6. Foto e video
- **Video della community**: prima `python3 scripts/sfoca-video.py ingresso.mp4 uscita.mp4` (ritaglio 9:16 + volti sfocati con YuNet; `YUNET=strumenti/social/yunet.onnx`). Guarda i fotogrammi: togli fumogeni, cartelli con nomi di politici, simboli di partito, volti rimasti nitidi. Chiedi dove e quando sono stati girati: se non sono del giorno raccontato, scrivi "Video: piazze della community dei mesi scorsi".
- **Foto di luoghi**: solo con licenza libera (Wikimedia Commons, CC BY-SA/CC0), con autore nei crediti. Mai disegnarli se l'utente chiede foto. Se il sito delle immagini non è raggiungibile, dai i link delle pagine Commons e chiedi all'utente di allegarle. Sfoca le persone riconoscibili.

## 7. Suoni (`scripts/sfx.py`)
Uso: `python3 scripts/sfx.py fx.wav durata eventi.json`, con eventi `[["tipo", secondi, durata?], ...]` (tempi già spostati di 0,6 s per la copertina). Mix: voce in primo piano, effetti `volume=0.9` del file generato (sono già bassi).

| Momento | Tipo |
|---|---|
| Testo o card che entra | `entrata` |
| Numero/anno che sale | `riser` + `bling` alla fine, oppure `contatore` |
| Data, nome, parola forte che sbatte | `impatto`; due parole scandite: `battito` |
| Riga che scorre | `swish` |
| Barra che si riempie | `carica`, poi `impatto` sul banner che entra dopo |
| Timbro, "te lo diciamo alla fine" | `timbro` |
| Foglio/tessera che entra | `carta`; che si rompe: `strappo` |
| Tocchi Salva/Condividi/Segui | `tap`; aeroplanino: `aereo`; email che si scrive: `tastiera` |

Regole dell'utente: **niente fruscii di stacco** tra una scena e l'altra (solo suoni legati a un elemento che entra), niente bling ripetuti, volumi morbidi.

## 8. Controllo e consegna
1. Fotogrammi chiave (uno per scena) letti con Read: testo tagliato, sovrapposizioni, volti, zone sicure.
2. Render: `node reel-xxx.mjs video` → `out16/reel-xxx.mp4`. Controlla durata e `volumedetect` (max sotto 0 dB).
3. Commit di generatore, audio (mp3, non wav) e foto; i video originali della community non vanno nel repository.
4. Consegna con SendUserFile e scrivi: scene con i tempi, cosa hai tolto e perché, didascalia (max 5 righe + fonti, max 3 hashtag), una riga su cosa provare e il prossimo passo.
