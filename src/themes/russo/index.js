// Tema "Russo – le basi": 36 parole russe di tutti i giorni, con un disegno ciascuna.
// Ogni oggetto ha la parola in cirillico (name/label) e il significato (it), che vede
// solo il master. Le letture usano la traslitterazione scientifica che si usa in Italia
// (š = «sc» di scena, č = «c» di ciao, ž = «j» francese, ch = «h» aspirata, j = «i»),
// con l'accento tonico segnato sulla vocale.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C } from '../draw.js?v=33';
import { A } from '../lingue-art.js?v=33';

const { B, R, V, ORANGE } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const w = (name, it, art, questions) => ({ name, label: name, it, art, questions });

const items = [
  w('Привет', 'ciao', A.wave(), [
    Q('Come si legge «Привет»?', 'privét', 'nribét', 'pribét'),
    Q('«Привет» è un saluto…', 'Informale, tra amici', 'Formale, per salutare un professore', 'Che si usa solo di sera'),
  ]),
  w('Спасибо', 'grazie', A.bubble('Спасибо!', B, 10.5), [
    Q('Cosa vuol dire «Спасибо»?', 'Grazie', 'Prego', 'Scusa'),
    Q('Cosa si risponde di solito a «Спасибо»?', '«Пожалуйста» (prego)', '«Привет» (ciao)', '«Нет» (no)'),
  ]),
  w('Да', 'sì', A.yes(), [
    Q('Cosa vuol dire «Да»?', 'Sì', 'No', 'Forse'),
    Q('Come si dice «Sì, grazie» in russo?', 'Да, спасибо', 'Нет, спасибо', 'Да, привет'),
  ]),
  w('Нет', 'no', A.no(), [
    Q('Cosa vuol dire «Нет»?', 'No', 'Sì', 'Grazie'),
    Q('Come si legge «Нет»?', 'net', 'het', 'nek'),
  ]),
  w('один', 'uno', A.count(1, B), [
    Q('Quale numero è «один»?', '1', '10', '100'),
    Q('Come si legge «один»?', 'odín', 'odím', 'agín'),
  ]),
  w('два', 'due', A.count(2, V), [
    Q('Quale numero è «два»?', '2', '3', '12'),
    Q('Come si legge «два»?', 'dva', 'gva', 'dba'),
  ]),
  w('три', 'tre', A.count(3, ORANGE), [
    Q('Quale numero è «три»?', '3', '2', '13'),
    Q('Quanto fa «два» + «один»?', 'три', 'два', 'один'),
  ]),
  w('мама', 'mamma', A.woman(), [
    Q('Cosa vuol dire «мама»?', 'Mamma', 'Nonna', 'Zia'),
    Q('La lettera russa «м» si legge come…', 'M', 'T', 'N'),
  ]),
  w('папа', 'papà', A.man(), [
    Q('Cosa vuol dire «папа»?', 'Papà', 'Fratello', 'Nonno'),
    Q('La lettera russa «п» si legge come…', 'P', 'N', 'R'),
  ]),
  w('кошка', 'gatto', A.cat(), [
    Q('Come si legge «кошка»?', 'kóška', 'kóčka', 'kóska'),
    Q('Cosa vuol dire «У меня есть кошка»?', 'Ho un gatto', 'Voglio un gatto', 'Non ho un gatto'),
  ]),
  w('собака', 'cane', A.dog(), [
    Q('Come si legge «собака»?', 'sobáka', 'cobáka', 'sobaká'),
    Q('Che verso fa la «собака» per i russi?', 'гав-гав (gav-gav)', 'мяу (mjau)', 'му (mu)'),
  ]),
  w('дом', 'casa', A.house(), [
    Q('Cosa vuol dire «дом»?', 'Casa', 'Duomo', 'Strada'),
    Q('Cosa vuol dire «Я дома»?', 'Sono a casa', 'Vado a casa', 'Ho una casa'),
  ]),
  w('школа', 'scuola', A.school(), [
    Q('Come si legge «школа»?', 'škóla', 'skóla', 'čkóla'),
    Q('Cosa vuol dire «Я иду в школу»?', 'Vado a scuola', 'Sono a scuola', 'Esco da scuola'),
  ]),
  w('книга', 'libro', A.book(), [
    Q('Come si legge «книга»?', 'kníga', 'kmíga', 'knigá'),
    Q('Di che genere è il nome «книга»?', 'Femminile (finisce in -а)', 'Maschile', 'Neutro'),
  ]),
  w('ручка', 'penna', A.pen(), [
    Q('Cosa vuol dire «ручка»?', 'Penna', 'Matita', 'Quaderno'),
    Q('Come si legge «ручка»?', 'rúčka', 'púčka', 'rúška'),
  ]),
  w('стол', 'tavolo', A.table(), [
    Q('Cosa vuol dire «стол»?', 'Tavolo', 'Sedia', 'Letto'),
    Q('Di che genere è il nome «стол»?', 'Maschile (finisce con una consonante)', 'Femminile', 'Neutro'),
  ]),
  w('окно', 'finestra', A.window(), [
    Q('Cosa vuol dire «окно»?', 'Finestra', 'Occhio', 'Porta'),
    Q('Di che genere è il nome «окно»?', 'Neutro (finisce in -о)', 'Maschile', 'Femminile'),
  ]),
  w('дверь', 'porta', A.door(), [
    Q('Cosa vuol dire «дверь»?', 'Porta', 'Finestra', 'Muro'),
    Q('A cosa serve il segno «ь» alla fine di «дверь»?', 'Rende «morbida» (palatale) la consonante prima', 'Si legge come una «i» lunga', 'Indica il plurale'),
  ]),
  w('вода', 'acqua', A.water(), [
    Q('Cosa vuol dire «вода»?', 'Acqua', 'Vodka', 'Vento'),
    Q('Come si legge «вода»?', 'vodá', 'bóda', 'vóda'),
  ]),
  w('хлеб', 'pane', A.bread(), [
    Q('Cosa vuol dire «хлеб»?', 'Pane', 'Latte', 'Burro'),
    Q('Come si pronuncia la lettera russa «х»?', 'Come una «h» aspirata, simile alla «j» spagnola', 'Come la «x» di taxi', 'Come la «c» di casa'),
  ]),
  w('молоко', 'latte', A.milk(), [
    Q('Cosa vuol dire «молоко»?', 'Latte', 'Miele', 'Zucchero'),
    Q('Cosa vuol dire «чай с молоком»?', 'Tè con il latte', 'Tè senza latte', 'Latte freddo'),
  ]),
  w('чай', 'tè', A.teacup(), [
    Q('Come si legge «чай»?', 'čaj', 'šaj', 'kaj'),
    Q('Cosa vuol dire «Хочешь чаю?»', 'Vuoi del tè?', 'Hai sete?', 'Dov\'è il tè?'),
  ]),
  w('яблоко', 'mela', A.apple(), [
    Q('Cosa vuol dire «яблоко»?', 'Mela', 'Pera', 'Arancia'),
    Q('Come si legge la lettera «я»?', 'ja (come «ia»)', 'r (è una r rovesciata)', 'e'),
  ]),
  w('рыба', 'pesce', A.fish(), [
    Q('Cosa vuol dire «рыба»?', 'Pesce', 'Riso', 'Rana'),
    Q('La lettera russa «р» si legge come…', 'R', 'P', 'B'),
  ]),
  w('птица', 'uccello', A.bird(), [
    Q('Cosa vuol dire «птица»?', 'Uccello', 'Pizza', 'Gallina'),
    Q('La lettera russa «ц» si legge come…', 'La «z» di pizza', 'La «c» di casa', 'La «s» di sole'),
  ]),
  w('дерево', 'albero', A.tree(), [
    Q('Cosa vuol dire «дерево»?', 'Albero', 'Bosco', 'Foglia'),
    Q('Come si dice «bosco» in russo?', 'лес', 'дом', 'снег'),
  ]),
  w('цветок', 'fiore', A.flower(), [
    Q('Cosa vuol dire «цветок»?', 'Fiore', 'Colore', 'Foglia'),
    Q('Cosa si regala di solito alle donne l\'8 marzo in Russia?', 'цветы (fiori)', 'хлеб (pane)', 'рыба (pesce)'),
  ]),
  w('солнце', 'sole', A.sun(), [
    Q('Cosa vuol dire «солнце»?', 'Sole', 'Stella', 'Cielo'),
    Q('Come si pronuncia la «л» in «солнце»?', 'Non si pronuncia', 'Doppia', 'Come una «r»'),
  ]),
  w('луна', 'luna', A.moon(), [
    Q('Cosa vuol dire «луна»?', 'Luna', 'Lunedì', 'Lana'),
    Q('Come si dice «stella» in russo?', 'звезда', 'луна', 'снег'),
  ]),
  w('снег', 'neve', A.snow(), [
    Q('Cosa vuol dire «снег»?', 'Neve', 'Ghiaccio', 'Pioggia'),
    Q('Cosa vuol dire «Идёт снег»?', 'Nevica', 'La neve si scioglie', 'Fa freddo'),
  ]),
  w('машина', 'automobile', A.car(), [
    Q('Cosa vuol dire «машина»?', 'Automobile', 'Moto', 'Bicicletta'),
    Q('Come si legge «машина»?', 'mašína', 'mačína', 'masína'),
  ]),
  w('город', 'città', A.city(), [
    Q('Cosa vuol dire «город»?', 'Città', 'Giardino', 'Montagna'),
    Q('Come si chiama in russo la capitale della Russia?', 'Москва', 'Казань', 'Новосибирск'),
  ]),
  w('телефон', 'telefono', A.phone(), [
    Q('Come si legge «телефон»?', 'telefón', 'tenefón', 'tetefón'),
    Q('Cosa vuol dire «Позвони мне!»?', 'Chiamami!', 'Scrivimi!', 'Aspettami!'),
  ]),
  w('друг', 'amico', A.friends(), [
    Q('Cosa vuol dire «друг»?', 'Amico', 'Fratello', 'Nemico'),
    Q('Cosa vuol dire «Он мой друг»?', 'Lui è mio amico', 'Lei è mia amica', 'Io sono suo amico'),
  ]),
  w('любовь', 'amore', A.heart(), [
    Q('Cosa vuol dire «любовь»?', 'Amore', 'Libro', 'Lavoro'),
    Q('Cosa vuol dire «Я тебя люблю»?', 'Ti amo', 'Ti ringrazio', 'Ti conosco'),
  ]),
  w('матрёшка', 'matrioska', A.matryoshka(), [
    Q('Cos\'è una «матрёшка»?', 'Una bambola di legno che contiene bambole più piccole', 'Un dolce di Natale', 'Un cappello di pelliccia'),
    Q('Come si legge la lettera «ё»?', 'jo (come «io»)', 'e', 'u'),
  ]),
];

export default {
  id: 'russo',
  name: 'Russo: le basi',
  emoji: '🪆',
  description: 'Prime parole russe e alfabeto cirillico',
  lang: 'ru-RU',
  images: 'src/themes/russo/img',
  items,
};
