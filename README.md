# Tombola

Web app per giocare a tombola dai telefoni, senza server né database.

- **Master**: crea la partita, sceglie quanti numeri usare (90 è il classico), quante righe e quanti numeri ha ogni cartella (classico: 3 righe, 15 numeri), decide quante cartelle dare a ogni giocatore ed estrae i numeri.
- **Giocatori**: inquadrano il QR (o scrivono il codice), mettono il nome e vedono le loro cartelle; i numeri si segnano da soli e la app annuncia ambo, terno, quaterna, cinquina e tombola.

- **Tombola tematica** (es. 💻 Informatica): al posto dei numeri ci sono immagini di componenti del PC. Quando esce un'immagine della sua cartella il giocatore la tocca e risponde a una domanda a scelta multipla; se sbaglia ha un secondo tentativo con un'altra domanda, se sbaglia ancora la cartella esplode ed è fuori dal gioco. Le risposte le controlla il telefono del master.

Il telefono del master fa da server: i giocatori si collegano direttamente a lui (WebRTC con [PeerJS](https://peerjs.com)). Se il master chiude la pagina la partita si ferma; riaprendola con "Riprendi partita" i giocatori si ricollegano da soli.

## Sviluppo

```sh
npm test                      # test della logica (Node 20+)
python3 -m http.server 8000   # prova in locale su http://localhost:8000
```

La logica di gioco è in `src/tombola.js`. I temi sono in `src/themes/`: per aggiungerne uno basta creare un file come `informatica.js` (immagini SVG e domande) e registrarlo in `src/themes/index.js`; i test controllano che ogni tema sia ben formato. Le librerie in `vendor/` sono PeerJS 1.5.5 (MIT) e qrcode-generator 2.0.4 (MIT).
