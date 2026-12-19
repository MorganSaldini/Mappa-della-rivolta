---
name: piano-contenuti
description: Per @mappadellarivolta cerca le notizie della settimana su lavoro, scioperi, carovita, salute e diritti con date e link, le trasforma in una tabella di idee (temi × formati) per caroselli, reel e storie, e dà un punteggio alle bozze confrontandole con i risultati dei post passati. Usala per "idee per la settimana", "cosa pubblichiamo", "ricerca notizie", "dai un voto a questa bozza".
---

# Piano dei contenuti — Mappa della Rivolta
Metodi adattati da niche-research, content-matrix e post-scorer di charlie947/social-media-skills (licenza MIT), per Instagram e per le regole della pagina. Lo schema settimanale resta quello in `claude/piano-social-settimanale.md` del progetto.

## Modalità 1: ricerca della settimana
1. Cerca con la ricerca web (estesa se serve) le notizie degli ultimi 7 giorni su: scioperi proclamati e revocati, cortei e presidi, carovita e salari, sanità, casa, scuola, trasporti, diritti dei lavoratori, leggi che cambiano qualcosa per chi lavora.
2. Tieni le **20 più utili**, ognuna con: data verificata sulla pagina, titolo, fonte con link, perché interessa a chi ci segue, un angolo per un contenuto. Scarta pagine senza data o con data diversa da quella che sembra.
3. Incrocia con la mappa (`public/dati/eventi.json` o `/api/mobilitazioni`): segnala le notizie che hanno un evento sulla mappa e quelle che dovrebbero averlo (da proporre con `segnalazioni-mobilitazioni`).

## Modalità 2: tabella delle idee
1. Temi fissi: **Mappa** (come si usa, numeri, novità), **Piazze** (agenda, focus su una data, com'è andata), **Diritti e storia** (lo sapevi, conquiste, leggi), **Community** (foto, segnalazioni, ringraziamenti).
2. Formati: lista utile, prima/dopo, numero che sorprende, lo sapevi, guida passo passo, mito da smontare, domanda alla community, cronaca ora per ora.
3. Produci 24–32 idee in una tabella `tema × formato`: titolo breve, formato (carosello, reel, storia), fonte o evento della mappa, giorno consigliato secondo lo schema settimanale.
4. Proponi la settimana: 7 caroselli e 7 reel, temi diversi tra carosello e reel dello stesso giorno.

## Modalità 3: punteggio di una bozza
1. Chiedi i risultati dei post passati (screenshot delle statistiche o numeri: copertura, visualizzazioni, salvataggi, condivisioni). Non inventarli e non usare servizi esterni per raccoglierli.
2. Ricava cosa ha funzionato (tema, gancio, formato, orario) e dillo con i numeri.
3. Dai il voto alla bozza su 100: gancio 25, utilità per chi guarda 25, fonti e precisione 20, coerenza con ciò che ha funzionato 20, chiusura (salva/condividi) 10. Per ogni voce: la prova e una correzione concreta.
4. Se non ci sono dati passati, dai un voto "solo editoriale" e scrivilo chiaramente.

## Regole
- Notizie e date sempre verificate con una ricerca; mai a memoria.
- Neutralità politica, niente nomi di politici in evidenza, niente inviti a blocchi o scontri; i blocchi solo come "Possibili disagi".
- Consegna in italiano semplice; alla fine una riga su cosa provare e una sul prossimo passo.
