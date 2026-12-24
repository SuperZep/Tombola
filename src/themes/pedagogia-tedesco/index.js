// Tema "Pedagogia in tedesco": 36 pedagogisti, teorie e parole della scuola.
// Caselle, domande e risposte sono in tedesco (frasi semplici, livello A2-B1);
// il significato in italiano (it) lo vede solo il master. Con `lang` il master
// legge la parola con la voce tedesca e chi gioca la può toccare per sentirla.
// Disegni originali in SVG. Nelle etichette \u200B è un punto dove andare a capo
// senza trattino, per le parole che con il trattino non starebbero nella casella.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, star, paper, rows, sun } from '../draw.js?v=36';
import { A } from '../lingue-art.js?v=36';

const { K, D, M, G, L, W, Y, P, R, B, V, SKY, SEA, LEAF, DLEAF, SAND, BROWN, ORANGE, PINK, PAPER } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const SKIN = '#f3c9a0';
const GOLD = '#e0b040';
const VIOLET = '#8e6bc9';
const NIGHT = '#1f2a4a';

const bg = (c) => `<rect x="4" y="4" width="56" height="56" rx="6" fill="${c}"/>`;
const person = (x, y, c = B, s = 1) => `<circle cx="${x}" cy="${y}" r="${3.4 * s}" fill="${SKIN}"/><path d="M${x - 5 * s} ${y + 16 * s} Q${x - 5 * s} ${y + 4 * s} ${x} ${y + 4 * s} Q${x + 5 * s} ${y + 4 * s} ${x + 5 * s} ${y + 16 * s} Z" fill="${c}"/>`;
const heart = (x, y, s, c = R) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9 C-14 -1 -9 -10 -4 -9 Q-1 -8.5 0 -5 Q1 -8.5 4 -9 C9 -10 14 -1 0 9 Z" fill="${c}"/>`;
const block = (x, y, s, c, ch) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="2" fill="${c}" stroke="${D}" stroke-width="1"/>${text(x + s / 2, y + s * 0.74, s * 0.68, W, ch)}`;
const head = (c) => `<path d="M18 60 V48 C8 42 6 30 10 20 C15 8 30 4 41 9 C52 14 55 24 53 31 L58 40 L53 42 V49 Q52 53 42 51 V60 Z" fill="${c}"/>`;
const board = () => `<rect x="4" y="8" width="56" height="40" rx="3" fill="${BROWN}"/><rect x="8" y="12" width="48" height="32" fill="${DLEAF}"/><rect x="14" y="48" width="4" height="12" fill="${BROWN}"/><rect x="46" y="48" width="4" height="12" fill="${BROWN}"/>`;

const w = (name, label, it, art, questions) => ({ name, label, it, art, questions });

const items = [
  w('Comenius', 'Come\u00ADnius', 'Comenio, padre della didattica moderna',
    `<rect x="8" y="6" width="48" height="52" rx="3" fill="${BROWN}"/><rect x="13" y="10" width="40" height="44" fill="${PAPER}"/>${sun(24, 22, 5)}<path d="M36 30 L43 16 L50 30 Z" fill="${LEAF}"/>${rows(17, 36, 32, 4, 4.4)}`, [
      Q('Wie heißt das berühmte Bilderbuch von Comenius?', 'Orbis pictus', 'Struwwelpeter', 'Max und Moritz'),
      Q('Comenius wollte Bildung für…', 'alle Menschen', 'reiche Familien', 'junge Priester'),
    ]),
  w('Rousseau', 'Rous\u00ADseau', 'Rousseau, autore dell\'Emilio',
    `${bg(SKY)}<rect x="4" y="44" width="56" height="16" fill="${LEAF}"/><rect x="41" y="26" width="6" height="22" fill="${BROWN}"/><circle cx="44" cy="20" r="13" fill="${DLEAF}"/>${person(20, 28, R, 1.4)}${sun(14, 14, 4)}`, [
      Q('Wie heißt das Buch von Rousseau über die Erziehung?', 'Emile', 'Faust', 'Heidi'),
      Q('Nach Rousseau ist der Mensch von Natur aus…', 'gut', 'böse', 'faul'),
    ]),
  w('Pestalozzi', 'Pesta\u00ADlozzi', 'Pestalozzi: testa, cuore e mano',
    `${bg(PAPER)}<circle cx="32" cy="17" r="10" fill="${SKIN}"/><path d="M22 16 Q22 5 32 5 Q42 5 42 16 Q37 10 32 11 Q27 10 22 16 Z" fill="${BROWN}"/><circle cx="28.5" cy="18" r="1.3" fill="${K}"/><circle cx="35.5" cy="18" r="1.3" fill="${K}"/><path d="M28 22 Q32 25 36 22" stroke="${K}" stroke-width="1.3" fill="none"/>${heart(18, 45, 1.1)}<g transform="translate(35 32) scale(.4)">${A.hand()}</g>`, [
      Q('Pestalozzi wollte lernen mit Kopf, Herz und…', 'Hand', 'Buch', 'Fuß'),
      Q('Aus welchem Land kam Pestalozzi?', 'Aus der Schweiz', 'Aus Schweden', 'Aus Russland'),
    ]),
  w('Kindergarten', 'Kinder\u200Bgarten', 'scuola dell\'infanzia',
    `${bg(SKY)}<rect x="4" y="46" width="56" height="14" fill="${LEAF}"/><path d="M8 28 L24 14 L40 28 Z" fill="${R}"/><rect x="12" y="28" width="24" height="20" fill="${Y}"/><rect x="20" y="36" width="8" height="12" fill="${BROWN}"/>${person(46, 34, B)}${person(55, 36, PINK, 0.9)}${times(3, (i) => `<circle cx="${12 + i * 9}" cy="54" r="2.6" fill="${i % 2 ? W : R}"/>`)}`, [
      Q('Wer gründete 1840 den ersten Kindergarten?', 'Friedrich Fröbel', 'Albert Einstein', 'Martin Luther'),
      Q('Wer besucht in Deutschland den Kindergarten?', 'Kinder vor der Schule', 'Schüler nach dem Abitur', 'Kinder ab zehn Jahren'),
    ]),
  w('Fröbel', 'Fröbel', 'Fröbel, inventore del Kindergarten e dei "doni"',
    `${bg(SAND)}<circle cx="19" cy="21" r="10" fill="${R}"/><rect x="36" y="11" width="18" height="20" rx="2" fill="${B}"/><rect x="11" y="37" width="18" height="18" fill="${Y}"/><ellipse cx="45" cy="39" rx="9" ry="3.5" fill="${V}"/><path d="M36 39 V52 Q45 58 54 52 V39 Q45 45 36 39 Z" fill="${LEAF}"/>`, [
      Q('Kugel, Würfel und Zylinder: Wie heißt Fröbels Spielmaterial?', 'Spielgaben', 'Spielkarten', 'Hausaufgaben'),
      Q('Was war für Fröbel bei kleinen Kindern besonders wichtig?', 'Das Spiel', 'Die Prüfung', 'Die Strafe'),
    ]),
  w('Herbart', 'Her\u00ADbart', 'Herbart, fondatore della pedagogia scientifica',
    `${bg(SKY)}${times(4, (i) => `<rect x="${8 + i * 12}" y="${46 - i * 10}" width="12" height="${12 + i * 10}" fill="${[B, P, Y, R][i]}"/>${text(14 + i * 12, 55, 8, W, i + 1)}`)}`, [
      Q('Herbart machte die Pädagogik zu einer…', 'Wissenschaft', 'Sportart', 'Religion'),
      Q('Wie viele Formalstufen des Unterrichts gibt es bei Herbart?', 'Vier', 'Zehn', 'Zwanzig'),
    ]),
  w('Humboldt', 'Hum\u00ADboldt', 'Wilhelm von Humboldt, riformatore dell\'università',
    `${bg(SKY)}<path d="M8 26 L32 10 L56 26 Z" fill="${SAND}"/><rect x="9" y="26" width="46" height="5" fill="${PAPER}"/>${times(5, (i) => `<rect x="${11 + i * 9.5}" y="31" width="4.5" height="20" fill="${PAPER}" stroke="${G}" stroke-width=".8"/>`)}<rect x="6" y="51" width="52" height="6" fill="${SAND}"/><circle cx="32" cy="20" r="3" fill="${B}"/>`, [
      Q('In welcher Stadt gründete Wilhelm von Humboldt eine Universität?', 'Berlin', 'Wien', 'Zürich'),
      Q('An der Universität gehören für Humboldt zusammen: Lehre und…', 'Forschung', 'Werbung', 'Handel'),
    ]),
  w('Montessori', 'Mon\u00ADtes\u00ADsori', 'Maria Montessori',
    `${bg(PAPER)}${times(6, (i) => `<rect x="${32 - (6 + i * 3.4)}" y="${8 + i * 8}" width="${12 + i * 6.8}" height="8" fill="${PINK}" stroke="#b75b7c" stroke-width="1"/>`)}`, [
      Q('Wie heißt der bekannte Satz der Montessori-Pädagogik?', '„Hilf mir, es selbst zu tun“', '„Sei still und lerne“', '„Übung macht müde“'),
      Q('In welcher Stadt öffnete Maria Montessori 1907 ihr erstes Kinderhaus?', 'Rom', 'Paris', 'München'),
    ]),
  w('Waldorfschule', 'Wal\u00ADdorf', 'scuola steineriana',
    `${bg(NIGHT)}${[[R, 24], [ORANGE, 20], [Y, 16], [LEAF, 12], [B, 8]].map(([c, r]) => `<path d="M${32 - r} 44 A${r} ${r} 0 0 1 ${32 + r} 44" stroke="${c}" stroke-width="4.2" fill="none"/>`).join('')}<path d="M22 58 V46 L32 38 L42 46 V58 Z" fill="${SAND}"/><rect x="29" y="49" width="6" height="9" fill="${BROWN}"/>`, [
      Q('Wer gründete 1919 die erste Waldorfschule?', 'Rudolf Steiner', 'Sigmund Freud', 'Karl Marx'),
      Q('Welches Fach ist typisch für die Waldorfschule?', 'Eurythmie', 'Informatik', 'Fechten'),
    ]),
  w('John Dewey', 'Dewey', 'Dewey, imparare facendo',
    `${bg(SKY)}<rect x="6" y="46" width="52" height="8" rx="2" fill="${BROWN}"/><rect x="16" y="20" width="5" height="28" rx="2" fill="${SAND}" transform="rotate(-35 18 34)"/><rect x="4" y="15" width="20" height="9" rx="2" fill="${M}" transform="rotate(-35 14 20)"/><path d="M34 46 V32 L44 24 L54 32 V46 Z" fill="${Y}"/><rect x="41" y="36" width="6" height="10" fill="${BROWN}"/>`, [
      Q('„Learning by doing“ heißt auf Deutsch: Lernen durch…', 'Handeln', 'Schlafen', 'Zuhören'),
      Q('Deweys bekanntes Buch heißt „Erziehung und…“', 'Demokratie', 'Disziplin', 'Dichtung'),
    ]),
  w('Freinet', 'Frei\u00ADnet', 'Freinet e la tipografia scolastica',
    `${bg(SAND)}<rect x="10" y="8" width="44" height="6" rx="2" fill="${D}"/><rect x="29" y="8" width="6" height="18" fill="${M}"/><rect x="14" y="24" width="36" height="7" rx="1" fill="${D}"/><rect x="16" y="34" width="32" height="14" fill="${PAPER}" stroke="${G}" stroke-width="1"/>${text(32, 45, 11, K, 'ABC')}<rect x="8" y="49" width="48" height="8" rx="2" fill="${D}"/><rect x="9" y="12" width="4" height="38" fill="${M}"/><rect x="51" y="12" width="4" height="38" fill="${M}"/>`, [
      Q('Welches Gerät brachte Célestin Freinet in die Klasse?', 'Die Druckerei', 'Den Fernseher', 'Die Nähmaschine'),
      Q('Was druckten die Kinder in der Freinet-Klasse?', 'Ihre eigenen Texte', 'Alte Zeugnisse', 'Falsches Geld'),
    ]),
  w('Janusz Korczak', 'Kor\u00ADczak', 'Korczak, i diritti dei bambini',
    `${bg(SKY)}${heart(32, 24, 1.9)}${person(16, 36, B, 1.2)}${person(32, 32, Y, 1.4)}${person(48, 36, P, 1.2)}`, [
      Q('Was leitete Janusz Korczak in Warschau?', 'Ein Waisenhaus', 'Ein Theater', 'Eine Bank'),
      Q('Wofür kämpfte Korczak?', 'Für die Rechte der Kinder', 'Für längere Schultage', 'Für strenge Strafen'),
    ]),
  w('Don Milani', 'Don Milani', 'don Milani e la scuola di Barbiana',
    `${bg(SKY)}<path d="M4 44 Q20 26 36 40 T60 36 V60 H4 Z" fill="${LEAF}"/><path d="M12 34 L22 26 L32 34 V50 H12 Z" fill="${SAND}"/><path d="M10 35 L22 25 L34 35" stroke="${R}" stroke-width="3" fill="none"/><rect x="38" y="20" width="9" height="30" fill="${SAND}"/><path d="M36 21 L42.5 12 L49 21 Z" fill="${R}"/><path d="M42.5 5 V12 M40 8 H45" stroke="${K}" stroke-width="1.6"/><rect x="19" y="40" width="6" height="10" fill="${BROWN}"/>`, [
      Q('In welchem kleinen Dorf hatte Don Milani seine Schule?', 'Barbiana', 'Portofino', 'Alberobello'),
      Q('Welcher englische Satz stand in der Schule von Don Milani?', '„I care“', '„Just do it“', '„Time is money“'),
    ]),
  w('Paulo Freire', 'Freire', 'Freire, pedagogia degli oppressi',
    `${bg(Y)}<path d="M14 40 a6 6 0 1 1 8 6 M50 40 a6 6 0 1 0 -8 6" stroke="${M}" stroke-width="4" fill="none"/><path d="M8 26 Q20 20 32 26 V44 Q20 38 8 44 Z M56 26 Q44 20 32 26 V44 Q44 38 56 44 Z" fill="${W}" stroke="${P}" stroke-width="2"/><path d="M26 20 L22 11 M32 18 V8 M38 20 L42 11" stroke="${R}" stroke-width="3" stroke-linecap="round"/>`, [
      Q('Wie heißt das Hauptwerk von Paulo Freire?', 'Pädagogik der Unterdrückten', 'Pädagogik der reichen Länder', 'Pädagogik der Zukunft'),
      Q('Aus welchem Land kam Paulo Freire?', 'Brasilien', 'Spanien', 'Italien'),
    ]),
  w('Jean Piaget', 'Piaget', 'Piaget, gli stadi dello sviluppo',
    `${bg(PAPER)}<path d="M6 54 H20 V44 H34 V34 H48 V24 H60" stroke="${BROWN}" stroke-width="3" fill="none"/>${person(13, 41, R, 0.7)}${person(27, 27, ORANGE, 0.95)}${person(41, 13.5, B, 1.2)}`, [
      Q('Was untersuchte Jean Piaget vor allem?', 'Wie Kinder denken', 'Wie Tiere schlafen', 'Wie Sterne entstehen'),
      Q('Wie heißt bei Piaget die erste Stufe der Entwicklung?', 'Sensomotorische Phase', 'Formal-operationale Phase', 'Pubertät'),
    ]),
  w('Lew Wygotski', 'Wy\u00ADgotski', 'Vygotskij, la zona di sviluppo prossimale',
    `${bg(PAPER)}<circle cx="32" cy="32" r="25" fill="${SKY}"/><circle cx="32" cy="32" r="17" fill="${Y}"/><circle cx="32" cy="32" r="8.5" fill="${P}"/><path d="M34 30 L49 15 M49 15 L42 16 M49 15 L48 22" stroke="${R}" stroke-width="3" fill="none" stroke-linecap="round"/>`, [
      Q('Welcher Begriff kommt von Wygotski? Die Zone der nächsten…', 'Entwicklung', 'Haltestelle', 'Prüfung'),
      Q('Nach Wygotski lernen Kinder besonders gut…', 'mit Hilfe von anderen', 'ganz allein im Zimmer', 'nur im Schlaf'),
    ]),
  w('Jerome Bruner', 'Bruner', 'Bruner, il curricolo a spirale',
    `${bg(NIGHT)}<path d="M32 33 a3 3 0 0 1 6 0 a7 7 0 0 1 -14 0 a11 11 0 0 1 22 0 a15 15 0 0 1 -30 0 a19 19 0 0 1 38 0" stroke="${Y}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M48 32 L54 40 L59 31 Z" fill="${ORANGE}"/>`, [
      Q('Themen kommen immer wieder, aber jedes Mal schwieriger: Wie heißt das bei Bruner?', 'Spiralcurriculum', 'Stundenplan', 'Klassenfahrt'),
      Q('Welche Art zu lernen ist mit Bruner verbunden?', 'Entdeckendes Lernen', 'Auswendiglernen', 'Lernen durch Angst'),
    ]),
  w('Iwan Pawlow', 'Paw\u00ADlow', 'Pavlov e il condizionamento classico',
    `<g transform="translate(0 8) scale(.86)">${A.dog()}</g><path d="M42 20 Q42 6 50 6 Q58 6 58 20 L61 23 H39 Z" fill="${GOLD}"/><circle cx="50" cy="25" r="2.6" fill="${BROWN}"/>`, [
      Q('Mit welchen Tieren machte Pawlow sein berühmtes Experiment?', 'Mit Hunden', 'Mit Katzen', 'Mit Fischen'),
      Q('Wie heißt die Lernform, die Pawlow entdeckte?', 'Klassische Konditionierung', 'Lernen am Modell', 'Entdeckendes Lernen'),
    ]),
  w('B. F. Skinner', 'Skin\u00ADner', 'Skinner e il rinforzo',
    `${bg(L)}<rect x="8" y="10" width="48" height="44" rx="3" fill="${SKY}" stroke="${M}" stroke-width="3"/><rect x="42" y="30" width="10" height="4" rx="1" fill="${R}"/><circle cx="47" cy="20" r="3" fill="${Y}"/><ellipse cx="25" cy="44" rx="13" ry="8" fill="${G}"/><circle cx="37" cy="39" r="6" fill="${G}"/><circle cx="35" cy="33" r="3.2" fill="${PINK}"/><circle cx="39" cy="38" r="1.2" fill="${K}"/><path d="M12 45 Q6 40 13 34" stroke="${PINK}" stroke-width="2" fill="none"/>`, [
      Q('Skinner sagt: Ein Verhalten wird häufiger, wenn danach … kommt.', 'eine Belohnung', 'eine Strafe', 'eine lange Pause'),
      Q('Zu welcher Richtung der Psychologie gehört Skinner?', 'Behaviorismus', 'Psychoanalyse', 'Romantik'),
    ]),
  w('Albert Bandura', 'Ban\u00ADdura', 'Bandura, apprendimento per imitazione',
    `${bg(PAPER)}${person(20, 20, B, 1.9)}${person(46, 32, B, 1.25)}<path d="M29 30 L36 16 M52 40 L58 29" stroke="${SKIN}" stroke-width="4" stroke-linecap="round"/>`, [
      Q('Wie lernen Kinder nach Bandura oft?', 'Durch Beobachten und Nachmachen', 'Durch Strafen und Verbote', 'Durch das Lesen von Lexika'),
      Q('Wie heißt die Puppe in Banduras Experiment?', 'Bobo', 'Barbie', 'Kasperle'),
    ]),
  w('Howard Gardner', 'Gard\u00ADner', 'Gardner, le intelligenze multiple',
    `${head(SKIN)}${[[20, 20, R], [31, 16, Y], [42, 21, B], [19, 32, LEAF], [30, 29, VIOLET], [41, 33, ORANGE]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join('')}`, [
      Q('Howard Gardner sagt: Es gibt nicht nur eine…', 'Intelligenz', 'Schule', 'Sprache'),
      Q('Wer gut Musik macht, hat nach Gardner eine hohe … Intelligenz.', 'musikalische', 'räumliche', 'mathematische'),
    ]),
  w('Bindung', 'Bin\u00ADdung', 'attaccamento (Bowlby)',
    `${bg(PINK)}<circle cx="26" cy="20" r="9" fill="${SKIN}"/><path d="M16 22 C13 6 38 6 36 20 Q30 12 22 14 Q18 16 16 22 Z" fill="${BROWN}"/><path d="M10 60 Q10 31 26 31 Q44 31 44 60 Z" fill="${B}"/><circle cx="42" cy="34" r="6.5" fill="${SKIN}"/><ellipse cx="41" cy="47" rx="9" ry="8" fill="${Y}"/><path d="M18 48 Q32 58 48 49" stroke="${SKIN}" stroke-width="5" fill="none" stroke-linecap="round"/>${heart(50, 16, 0.7)}`, [
      Q('Wer entwickelte die Bindungstheorie?', 'John Bowlby', 'Isaac Newton', 'Charles Darwin'),
      Q('Was braucht ein Baby für eine sichere Bindung?', 'Liebevolle Bezugspersonen', 'Viele teure Spielsachen', 'Einen eigenen Fernseher'),
    ]),
  w('Reggio-Pädagogik', 'Reggio', 'approccio di Reggio Emilia (Malaguzzi)',
    `<path d="M32 8 C12 8 4 22 4 34 C4 50 18 58 30 56 C36 55 30 47 35 44 C42 40 60 48 60 32 C60 18 48 8 32 8 Z" fill="${SAND}"/>${[[18, 24, R], [30, 17, Y], [43, 20, B], [50, 31, LEAF], [15, 37, VIOLET]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${c}"/>`).join('')}<path d="M26 40 L52 60" stroke="${BROWN}" stroke-width="4" stroke-linecap="round"/><path d="M27 41 L18 46 L22 36 Z" fill="${R}"/>`, [
      Q('Wer ist der Vater der Reggio-Pädagogik?', 'Loris Malaguzzi', 'Umberto Eco', 'Galileo Galilei'),
      Q('In der Reggio-Pädagogik hat das Kind hundert…', 'Sprachen', 'Hausaufgaben', 'Lehrer'),
    ]),
  w('Spiel', 'Spiel', 'gioco',
    `${block(8, 34, 22, R, 'A')}${block(33, 34, 22, B, 'B')}${block(20, 11, 22, LEAF, 'C')}`, [
      Q('Ein Kind spielt „Arzt“ oder „Verkäufer“. Wie heißt dieses Spiel?', 'Rollenspiel', 'Kartenspiel', 'Fußballspiel'),
      Q('Beim Freispiel entscheidet … , was gespielt wird.', 'das Kind', 'die Lehrerin', 'der Direktor'),
    ]),
  w('Kinderkrippe', 'Kinder\u200Bkrippe', 'asilo nido',
    `${bg(SKY)}<path d="M10 14 V56 M54 14 V56" stroke="${BROWN}" stroke-width="4" stroke-linecap="round"/><rect x="10" y="40" width="44" height="10" fill="${W}"/><circle cx="21" cy="35" r="6" fill="${SKIN}"/><path d="M26 40 Q36 28 50 40 Z" fill="${Y}"/><rect x="10" y="24" width="44" height="3" fill="${BROWN}"/><rect x="10" y="49" width="44" height="4" fill="${BROWN}"/>${times(6, (i) => `<rect x="${16 + i * 6}" y="25" width="1.8" height="26" fill="${BROWN}"/>`)}`, [
      Q('Für welche Kinder ist die Kinderkrippe?', 'Für Kinder unter drei Jahren', 'Für Kinder ab sechs Jahren', 'Für Kinder ab zwölf Jahren'),
      Q('Was bedeutet die Abkürzung „Kita“?', 'Kindertagesstätte', 'Kindertanzabend', 'Kindertaxi'),
    ]),
  w('Grundschule', 'Grund\u00ADschule', 'scuola primaria',
    A.school(), [
      Q('Wie alt sind Kinder in Deutschland meistens beim Schulanfang?', 'Sechs Jahre', 'Drei Jahre', 'Zehn Jahre'),
      Q('Wie viele Klassen hat die Grundschule in den meisten Bundesländern?', 'Vier', 'Zwei', 'Neun'),
    ]),
  w('Schultüte', 'Schul\u00ADtüte', 'cono di dolci del primo giorno di scuola',
    `<path d="M14 22 L32 62 L50 22 Z" fill="${B}"/><path d="M12 22 Q14 8 24 12 Q32 2 40 12 Q50 8 52 22 Z" fill="${PINK}"/><rect x="12" y="20" width="40" height="5" rx="2" fill="${Y}"/><polygon points="${star(32, 36, 7, 3)}" fill="${Y}"/><path d="M24 14 L18 5 M40 14 L47 6" stroke="${R}" stroke-width="3" stroke-linecap="round"/>`, [
      Q('Wann bekommen Kinder in Deutschland eine Schultüte?', 'Am ersten Schultag', 'Am letzten Schultag', 'Zu Weihnachten'),
      Q('Was ist oft in einer Schultüte?', 'Süßigkeiten und kleine Geschenke', 'Brot und Käse', 'Das erste Zeugnis'),
    ]),
  w('Gymnasium', 'Gym\u00ADna\u00ADsium', 'scuola superiore che porta all\'università',
    `${bg(SKY)}<path d="M32 12 L60 25 L32 38 L4 25 Z" fill="${D}"/><path d="M16 32 V44 Q32 54 48 44 V32 L32 39 Z" fill="${M}"/><path d="M54 27 V44" stroke="${Y}" stroke-width="2"/><circle cx="54" cy="46" r="3" fill="${Y}"/>`, [
      Q('Welche Prüfung macht man am Ende des Gymnasiums?', 'Das Abitur', 'Den Führerschein', 'Die Taufe'),
      Q('Was ist ein deutsches Gymnasium?', 'Eine Schule', 'Eine Sporthalle', 'Ein Krankenhaus'),
    ]),
  w('Duale Ausbildung', 'Duale Lehre', 'formazione duale, scuola più azienda',
    `<rect x="4" y="4" width="28" height="56" rx="4" fill="${SKY}"/><rect x="32" y="4" width="28" height="56" rx="4" fill="${Y}"/><rect x="9" y="20" width="18" height="24" rx="2" fill="${R}"/><rect x="12" y="25" width="12" height="7" fill="${PAPER}"/><circle cx="46" cy="32" r="8" fill="none" stroke="${D}" stroke-width="5"/>${times(8, (i) => `<rect x="44.3" y="19" width="3.4" height="5" fill="${D}" transform="rotate(${i * 45} 46 32)"/>`)}`, [
      Q('Wo lernt man in der dualen Ausbildung?', 'Im Betrieb und in der Berufsschule', 'Nur an der Universität', 'Im Kindergarten und zu Hause'),
      Q('Wie nennt man eine junge Person in der Ausbildung?', 'Azubi', 'Opa', 'Chef'),
    ]),
  w('Schulnoten', 'Noten', 'voti scolastici',
    `${paper(10, 4, 44, 56)}${rows(16, 12, 32, 3)}<circle cx="32" cy="42" r="14" fill="${LEAF}"/>${text(32, 50, 22, W, '1')}`, [
      Q('Welche Schulnote ist in Deutschland die beste?', 'Eins', 'Sechs', 'Zehn'),
      Q('Wie heißt das Dokument mit allen Noten?', 'Zeugnis', 'Rezept', 'Fahrplan'),
    ]),
  w('Lehrerin', 'Lehre\u00ADrin', 'insegnante',
    A.teacher(), [
      Q('Was macht eine Lehrerin?', 'Sie unterrichtet', 'Sie operiert', 'Sie kellnert'),
      Q('Wie heißt die praktische Ausbildung nach dem Lehramtsstudium?', 'Referendariat', 'Abitur', 'Ruhestand'),
    ]),
  w('Didaktik', 'Didak\u00ADtik', 'didattica',
    `${board()}<path d="M32 15 L48 39 H16 Z" fill="none" stroke="${W}" stroke-width="2"/><circle cx="32" cy="16" r="4" fill="${Y}"/><circle cx="16" cy="39" r="4" fill="${R}"/><circle cx="48" cy="39" r="4" fill="${SKY}"/>`, [
      Q('Womit beschäftigt sich die Didaktik?', 'Mit Lehren und Lernen', 'Mit Essen und Trinken', 'Mit Kaufen und Verkaufen'),
      Q('Das didaktische Dreieck: Lehrer, Schüler und…', 'Inhalt', 'Hausmeister', 'Pausenhof'),
    ]),
  w('Erziehungsstil', 'Stil', 'stile educativo',
    `${bg(PAPER)}<rect x="30" y="10" width="4" height="46" fill="${BROWN}"/><path d="M12 20 H52" stroke="${BROWN}" stroke-width="4" stroke-linecap="round"/><path d="M12 20 L5 36 H19 Z M52 20 L45 36 H59 Z" fill="none" stroke="${M}" stroke-width="1.5"/><path d="M4 36 H20 Q19 44 12 44 Q5 44 4 36 Z M44 36 H60 Q59 44 52 44 Q45 44 44 36 Z" fill="${GOLD}"/>${heart(12, 31, 0.55)}${text(52, 35, 14, B, '!')}<rect x="20" y="54" width="24" height="5" rx="2" fill="${BROWN}"/>`, [
      Q('Die Eltern befehlen und das Kind muss immer gehorchen. Der Stil ist…', 'autoritär', 'demokratisch', 'laissez-faire'),
      Q('Eltern und Kinder sprechen über Regeln und entscheiden zusammen. Der Stil ist…', 'demokratisch', 'autoritär', 'gleichgültig'),
    ]),
  w('Inklusion', 'Inklu\u00ADsion', 'inclusione',
    `${bg(SKY)}<circle cx="24" cy="15" r="5.5" fill="${SKIN}"/><path d="M24 22 V38 H38 L43 50" stroke="${B}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="43" r="13" fill="none" stroke="${D}" stroke-width="3.5"/><path d="M27 28 H42" stroke="${SKIN}" stroke-width="4" stroke-linecap="round"/>${person(50, 20, R, 1.4)}`, [
      Q('Was bedeutet Inklusion in der Schule?', 'Alle Kinder lernen zusammen', 'Jedes Kind lernt allein', 'Es gibt keinen Unterricht'),
      Q('Welches Wort ist das Gegenteil von „Inklusion“?', 'Exklusion', 'Integration', 'Kooperation'),
    ]),
  w('Motivation', 'Moti\u00ADvation', 'motivazione',
    `<path d="M4 58 L26 18 L40 40 L46 32 L60 58 Z" fill="${M}"/><path d="M26 18 L19 31 L26 28 L33 30 Z" fill="${W}"/><path d="M26 18 V4" stroke="${BROWN}" stroke-width="2.4"/><path d="M27 4 L42 8 L27 13 Z" fill="${R}"/><polygon points="${star(51, 15, 8, 3.4)}" fill="${Y}"/>`, [
      Q('Ich lerne, weil es mir Spaß macht. Welche Motivation ist das?', 'Intrinsische', 'Extrinsische', 'Gar keine'),
      Q('Ich lerne nur für Geld oder gute Noten. Welche Motivation ist das?', 'Extrinsische', 'Intrinsische', 'Musikalische'),
    ]),
  w('Gehirn', 'Gehirn', 'cervello, la memoria',
    `${head(SKY)}<path d="M31 14 C22 10 14 18 17 25 C13 31 19 39 26 36 C30 40 36 38 38 35 C46 36 49 28 45 23 C45 15 36 11 31 14 Z" fill="${PINK}"/><path d="M31 15 V37 M22 21 Q27 22 26 27 M40 20 Q35 22 37 27 M20 30 Q24 29 26 33" stroke="#b75b7c" stroke-width="1.8" fill="none"/>`, [
      Q('Was zeigt die Kurve von Hermann Ebbinghaus?', 'Wie schnell wir vergessen', 'Wie schnell wir laufen', 'Wie lange wir schlafen'),
      Q('Informationen, die viele Jahre bleiben, sind im…', 'Langzeitgedächtnis', 'Kurzzeitgedächtnis', 'Notizblock'),
    ]),
];

export default {
  id: 'pedagogia-tedesco',
  name: 'Pedagogia in tedesco',
  emoji: '🧸',
  description: 'Pädagogik auf Deutsch: pedagogisti, teorie e parole della scuola',
  lang: 'de-DE',
  images: 'src/themes/pedagogia-tedesco/img',
  items,
};
