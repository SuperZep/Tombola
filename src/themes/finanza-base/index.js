// Tema "Educazione finanziaria – principianti": soldi, risparmio, pagamenti e sicurezza.
// Disegni originali in SVG, senza loghi di banche o circuiti di pagamento.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, star } from '../draw.js?v=19';

const { K, D, M, G, L, W, Y, P, R, B, B2, SKY, LEAF, DLEAF, BROWN, ORANGE, PINK, PAPER } = C;
const GOLD = '#e0b040';
const NOTE = '#8fc79a';
const Q = (q, ...options) => ({ q, options, answer: 0 });
const coin = (cx, cy, r, s = '€', c = GOLD) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.78}" fill="none" stroke="#c89a2c" stroke-width="${Math.max(1, r * 0.1)}"/>${text(cx, cy + r * 0.38, r * 1.05, '#8a6a1a', s)}`;
const bill = (x, y, w = 40, h = 22, v = '10') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${NOTE}"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="1.5" fill="none" stroke="${DLEAF}" stroke-width="1.2"/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * 0.26}" fill="${W}" opacity=".7"/>${text(x + 8, y + h - 5, 7, DLEAF, v)}`;
const phone = (x, y, w = 24, h = 42) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${K}"/><rect x="${x + 2.5}" y="${y + 5}" width="${w - 5}" height="${h - 11}" rx="1" fill="${SKY}"/><rect x="${x + w / 2 - 3}" y="${y + h - 4.5}" width="6" height="2" rx="1" fill="${M}"/>`;
const card = (x, y, c = B) => `<rect x="${x}" y="${y}" width="40" height="26" rx="3" fill="${c}"/><rect x="${x}" y="${y + 6}" width="40" height="5" fill="${K}" opacity=".5"/><rect x="${x + 4}" y="${y + 14}" width="8" height="6" rx="1" fill="${GOLD}"/><rect x="${x + 16}" y="${y + 19}" width="20" height="2" rx="1" fill="${W}" opacity=".8"/>`;

