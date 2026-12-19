---
name: hook-mappa
description: Scrive 6 ganci (hook) per reel, caroselli e copertine di @mappadellarivolta, ognuno con un angolo diverso, veri e verificati, in italiano. Usala quando l'utente chiede hook, ganci, aperture, titoli di copertina o "come iniziare" un contenuto.
---

# Hook — Mappa della Rivolta
Metodo adattato da hook-generator di charlie947/social-media-skills (licenza MIT), riscritto per Instagram e per le regole della pagina.

## Passi
1. **Argomento.** Se l'utente l'ha già dato, usalo; altrimenti chiedi in una riga: "Su cosa vuoi i ganci?".
2. **Fatti.** Raccogli i dati veri da usare (numeri con chi li dà, date, luoghi) dalla mappa o con una ricerca del giorno. Niente fatti inventati per rendere un gancio più forte: se un dato manca, scegli un altro angolo.
3. **Scrivi 6 varianti**, ognuna con due righe:
   - **Riga 1, apertura:** massimo 40 caratteri, niente domande, dice qualcosa di inatteso, preciso o netto.
   - **Riga 2, contrasto:** massimo 40 caratteri, ribalta, rilancia o apre una curiosità.
4. **I 6 angoli:**
   1. **Numero:** parte da un dato ("3.500 medici in piazza.").
   2. **Ribaltamento:** un'idea comune, poi il contrario.
   3. **Prima/dopo:** com'era e com'è ("Una volta il medico dipendeva dal lavoro.").
   4. **Lo sapevi:** un fatto storico o una legge poco conosciuta.
   5. **Conseguenza:** cosa cambia per chi guarda ("Da domani niente scioperi su bus e treni.").
   6. **Anello aperto:** promette una risposta che arriva dopo ("Com'era prima? Te lo diciamo alla fine.").
5. **Conta i caratteri** di ogni riga con uno strumento (es. `python3 -c "print(len('...'))"`), non a occhio.
6. **Consegna** in questo formato, senza premesse:
```
GANCI per [argomento]
1. Numero
[riga 1]
[riga 2]
...
```
Poi una riga: "Vuoi che ne sviluppi uno in carosello o reel?" (skill `storia-instagram-mappa` o `reel-mappa`).

## Regole
- Veri e verificabili: ogni numero ha una fonte che puoi citare in didascalia.
- Neutrali: niente nomi di politici, niente partiti, niente insulti; mai inviti a bloccare o scontrarsi.
- Niente "Ecco…", niente trattini lunghi, niente frasi da brochure (vedi "Voce" in `storia-instagram-mappa`).
- Cifre in numeri (3, non tre) sullo schermo; nel testo per la voce scrivile in lettere.
- Prima persona ("noi") solo per cose che la pagina ha fatto davvero.
