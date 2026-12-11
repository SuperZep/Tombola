# Tombola

Web app per giocare a tombola dai telefoni, senza server né database.

- **Master**: crea la partita, sceglie quanti numeri usare (90 è il classico), quante righe e quanti numeri ha ogni cartella (classico: 3 righe, 15 numeri), decide quante cartelle dare a ogni giocatore ed estrae i numeri.
- **Giocatori**: inquadrano il QR (o scrivono il codice), mettono il nome e vedono le loro cartelle; i numeri si segnano da soli e la app annuncia ambo, terno, quaterna, cinquina e tombola.

Il telefono del master fa da server: i giocatori si collegano direttamente a lui (WebRTC con [PeerJS](https://peerjs.com)). Se il master chiude la pagina la partita si ferma; riaprendola con "Riprendi partita" i giocatori si ricollegano da soli.

## Sviluppo

```sh
npm test                      # test della logica (Node 20+)
python3 -m http.server 8000   # prova in locale su http://localhost:8000
```

La logica di gioco è in `src/tombola.js`. Le librerie in `vendor/` sono PeerJS 1.5.5 (MIT) e qrcode-generator 2.0.4 (MIT).