const items = [
  {
    name: 'Salvadanaio', label: 'Salvadanaio',
    art: `<ellipse cx="32" cy="38" rx="22" ry="16" fill="${PINK}"/><circle cx="52" cy="36" r="7" fill="#f6b6cb"/><circle cx="54" cy="35" r="1.2" fill="${K}"/><circle cx="50.5" cy="35" r="1.2" fill="${K}"/>
      <path d="M18 24 L16 16 L24 22 Z" fill="${PINK}"/><circle cx="40" cy="31" r="1.8" fill="${K}"/><rect x="24" y="21" width="12" height="3" rx="1.5" fill="${K}"/><rect x="16" y="50" width="6" height="8" rx="2" fill="${PINK}"/><rect x="38" y="50" width="6" height="8" rx="2" fill="${PINK}"/>
      <path d="M10 36 Q4 34 6 28" stroke="${PINK}" stroke-width="2.4" fill="none"/>${coin(30, 10, 7)}`,
    questions: [
      Q('Che cosa vuol dire risparmiare?', 'Mettere da parte una parte dei soldi invece di spenderli subito', 'Spendere tutto appena si riceve', 'Chiedere soldi in prestito'),
      Q('Se metti da parte 5 € a settimana, quanto avrai dopo 10 settimane?', '50 €', '15 €', '500 €'),
    ],
  },
  {
    name: 'Monete', label: 'Monete',
    art: `${coin(22, 40, 15, '2', '#c0c6d0')}${coin(42, 26, 15, '1')}${coin(44, 50, 9, 'c', BROWN)}`,
    questions: [
      Q('Quanti tipi di monete in euro esistono?', '8', '5', '12'),
      Q('Qual è la moneta in euro di valore più alto?', '2 €', '1 €', '5 €'),
    ],
  },
  {
    name: 'Banconote', label: 'Banconote',
    art: `<g transform="rotate(-10 32 32)">${bill(8, 12, 46, 26, '20')}</g><g transform="rotate(6 32 32)">${bill(10, 28, 46, 26, '50')}</g>`,
    questions: [
      Q('Qual è la banconota in euro di taglio più piccolo?', '5 €', '1 €', '10 €'),
      Q('Come si chiama il disegno che si vede guardando una banconota controluce?', 'Filigrana', 'Ologramma', 'Codice a barre'),
    ],
  },
  {
    name: 'Portafoglio', label: 'Portafoglio',
    art: `${bill(14, 8, 36, 20, '10')}<rect x="6" y="20" width="52" height="36" rx="5" fill="${BROWN}"/><rect x="38" y="30" width="22" height="16" rx="4" fill="#6e4520"/><circle cx="46" cy="38" r="3" fill="${GOLD}"/>
      <path d="M10 26 H54" stroke="#6e4520" stroke-width="1.4" stroke-dasharray="3 2"/>`,
    questions: [
      Q('Perché è utile sapere quanti soldi hai nel portafoglio?', 'Per non spendere più di quello che hai', 'Per farlo vedere agli amici', 'Non serve a niente'),
      Q('Che cosa devi fare se perdi il portafoglio con la carta di pagamento?', 'Bloccare subito la carta', 'Aspettare qualche settimana', 'Comprarne uno nuovo e basta'),
    ],
  },
  {
    name: 'Carta di debito', label: 'Carta di debito',
    art: `<g transform="rotate(-12 32 32)">${card(12, 19)}</g>`,
    questions: [
      Q('Con la carta di debito, quando escono i soldi dal conto?', 'Subito, al momento del pagamento', 'Il mese dopo', 'Mai'),
      Q('Che cosa NON devi mai fare con il PIN della carta?', 'Scriverlo sulla carta o dirlo ad altri', 'Ricordarlo a memoria', 'Coprire la tastiera quando lo digiti'),
    ],
  },
  {
    name: 'Sportello automatico', label: 'Sportello automatico',
    art: `<rect x="8" y="4" width="48" height="56" rx="3" fill="${M}"/><rect x="14" y="10" width="36" height="20" rx="2" fill="${SKY}"/>${text(32, 23, 7, D, '€ 50')}
      ${times(9, (i) => `<rect x="${16 + (i % 3) * 8}" y="${34 + Math.floor(i / 3) * 6}" width="6" height="4" rx="1" fill="${L}"/>`)}<rect x="42" y="36" width="10" height="3" fill="${K}"/><rect x="20" y="54" width="24" height="3" fill="${K}"/>`,
    questions: [
      Q('A cosa serve lo sportello automatico (ATM)?', 'A prelevare contanti con la carta', 'A pagare le tasse a scuola', 'A cambiare le figurine'),
      Q('Quando prelevi allo sportello, che cosa è prudente fare?', 'Coprire la tastiera mentre digiti il PIN', 'Farti aiutare da uno sconosciuto', 'Lasciare la ricevuta nello sportello'),
    ],
  },
  {
    name: 'Banca', label: 'Banca',
    art: `<path d="M4 22 L32 6 L60 22 Z" fill="${G}"/><rect x="6" y="22" width="52" height="5" fill="${M}"/>${times(5, (i) => `<rect x="${10 + i * 10}" y="28" width="5" height="22" fill="${L}"/>`)}<rect x="4" y="50" width="56" height="8" fill="${M}"/>${text(32, 20, 9, W, '€')}`,
    questions: [
      Q('Che cosa fa una banca?', 'Custodisce i risparmi e presta denaro', 'Stampa le banconote a piacere', 'Vende generi alimentari'),
      Q('Che cosa riceve chi presta i soldi a qualcun altro?', 'Un interesse', 'Una multa', 'Uno scontrino'),
    ],
  },
  {
    name: 'Conto corrente', label: 'Conto corrente',
    art: `<rect x="10" y="4" width="44" height="56" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.6"/>${text(32, 15, 6, D, 'CONTO')}
      ${times(5, (i) => `<rect x="15" y="${22 + i * 7}" width="22" height="2" fill="${G}"/>${text(45, 25 + i * 7, 5.5, i % 2 ? R : P, i % 2 ? '-20' : '+50')}`)}<rect x="15" y="54" width="34" height="1.6" fill="${D}"/>`,
    questions: [
      Q('Che cos\'è l\'estratto conto?', 'L\'elenco dei movimenti di entrata e di uscita del conto', 'Il contratto del telefono', 'La lista della spesa'),
      Q('Che cosa vuol dire "saldo" di un conto?', 'I soldi presenti sul conto in quel momento', 'Uno sconto di fine stagione', 'Il nome della banca'),
    ],
  },
  {
    name: 'Paghetta', label: 'Paghetta',
    art: `<rect x="8" y="16" width="48" height="36" rx="3" fill="${W}" stroke="${G}" stroke-width="1.4"/><path d="M8 19 L32 36 L56 19" stroke="${G}" stroke-width="1.6" fill="none"/>${bill(14, 6, 36, 18, '10')}${coin(48, 48, 8)}`,
    questions: [
      Q('Qual è un buon modo di usare la paghetta?', 'Dividerla tra spese e risparmio', 'Spenderla tutta il primo giorno', 'Prestarla sempre agli amici'),
      Q('Se ricevi 20 € e ne risparmi il 25%, quanto metti da parte?', '5 €', '2,50 €', '15 €'),
    ],
  },
  {
    name: 'Lista della spesa', label: 'Lista della spesa',
    art: `<rect x="14" y="4" width="36" height="56" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.4"/>${times(6, (i) => `<rect x="19" y="${12 + i * 8}" width="4" height="4" rx="1" fill="none" stroke="${M}" stroke-width="1.2"/><rect x="26" y="${13 + i * 8}" width="${16 - (i % 3) * 3}" height="2" fill="${G}"/>`)}
      <path d="M19 14 L21 16 L25 10 M19 22 L21 24 L25 18" stroke="${P}" stroke-width="1.8" fill="none"/>`,
    questions: [
      Q('Perché è utile fare la lista della spesa?', 'Per evitare acquisti d\'impulso e sprechi', 'Per spendere di più', 'Per non dover pagare'),
      Q('Che cos\'è un acquisto d\'impulso?', 'Un acquisto fatto di getto, senza averlo programmato', 'Un acquisto fatto con la calcolatrice', 'Un acquisto rimborsato'),
    ],
  },
  {
    name: 'Scontrino', label: 'Scontrino',
    art: `<path d="M16 4 H48 V58 L44 55 L40 58 L36 55 L32 58 L28 55 L24 58 L20 55 L16 58 Z" fill="${W}" stroke="${G}" stroke-width="1.2"/>${text(32, 13, 5.5, D, 'SCONTRINO')}
      ${times(4, (i) => `<rect x="20" y="${18 + i * 6}" width="14" height="1.8" fill="${G}"/><rect x="38" y="${18 + i * 6}" width="7" height="1.8" fill="${M}"/>`)}<rect x="20" y="44" width="25" height="1.4" fill="${D}"/>${text(32, 52, 6, K, 'TOT 12,50')}`,
    questions: [
      Q('Perché conviene conservare lo scontrino?', 'Serve per la garanzia, il reso o il cambio', 'Per collezionarlo', 'Non serve mai'),
      Q('Quanto dura la garanzia legale su un prodotto nuovo comprato nell\'Unione europea?', '2 anni', '1 mese', '10 anni'),
    ],
  },
  {
    name: 'Prezzo', label: 'Prezzo al chilo',
    art: `<path d="M8 10 H36 L58 32 L36 54 L14 32 Z" fill="${Y}" transform="rotate(-10 32 32)"/><circle cx="18" cy="16" r="3.4" fill="${W}"/>${text(34, 30, 9, K, '2,40 €')}${text(34, 40, 6, D, '€/kg 4,80')}`,
    questions: [
      Q('A cosa serve il prezzo al chilo scritto sull\'etichetta?', 'A confrontare prodotti con confezioni diverse', 'A sapere quanto pesa la busta', 'A calcolare lo sconto'),
      Q('Una confezione da mezzo chilo costa 2 €. Quanto costa al chilo?', '4 €', '1 €', '2,50 €'),
    ],
  },
  {
    name: 'Sconto', label: 'Sconto',
    art: `<polygon points="${star(32, 32, 28, 22, 14)}" fill="${R}"/>${text(32, 38, 17, W, '-20%')}`,
    questions: [
      Q('Un paio di scarpe costa 50 € con uno sconto del 20%. Quanto paghi?', '40 €', '30 €', '45 €'),
      Q('Un "prezzo civetta" molto basso serve di solito a…', 'Attirare clienti nel negozio', 'Pagare meno tasse', 'Chiudere il negozio'),
    ],
  },
  {
    name: 'Bilancio personale', label: 'Bilancio personale',
    art: `<path d="M32 8 V54" stroke="${M}" stroke-width="3"/><rect x="20" y="54" width="24" height="5" rx="2" fill="${M}"/><path d="M8 18 H56" stroke="${M}" stroke-width="3"/>
      <path d="M8 18 L2 36 H14 Z M56 18 L50 36 H62 Z" fill="none" stroke="${G}" stroke-width="1.2"/><path d="M2 36 Q8 42 14 36 Z" fill="${P}"/><path d="M50 36 Q56 42 62 36 Z" fill="${R}"/>${text(8, 32, 8, P, '+')}${text(56, 32, 8, R, '−')}`,
    questions: [
      Q('Che cosa confronta un bilancio personale (budget)?', 'Le entrate e le uscite', 'I voti e le assenze', 'Le ore di sonno'),
      Q('Se le uscite sono più alte delle entrate, che cosa succede?', 'Si va in rosso e si fanno debiti', 'Si risparmia di più', 'Non succede nulla'),
    ],
  },
  {
    name: 'Bisogni e desideri', label: 'Bisogni e desideri',
    art: `<rect x="4" y="18" width="26" height="34" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.2"/><path d="M10 30 Q17 22 24 30 Q24 40 17 46 Q10 40 10 30 Z" fill="${LEAF}"/><rect x="16" y="22" width="2" height="6" fill="${BROWN}"/>
      <rect x="34" y="18" width="26" height="34" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.2"/><rect x="38" y="26" width="18" height="14" rx="2" fill="${D}"/><circle cx="43" cy="33" r="2" fill="${R}"/><circle cx="51" cy="33" r="2" fill="${B}"/>`,
    questions: [
      Q('Quale di questi è un bisogno e non un desiderio?', 'Il cibo', 'Un videogioco nuovo', 'Le scarpe firmate'),
      Q('Quando i soldi sono pochi, che cosa conviene pagare prima?', 'I bisogni essenziali', 'I desideri più costosi', 'Gli abbonamenti ai giochi'),
    ],
  },
  {
    name: 'Obiettivo di risparmio', label: 'Obiettivo di risparmio',
    art: `<circle cx="28" cy="36" r="24" fill="${W}" stroke="${G}" stroke-width="1"/><circle cx="28" cy="36" r="18" fill="${R}"/><circle cx="28" cy="36" r="12" fill="${W}"/><circle cx="28" cy="36" r="6" fill="${R}"/>
      <path d="M28 36 L58 8" stroke="${D}" stroke-width="2.6"/><path d="M58 8 L52 8 L58 2 Z M58 8 L58 14 L62 8 Z" fill="${B}"/>`,
    questions: [
      Q('Vuoi una bici da 120 € e risparmi 10 € a settimana. Quante settimane servono?', '12', '10', '20'),
      Q('Perché aiuta darsi un obiettivo di risparmio preciso?', 'Rende più facile mettere da parte i soldi con costanza', 'Fa guadagnare interessi più alti', 'Obbliga la banca a regalarti soldi'),
    ],
  },
  {
    name: 'Interesse', label: 'Interesse',
    art: `${coin(16, 50, 9)}${coin(32, 44, 9)}${coin(48, 38, 9)}<path d="M48 26 Q48 12 58 8 Q58 22 48 26 Z M48 26 Q46 14 36 12 Q38 24 48 26 Z" fill="${LEAF}"/><rect x="47" y="24" width="2" height="6" fill="${DLEAF}"/>`,
    questions: [
      Q('Metti 100 € in un conto che rende il 2% all\'anno. Quanto guadagni in un anno?', '2 €', '20 €', '0,20 €'),
      Q('Che cos\'è l\'interesse?', 'Il prezzo pagato per usare denaro di altri', 'Una tassa sulla spesa', 'Il resto dato dal negoziante'),
    ],
  },
  {
    name: 'Prestito', label: 'Prestito',
    art: `${bill(10, 22, 44, 22, '100')}<path d="M6 14 H40" stroke="${B}" stroke-width="3"/><path d="M34 8 L42 14 L34 20" stroke="${B}" stroke-width="3" fill="none"/><path d="M58 52 H24" stroke="${R}" stroke-width="3"/><path d="M30 46 L22 52 L30 58" stroke="${R}" stroke-width="3" fill="none"/>`,
    questions: [
      Q('Quando chiedi un prestito, che cosa devi fare poi?', 'Restituire i soldi con gli interessi', 'Niente, i soldi sono tuoi', 'Restituire solo la metà'),
      Q('Come si chiamano i pagamenti periodici con cui si restituisce un prestito?', 'Rate', 'Bollette', 'Mance'),
    ],
  },
  {
    name: 'Debito', label: 'Debito',
    art: `<path d="M32 10 C14 10 8 24 12 38 C16 52 48 52 52 38 C56 24 50 10 32 10 Z" fill="${M}"/><rect x="26" y="4" width="12" height="8" rx="2" fill="${D}"/>${text(32, 40, 13, W, '− €')}<path d="M8 58 H56" stroke="${K}" stroke-width="2.4"/><path d="M14 52 L8 58 L14 58" fill="${K}"/>`,
    questions: [
      Q('Che cos\'è un debito?', 'Una somma di denaro che si deve restituire', 'Un regalo in denaro', 'Un tipo di risparmio'),
      Q('Che cosa rischia chi accumula troppi debiti?', 'Di non riuscire più a pagarli', 'Di diventare più ricco', 'Di ricevere un premio'),
    ],
  },
  {
    name: 'Carta prepagata', label: 'Carta prepagata',
    art: `<g transform="rotate(8 32 32)">${card(12, 22, ORANGE)}</g><circle cx="48" cy="14" r="10" fill="${P}"/><path d="M48 9 V19 M43 14 H53" stroke="${W}" stroke-width="2.6"/>`,
    questions: [
      Q('Che cosa si può spendere con una carta prepagata?', 'Solo i soldi caricati prima', 'Tutto quello che si vuole', 'Solo monete'),
      Q('Perché la prepagata è adatta ai ragazzi?', 'Perché non si può spendere più di quanto caricato', 'Perché fa guadagnare interessi alti', 'Perché non ha mai un PIN'),
    ],
  },
  {
    name: 'Pagamento con il telefono', label: 'Pagamento con il telefono',
    art: `${phone(8, 12)}${text(20, 36, 8, D, '€')}<path d="M38 22 Q44 32 38 42 M44 18 Q52 32 44 46 M50 14 Q60 32 50 50" stroke="${B}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Come si chiama il pagamento fatto avvicinando la carta o il telefono al lettore?', 'Contactless', 'Bonifico', 'Assegno'),
      Q('Che cosa conviene attivare sul telefono usato per pagare?', 'Un blocco schermo con codice o impronta', 'Nessuna protezione', 'La condivisione del PIN con gli amici'),
    ],
  },
  {
    name: 'Bonifico', label: 'Bonifico',
    art: `<rect x="2" y="22" width="20" height="24" rx="2" fill="${G}"/><rect x="42" y="22" width="20" height="24" rx="2" fill="${G}"/><path d="M4 22 L12 14 L20 22 M44 22 L52 14 L60 22" fill="${M}"/>
      <path d="M22 34 H40" stroke="${P}" stroke-width="3" stroke-dasharray="4 2"/><path d="M36 28 L42 34 L36 40" stroke="${P}" stroke-width="3" fill="none"/>${coin(31, 50, 7)}`,
    questions: [
      Q('Che codice serve per fare un bonifico a qualcuno?', 'L\'IBAN di chi riceve', 'Il PIN della carta', 'Il codice fiscale del negozio'),
      Q('Che cos\'è un bonifico?', 'Un trasferimento di denaro da un conto a un altro', 'Un prelievo di contanti', 'Una carta di credito'),
    ],
  },
  {
    name: 'Password', label: 'Password',
    art: `<rect x="12" y="28" width="40" height="30" rx="4" fill="${GOLD}"/><path d="M20 28 V20 Q20 8 32 8 Q44 8 44 20 V28" stroke="${M}" stroke-width="5" fill="none"/><circle cx="32" cy="40" r="4" fill="${K}"/><rect x="30.5" y="42" width="3" height="8" fill="${K}"/>`,
    questions: [
      Q('Quale password è più sicura?', 'Lunga, con lettere, numeri e simboli', 'La tua data di nascita', '123456'),
      Q('A chi puoi dire la password della tua app di pagamento?', 'A nessuno', 'Al migliore amico', 'A chi te la chiede per email'),
    ],
  },
  {
    name: 'Truffa online', label: 'Truffa online',
    art: `<rect x="4" y="10" width="40" height="28" rx="2" fill="${W}" stroke="${G}" stroke-width="1.6"/><path d="M4 12 L24 26 L44 12" stroke="${G}" stroke-width="1.6" fill="none"/>
      <path d="M52 4 V36 Q52 46 44 46 Q38 46 38 40" stroke="${M}" stroke-width="2.6" fill="none"/><path d="M38 40 L34 36" stroke="${M}" stroke-width="2.6"/>${text(20, 56, 10, R, '!')}<circle cx="20" cy="52" r="8" fill="none" stroke="${R}" stroke-width="2.4"/>`,
    questions: [
      Q('Come si chiama la truffa con email o SMS falsi che chiedono i tuoi dati?', 'Phishing', 'Shopping', 'Banking'),
      Q('Ricevi un SMS "dalla banca" che chiede il PIN. Che cosa fai?', 'Non rispondo: la banca non chiede mai il PIN', 'Rispondo subito', 'Lo inoltro agli amici'),
    ],
  },
  {
    name: 'Assicurazione', label: 'Assicurazione',
    art: `<path d="M4 30 Q32 0 60 30 Q54 26 46 30 Q39 25 32 30 Q25 25 18 30 Q10 26 4 30 Z" fill="${B}"/><path d="M32 30 V52 Q32 58 26 58 Q22 58 22 54" stroke="${D}" stroke-width="3" fill="none"/>
      ${times(5, (i) => `<path d="M${8 + i * 12} ${40 + (i % 2) * 4} l-2 6" stroke="${SKY}" stroke-width="2" stroke-linecap="round"/>`)}`,
    questions: [
      Q('A che cosa serve un\'assicurazione?', 'A proteggersi dai danni di eventi imprevisti', 'A guadagnare con la Borsa', 'A pagare meno la spesa'),
      Q('Quale assicurazione è obbligatoria per chi ha un\'auto o un motorino?', 'La RC auto (responsabilità civile)', 'L\'assicurazione sulla casa', 'L\'assicurazione viaggio'),
    ],
  },
  {
    name: 'Stipendio', label: 'Stipendio',
    art: `<rect x="10" y="4" width="44" height="56" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.4"/>${text(32, 14, 6, D, 'BUSTA PAGA')}${text(22, 26, 5.5, M, 'LORDO')}${text(44, 26, 5.5, M, '1.800')}
      ${times(3, (i) => `<rect x="15" y="${31 + i * 5}" width="20" height="1.6" fill="${G}"/>${text(44, 33 + i * 5, 4.5, R, '-')}`)}<rect x="14" y="46" width="36" height="10" rx="1" fill="${NOTE}"/>${text(24, 53, 5.5, D, 'NETTO')}${text(42, 53, 5.5, D, '1.350')}`,
    questions: [
      Q('Che differenza c\'è tra stipendio lordo e netto?', 'Il netto è quello che resta dopo tasse e contributi', 'Il lordo è sempre più basso', 'Sono la stessa cosa'),
      Q('Come si chiama il documento che spiega come è calcolato lo stipendio?', 'Busta paga', 'Scontrino', 'Estratto conto'),
    ],
  },
  {
    name: 'Tasse', label: 'Tasse',
    art: `<rect x="4" y="34" width="22" height="24" fill="${SKY}"/><path d="M2 34 L15 24 L28 34 Z" fill="${R}"/>${text(15, 50, 9, D, '+')}<rect x="34" y="30" width="26" height="28" fill="${PAPER}" stroke="${G}" stroke-width="1"/><path d="M34 30 L47 20 L60 30 Z" fill="${B}"/>${times(4, (i) => `<rect x="${38 + (i % 2) * 10}" y="${36 + Math.floor(i / 2) * 9}" width="6" height="6" fill="${SKY}"/>`)}
      ${coin(30, 12, 9)}`,
    questions: [
      Q('A che cosa servono le tasse?', 'A pagare servizi pubblici come scuole, ospedali e strade', 'A far guadagnare le banche', 'A pagare le vacanze dei cittadini'),
      Q('Come si chiama chi non paga le tasse che dovrebbe?', 'Evasore fiscale', 'Risparmiatore', 'Investitore'),
    ],
  },
  {
    name: 'Inflazione', label: 'Inflazione',
    art: `<path d="M6 12 H14 L22 40 H50 L56 20 H18" stroke="${D}" stroke-width="3" fill="none" stroke-linejoin="round"/><circle cx="26" cy="48" r="4" fill="${D}"/><circle cx="46" cy="48" r="4" fill="${D}"/>
      <path d="M44 4 V16 M38 10 L44 4 L50 10" stroke="${R}" stroke-width="3" fill="none"/>${text(32, 34, 9, R, '€€€')}`,
    questions: [
      Q('Che cos\'è l\'inflazione?', 'L\'aumento generale dei prezzi nel tempo', 'La diminuzione dei prezzi', 'Un tipo di conto in banca'),
      Q('Con l\'inflazione, con gli stessi soldi si compra…', 'Meno di prima', 'Di più di prima', 'Esattamente lo stesso'),
    ],
  },
  {
    name: 'Euro', label: 'Euro',
    art: `<circle cx="32" cy="32" r="27" fill="${B}"/>${times(12, (i) => `<polygon points="${star(32 + 20 * Math.cos(i * Math.PI / 6), 32 + 20 * Math.sin(i * Math.PI / 6), 3.2, 1.3)}" fill="${Y}"/>`)}${text(32, 41, 24, W, '€')}`,
    questions: [
      Q('Da quando si usano monete e banconote in euro in Italia?', 'Dal 1° gennaio 2002', 'Dal 1990', 'Dal 2015'),
      Q('Quale istituzione emette le banconote in euro?', 'La Banca centrale europea', 'Il Comune', 'Le banche private'),
    ],
  },
  {
    name: 'Cassaforte', label: 'Cassaforte',
    art: `<rect x="6" y="6" width="52" height="50" rx="4" fill="${M}"/><rect x="11" y="11" width="42" height="40" rx="2" fill="${G}"/><circle cx="30" cy="31" r="10" fill="${D}"/><circle cx="30" cy="31" r="3" fill="${L}"/>
      ${times(8, (i) => `<rect x="29.4" y="21.5" width="1.2" height="3" fill="${L}" transform="rotate(${i * 45} 30 31)"/>`)}<rect x="46" y="24" width="4" height="14" rx="2" fill="${D}"/><rect x="10" y="56" width="8" height="4" fill="${K}"/><rect x="46" y="56" width="8" height="4" fill="${K}"/>`,
    questions: [
      Q('Perché è più sicuro tenere grandi somme in banca che sotto il materasso?', 'Sono protette da furti e perdite', 'Perché in casa i soldi si rovinano subito', 'Perché in banca raddoppiano'),
      Q('Che cos\'è il "fondo per le emergenze"?', 'Soldi messi da parte per spese impreviste', 'Un conto per le vacanze', 'Un prestito urgente'),
    ],
  },
  {
    name: 'Bolletta', label: 'Bolletta',
    art: `<rect x="10" y="4" width="44" height="56" rx="2" fill="${W}" stroke="${G}" stroke-width="1.4"/><path d="M32 12 L24 28 H31 L28 40 L40 22 H33 L36 12 Z" fill="${Y}"/>${text(32, 50, 6, D, 'DA PAGARE')}<rect x="16" y="53" width="32" height="1.4" fill="${G}"/>`,
    questions: [
      Q('Quali di queste spese arrivano con una bolletta?', 'Luce, gas e acqua', 'Il gelato al bar', 'Il biglietto del cinema'),
      Q('Che cos\'è la domiciliazione di una bolletta?', 'Il pagamento automatico dal conto corrente', 'Lo sconto per chi paga in contanti', 'La consegna a casa del gas'),
    ],
  },
  {
    name: 'Acquisti online', label: 'Acquisti online',
    art: `<rect x="4" y="8" width="56" height="38" rx="3" fill="${K}"/><rect x="7" y="11" width="50" height="32" fill="${W}"/><rect x="7" y="11" width="50" height="7" fill="${L}"/><rect x="10" y="13" width="5" height="3" rx="1" fill="${P}"/>
      <path d="M22 24 H26 L29 36 H42 L45 27 H27" stroke="${B}" stroke-width="2.2" fill="none"/><circle cx="31" cy="39" r="1.8" fill="${B}"/><circle cx="40" cy="39" r="1.8" fill="${B}"/><rect x="2" y="46" width="60" height="6" rx="2" fill="${M}"/>`,
    questions: [
      Q('Che cosa controlli prima di pagare su un sito?', 'Che l\'indirizzo inizi con https e sia il sito giusto', 'Che i colori siano belli', 'Che ci siano molte pubblicità'),
      Q('Entro quanti giorni puoi di solito restituire un acquisto online (diritto di recesso)?', '14 giorni', '2 giorni', '1 anno'),
    ],
  },
  {
    name: 'Baratto', label: 'Baratto',
    art: `<circle cx="16" cy="22" r="10" fill="${R}"/><rect x="15" y="9" width="2" height="5" fill="${BROWN}"/><path d="M17 12 Q22 8 24 12 Q20 14 17 12 Z" fill="${LEAF}"/>
      <path d="M38 14 H58 L54 32 H42 Z" fill="#e8c27a"/><ellipse cx="48" cy="14" rx="10" ry="3" fill="#d8b070"/>
      <path d="M14 42 Q32 34 50 42" stroke="${D}" stroke-width="2.6" fill="none"/><path d="M44 36 L50 42 L43 46" stroke="${D}" stroke-width="2.6" fill="none"/><path d="M50 52 Q32 60 14 52" stroke="${D}" stroke-width="2.6" fill="none"/><path d="M20 58 L14 52 L21 48" stroke="${D}" stroke-width="2.6" fill="none"/>`,
    questions: [
      Q('Che cos\'è il baratto?', 'Lo scambio di beni senza usare denaro', 'Un pagamento con la carta', 'Un prestito tra amici'),
      Q('Perché la moneta ha reso più facili gli scambi rispetto al baratto?', 'È accettata da tutti come mezzo di pagamento', 'È più pesante', 'Non si può perdere'),
    ],
  },
  {
    name: 'Fondo per imprevisti', label: 'Fondo per imprevisti',
    art: `<circle cx="32" cy="32" r="24" fill="${R}"/><circle cx="32" cy="32" r="13" fill="${W}"/>${times(4, (i) => `<rect x="27" y="7" width="10" height="11" fill="${W}" transform="rotate(${i * 90 + 45} 32 32)"/>`)}${coin(32, 32, 9)}`,
    questions: [
      Q('Che cosa sono gli imprevisti?', 'Spese che arrivano senza preavviso, come un guasto', 'Spese programmate da mesi', 'I regali di compleanno'),
      Q('Perché è utile avere un fondo per gli imprevisti?', 'Per affrontarli senza chiedere prestiti', 'Per spenderlo subito in saldi', 'Per pagare meno tasse'),
    ],
  },
  {
    name: 'Abbonamento', label: 'Abbonamenti',
    art: `<rect x="6" y="10" width="44" height="44" rx="4" fill="${W}" stroke="${G}" stroke-width="1.6"/><rect x="6" y="10" width="44" height="10" rx="4" fill="${R}"/><rect x="14" y="5" width="4" height="10" rx="2" fill="${D}"/><rect x="38" y="5" width="4" height="10" rx="2" fill="${D}"/>
      ${times(12, (i) => `<rect x="${11 + (i % 4) * 9}" y="${25 + Math.floor(i / 4) * 9}" width="6" height="6" rx="1" fill="${i === 5 ? R : L}"/>`)}<circle cx="50" cy="48" r="11" fill="${B}"/><path d="M44 48 A6 6 0 1 1 50 54" stroke="${W}" stroke-width="2.4" fill="none"/><path d="M41 46 L44 50 L47 46" fill="${W}"/>`,
    questions: [
      Q('Che cosa succede a un abbonamento mensile se non lo disdici?', 'Si rinnova e si paga ogni mese', 'Si ferma da solo', 'Diventa gratuito'),
      Q('Un abbonamento costa 8 € al mese. Quanto spendi in un anno?', '96 €', '80 €', '48 €'),
    ],
  },
  {
    name: 'Salvadanaio digitale', label: 'App della banca',
    art: `${phone(18, 6, 28, 52)}<rect x="23" y="14" width="18" height="6" rx="1" fill="${W}"/>${text(32, 19, 4.5, D, 'SALDO')}${text(32, 30, 7, P, '84 €')}<rect x="23" y="34" width="18" height="2" fill="${W}"/><rect x="23" y="38" width="12" height="2" fill="${W}"/><rect x="23" y="42" width="15" height="2" fill="${W}"/>`,
    questions: [
      Q('Che cosa permette di fare l\'app della banca?', 'Controllare il saldo e i movimenti del conto', 'Stampare banconote', 'Aumentare lo stipendio'),
      Q('Che cosa fai se nell\'app vedi un pagamento che non hai fatto?', 'Avviso subito la banca e blocco la carta', 'Aspetto il mese prossimo', 'Lo ignoro'),
    ],
  },
];


export default {
  id: 'finanza-base',
  name: 'Finanza: principianti',
  emoji: '🐷',
  description: 'Soldi, risparmio, pagamenti e sicurezza',
  images: 'src/themes/finanza-base/img',
  items,
};
