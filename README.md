# Tombola

Web app per giocare a tombola dai telefoni, senza server né database.

- **Master**: crea la partita, sceglie quanti numeri usare (90 è il classico), quante righe e quanti numeri ha ogni cartella (classico: 3 righe, 15 numeri), decide quante cartelle dare a ogni giocatore ed estrae i numeri.
- **Giocatori**: inquadrano il QR (o scrivono il codice), mettono il nome e vedono le loro cartelle; i numeri si segnano da soli e la app annuncia ambo, terno, quaterna, cinquina e tombola.

- **Tombola tematica** (💻 Informatica, 🌍 Geografia, 💶 Economia aziendale, 🎵 Musica, 🎬 Cinema, ⚽ Sport, 🐷 Finanza: principianti, 📈 Finanza: esperti, 🪆 Russo: le basi, 🐼 Cinese: le basi, ⚖️ Diritto, 📊 Economia politica, 🏛️ Storia, 🦉 Filosofia, 🫀 Corpo umano, 🧮 Excel: formule, 💂 Inglese: pronuncia, 🧸 Pedagogia in tedesco; Geografia ed Economia pensati per il biennio dell'ITES, Diritto ed Economia politica sul programma dell'ITE): al posto dei numeri ci sono immagini a tema con il loro nome. Quando esce un'immagine della sua cartella il giocatore la tocca e risponde a una domanda a scelta multipla; ogni cartella ha un numero di cuori ❤️ scelto dal master in Nuova partita (3 di default): ogni risposta sbagliata ne toglie uno e si riprova con un'altra domanda; quando i cuori finiscono la cartella esplode ed è fuori dal gioco. A ogni estrazione il primo giocatore che risponde giusto vince uno scudo 🛡 che gli evita di perdere un cuore al prossimo errore (si può spegnere). Le risposte le controlla il telefono del master.

- **Modalità a squadre** (solo tombola tematica): da 2 a 5 squadre con i nomi delle casate di Hogwarts (Grifondoro, Serpeverde, Corvonero, Tassorosso, più la Fenice come quinta), massimo 5 giocatori ciascuna. In cima alle cartelle tutti vedono la corsa dei cavalli: dura 20 lanci, a ogni estrazione tutti rispondono a una domanda sull'immagine estratta e il cavallo di ogni squadra avanza in proporzione inversa al tempo medio dei suoi giocatori (10 s di penalità per ogni errore o domanda senza risposta; il tempo massimo è quello del timer). Alla fine c'è il podio delle squadre e la classifica dei giocatori (più risposte giuste, poi meno tempo). La logica è in `src/race.js`.

- **Pagina amministratori** (`admin.html`): si modificano le domande dei quiz e si organizzano i temi in **cartelle** (crea, rinomina, elimina, trascina i temi dentro col dito o col mouse). Con "Pubblica per tutti" le modifiche finiscono con un commit in `data/domande.json` e `data/cartelle.json`, che ogni telefono legge all'avvio; in Nuova partita i temi si vedono raggruppati nelle cartelle.

Il telefono del master fa da server: i giocatori si collegano direttamente a lui (WebRTC con [PeerJS](https://peerjs.com)). Se il master chiude la pagina la partita si ferma; riaprendola con "Riprendi partita" i giocatori si ricollegano da soli.

## Sviluppo

```sh
npm test                      # test della logica (Node 20+)
python3 -m http.server 8000   # prova in locale su http://localhost:8000
```

La logica di gioco è in `src/tombola.js`. I temi sono in `src/themes/`: per aggiungerne uno basta creare un file come `geografia.js` (disegni SVG, nomi brevi e domande), generare le immagini con `node tools/render-theme.mjs <tema>` e `python3 tools/shrink-png.py assets/themes/<tema>`, e registrarlo in `src/themes/index.js`; i test controllano che ogni tema sia ben formato. Nei temi delle lingue (`lang` nel tema) le parole cinesi nelle domande si scrivono `{caratteri|pinyin}` e diventano cliccabili: mostrano il pinyin con i toni e si sentono con la voce del telefono (`src/themes/say.js`). Nei temi di pronuncia (`speech` nel tema) la parola tra «virgolette» nella domanda si può ascoltare solo dopo aver risposto, e il master all'estrazione ne legge il significato in italiano. Le librerie in `vendor/` sono PeerJS 1.5.5 (MIT) e qrcode-generator 2.0.4 (MIT).
