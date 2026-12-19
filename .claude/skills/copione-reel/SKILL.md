---
name: copione-reel
description: Analizza un reel di riferimento (video caricato dall'utente) e ne ricava gancio, struttura, tempi e chiamata finale, poi scrive il copione di un nuovo reel per @mappadellarivolta con didascalia e controllo qualità a punteggio. Usala per "fammi un copione", "analizza questo reel", "voglio un reel come questo".
---

# Copione da un reel di riferimento — Mappa della Rivolta
Metodo adattato da reels-scripting di charlie947/social-media-skills (licenza MIT). Qui non servono Apify né Gemini: il video lo carica l'utente e l'analisi si fa in locale.

## Passi
1. **Riferimento.** Chiedi il file video (mp4) del reel che piace all'utente. Non scaricare reel da Instagram e non leggere i commenti. Senza video, accetta una trascrizione incollata e dillo nel copione ("analisi da trascrizione").
2. **Argomento.** Chiedi il tema del nostro reel e raccogli i fatti con fonte (mappa, ricerca del giorno).
3. **Analisi locale del riferimento:**
   - trascrizione con tempi: `python3 .claude/skills/reel-mappa/scripts/trascrivi.py riferimento.mp4` (estrai prima l'audio se serve);
   - fotogrammi ogni 1–2 s con ffmpeg, guardati con Read;
   - scrivi `strumenti/social/riferimenti/<nome>.md` con: prime parole del gancio e quante sono; cosa ferma lo scorrimento; lunghezza media delle frasi; uso di "tu" e "io"; scene con i tempi; momento prima/dopo; chiamata finale; **una tecnica chiave** da imparare. Non inventare visualizzazioni o metriche: se non le hai, scrivi "non disponibile".
4. **Copione.** Scegli uno schema di `reel-mappa` (A risultato→come→anello aperto→chi→rivelazione; B hook→domanda→re-hook→domanda→risposta→chiusura; C cronaca) e applica la tecnica chiave. Regole:
   - **Gancio (0–3 s):** mai iniziare con "Io"; un fatto, un numero o un "tu". Stessa lunghezza del gancio di riferimento.
   - **Corpo:** frasi brevi ma non tre frammenti secchi di fila; al massimo 2 punti chiave; lascia che parlino i fatti, non dire la conclusione al posto di chi guarda.
   - **Chiusura:** "Salva e condividi" a voce, "Segui" scritto. Niente promesse ("commenta X e ti mando…") se non c'è davvero qualcosa da mandare.
   - **Durata:** 30–55 secondi letti ad alta voce.
5. **File del copione** `strumenti/social/copioni/<data>-<titolo>.md`:
```
# Reel: [titolo]
## Riferimento: [file] · tecnica chiave: [...]
## Durata prevista: [..] s (stimata | cronometrata)
## Gancio (0–3 s): [parole esatte]
## Punto 1 ([inizio]–[fine] s): [...]
## Punto 2 ([inizio]–[fine] s): [...]
## Chiusura ([inizio]–[fine] s): [...]
## Testo per ElevenLabs: [con tag e numeri in lettere, vedi reel-mappa]
## Didascalia: [rispecchia il copione, max 5 righe + fonti + riga obbligatoria]
## Note visive: [scene, foto/video, testi a schermo, suoni]
```
6. **Controllo qualità (soglia 95/100):** fonti e fatti 30, voce della pagina 25, gancio e struttura 20, durata e chiarezza a voce 15, coerenza didascalia/chiusura 10. Per ogni voce scrivi la prova. Correggi e ripunteggia fino a 3 volte; se non arrivi a 95, consegna come bozza con i problemi elencati, senza gonfiare il voto.
7. **Consegna** il copione all'utente; per montarlo usa `reel-mappa`.

## Regole
- Fatti solo con fonte; numeri di piazza sempre con chi li dà.
- Regole della pagina (vedi `storia-instagram-mappa`): neutralità politica, niente volti, niente inviti a blocchi, riga finale sulle fonti.
- Non copiare testi o immagini del reel di riferimento: se ne prende il ritmo, non il contenuto.
