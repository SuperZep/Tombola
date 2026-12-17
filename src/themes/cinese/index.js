// Tema "Cinese – le basi": 36 parole cinesi di tutti i giorni, con un disegno ciascuna.
// Ogni oggetto ha i caratteri (name/label), il pinyin con i toni (py) e il significato
// (it), che vede solo il master. Nelle domande le parole cinesi si scrivono
// {caratteri|pinyin}: nel gioco diventano parole cliccabili che mostrano il pinyin
// con gli accenti dei toni e si fanno sentire con la voce del telefono.
// Le immagini non contengono caratteri cinesi (i PNG si generano senza font cinesi).
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C } from '../draw.js?v=24';
import { A } from '../lingue-art.js?v=24';

const { B, R, V, ORANGE } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const w = (name, py, it, art, questions) => ({ name, label: name, py, it, art, questions });

const items = [
  w('你好', 'nǐ hǎo', 'ciao', A.wave(), [
    Q('Cosa vuol dire {你好|nǐ hǎo}?', 'Ciao, buongiorno', 'Grazie', 'Arrivederci'),
    Q('In {你好|nǐ hǎo}, cosa vuol dire {你|nǐ}?', 'Tu', 'Io', 'Buono'),
  ]),
  w('谢谢', 'xièxie', 'grazie', A.heart(), [
    Q('Cosa vuol dire {谢谢|xièxie}?', 'Grazie', 'Prego', 'Scusa'),
    Q('Cosa vuol dire {不客气|bú kèqi}, la risposta a {谢谢|xièxie}?', 'Prego, non c\'è di che', 'Grazie mille', 'Mi dispiace'),
  ]),
  w('再见', 'zàijiàn', 'arrivederci', A.bye(), [
    Q('Cosa vuol dire {再见|zàijiàn}?', 'Arrivederci', 'Buongiorno', 'Benvenuto'),
    Q('Cosa vuol dire {明天|míngtiān}{见|jiàn}?', 'A domani', 'Buonanotte', 'Ci vediamo oggi'),
  ]),
  w('一', 'yī', 'uno', A.count(1, B), [
    Q('Quale numero è {一|yī}?', '1', '10', '100'),
    Q('Quanti tratti ha il carattere {一|yī}?', '1', '2', '3'),
  ]),
  w('二', 'èr', 'due', A.count(2, V), [
    Q('Quale numero è {二|èr}?', '2', '3', '20'),
    Q('Quale numero è {十二|shí\'èr}?', '12', '21', '2'),
  ]),
  w('三', 'sān', 'tre', A.count(3, ORANGE), [
    Q('Quale numero è {三|sān}?', '3', '30', '13'),
    Q('Quale numero è {三十|sānshí}?', '30', '13', '3'),
  ]),
  w('十', 'shí', 'dieci', A.count(10, R), [
    Q('Quale numero è {十|shí}?', '10', '1', '100'),
    Q('Quale numero è {十三|shísān}?', '13', '30', '103'),
  ]),
  w('人', 'rén', 'persona', A.person(), [
    Q('Cosa vuol dire {人|rén}?', 'Persona', 'Albero', 'Entrare'),
    Q('Cosa vuol dire {中国人|Zhōngguó rén}?', 'Persona cinese', 'Lingua cinese', 'Città cinese'),
  ]),
  w('妈妈', 'māma', 'mamma', A.woman(), [
    Q('Cosa vuol dire {妈妈|māma}?', 'Mamma', 'Cavallo', 'Nonna'),
    Q('Cosa vuol dire {我|wǒ}{妈妈|māma}?', 'La mia mamma', 'Tua mamma', 'Mamma mia!'),
  ]),
  w('爸爸', 'bàba', 'papà', A.man(), [
    Q('Cosa vuol dire {爸爸|bàba}?', 'Papà', 'Fratello', 'Zio'),
    Q('Cosa vuol dire {爸爸|bàba}{和|hé}{妈妈|māma}?', 'Papà e mamma', 'Papà o mamma', 'Il papà della mamma'),
  ]),
  w('猫', 'māo', 'gatto', A.cat(), [
    Q('Cosa vuol dire {猫|māo}?', 'Gatto', 'Cane', 'Topo'),
    Q('Cosa vuol dire {我|wǒ}{有|yǒu}{一|yì}{只|zhī}{猫|māo}?', 'Ho un gatto', 'Voglio un gatto', 'Non ho un gatto'),
  ]),
  w('狗', 'gǒu', 'cane', A.dog(), [
    Q('Cosa vuol dire {狗|gǒu}?', 'Cane', 'Gatto', 'Maiale'),
    Q('Cosa vuol dire {我|wǒ}{喜欢|xǐhuan}{狗|gǒu}?', 'Mi piacciono i cani', 'Ho paura dei cani', 'Ho un cane'),
  ]),
  w('鱼', 'yú', 'pesce', A.fish(), [
    Q('Cosa vuol dire {鱼|yú}?', 'Pesce', 'Pioggia', 'Riso'),
    Q('Cosa vuol dire {我|wǒ}{吃|chī}{鱼|yú}?', 'Mangio pesce', 'Pesco un pesce', 'Vedo un pesce'),
  ]),
  w('鸟', 'niǎo', 'uccello', A.bird(), [
    Q('Cosa vuol dire {鸟|niǎo}?', 'Uccello', 'Cavallo', 'Pesce'),
    Q('Cosa vuol dire {小鸟|xiǎoniǎo}?', 'Uccellino', 'Uccello grande', 'Nido'),
  ]),
  w('马', 'mǎ', 'cavallo', A.horse(), [
    Q('Cosa vuol dire {马|mǎ}?', 'Cavallo', 'Mamma', 'Mucca'),
    Q('{妈|mā}, {麻|má}, {马|mǎ}, {骂|mà}: cosa cambia tra queste parole?', 'Il tono con cui si dice la sillaba «ma»', 'La lunghezza della «a»', 'Niente, sono la stessa parola'),
  ]),
  w('水', 'shuǐ', 'acqua', A.water(), [
    Q('Cosa vuol dire {水|shuǐ}?', 'Acqua', 'Fuoco', 'Ghiaccio'),
    Q('Cosa vuol dire {我|wǒ}{要|yào}{喝|hē}{水|shuǐ}?', 'Voglio bere acqua', 'Ho bevuto acqua', 'Non bevo acqua'),
  ]),
  w('茶', 'chá', 'tè', A.teacup(), [
    Q('Cosa vuol dire {茶|chá}?', 'Tè', 'Caffè', 'Latte'),
    Q('Cosa vuol dire {绿茶|lǜchá}?', 'Tè verde', 'Tè nero', 'Tè freddo'),
  ]),
  w('米饭', 'mǐfàn', 'riso cotto', A.rice(), [
    Q('Cosa vuol dire {米饭|mǐfàn}?', 'Riso cotto', 'Pasta', 'Pane'),
    Q('Con cosa si mangia di solito il {米饭|mǐfàn} in Cina?', 'Con le bacchette', 'Con coltello e forchetta', 'Con le mani'),
  ]),
  w('苹果', 'píngguǒ', 'mela', A.apple(), [
    Q('Cosa vuol dire {苹果|píngguǒ}?', 'Mela', 'Pera', 'Banana'),
    Q('Cosa vuol dire {一|yí}{个|gè}{苹果|píngguǒ}?', 'Una mela', 'Tante mele', 'Mezza mela'),
  ]),
  w('书', 'shū', 'libro', A.book(), [
    Q('Cosa vuol dire {书|shū}?', 'Libro', 'Scuola', 'Albero'),
    Q('Cosa vuol dire {我|wǒ}{看|kàn}{书|shū}?', 'Leggo un libro', 'Scrivo un libro', 'Compro un libro'),
  ]),
  w('学校', 'xuéxiào', 'scuola', A.school(), [
    Q('Cosa vuol dire {学校|xuéxiào}?', 'Scuola', 'Studente', 'Classe'),
    Q('Cosa vuol dire {学生|xuésheng}?', 'Studente', 'Scuola', 'Insegnante'),
  ]),
  w('老师', 'lǎoshī', 'insegnante', A.teacher(), [
    Q('Cosa vuol dire {老师|lǎoshī}?', 'Insegnante', 'Studente', 'Nonno'),
    Q('Gli studenti salutano con {老师|lǎoshī}{好|hǎo}! Cosa vuol dire?', 'Buongiorno, prof!', 'Grazie, prof!', 'Arrivederci, prof!'),
  ]),
  w('家', 'jiā', 'casa, famiglia', A.house(), [
    Q('Cosa vuol dire {家|jiā}?', 'Casa, famiglia', 'Scuola', 'Città'),
    Q('Cosa vuol dire {我|wǒ}{回|huí}{家|jiā}?', 'Torno a casa', 'Esco di casa', 'Compro casa'),
  ]),
  w('汽车', 'qìchē', 'automobile', A.car(), [
    Q('Cosa vuol dire {汽车|qìchē}?', 'Automobile', 'Treno', 'Bicicletta'),
    Q('Cosa vuol dire {火车|huǒchē}, letteralmente «veicolo di fuoco»?', 'Treno', 'Camion dei pompieri', 'Razzo'),
  ]),
  w('太阳', 'tàiyáng', 'sole', A.sun(), [
    Q('Cosa vuol dire {太阳|tàiyáng}?', 'Sole', 'Luna', 'Stella'),
    Q('Cosa vuol dire {今天|jīntiān}{很|hěn}{热|rè}?', 'Oggi fa molto caldo', 'Oggi fa freddo', 'Domani piove'),
  ]),
  w('月亮', 'yuèliang', 'luna', A.moon(), [
    Q('Cosa vuol dire {月亮|yuèliang}?', 'Luna', 'Sole', 'Stella'),
    Q('Il carattere {月|yuè} vuol dire anche…', 'Mese', 'Anno', 'Settimana'),
  ]),
  w('山', 'shān', 'montagna', A.mountain(), [
    Q('Cosa vuol dire {山|shān}?', 'Montagna', 'Fiume', 'Mare'),
    Q('Perché il carattere {山|shān} ha tre punte verso l\'alto?', 'Disegna le cime di una montagna', 'Indica il numero tre', 'Rappresenta tre alberi'),
  ]),
  w('火', 'huǒ', 'fuoco', A.fire(), [
    Q('Cosa vuol dire {火|huǒ}?', 'Fuoco', 'Acqua', 'Legno'),
    Q('Cosa vuol dire {火山|huǒshān}, cioè «fuoco» + «montagna»?', 'Vulcano', 'Camino', 'Montagna innevata'),
  ]),
  w('树', 'shù', 'albero', A.tree(), [
    Q('Cosa vuol dire {树|shù}?', 'Albero', 'Libro', 'Fiore'),
    Q('Il carattere {木|mù} disegna un albero. Cosa vuol dire {森林|sēnlín}, scritto con tanti {木|mù}?', 'Foresta', 'Legno', 'Tavolo'),
  ]),
  w('花', 'huā', 'fiore', A.flower(), [
    Q('Cosa vuol dire {花|huā}?', 'Fiore', 'Erba', 'Frutto'),
    Q('Cosa vuol dire {花园|huāyuán}?', 'Giardino', 'Fioraio', 'Primavera'),
  ]),
  w('手', 'shǒu', 'mano', A.hand(), [
    Q('Cosa vuol dire {手|shǒu}?', 'Mano', 'Piede', 'Testa'),
    Q('Cosa vuol dire {手机|shǒujī}, letteralmente «macchina da mano»?', 'Telefono cellulare', 'Orologio', 'Guanto'),
  ]),
  w('口', 'kǒu', 'bocca', A.mouth(), [
    Q('Cosa vuol dire {口|kǒu}?', 'Bocca', 'Occhio', 'Orecchio'),
    Q('Cosa vuol dire {人口|rénkǒu}, letteralmente «persone» + «bocche»?', 'Popolazione', 'Ristorante', 'Dentista'),
  ]),
  w('大', 'dà', 'grande', A.big(), [
    Q('Cosa vuol dire {大|dà}?', 'Grande', 'Piccolo', 'Alto'),
    Q('Cosa vuol dire {大学|dàxué}?', 'Università', 'Scuola elementare', 'Libro grande'),
  ]),
  w('小', 'xiǎo', 'piccolo', A.small(), [
    Q('Cosa vuol dire {小|xiǎo}?', 'Piccolo', 'Grande', 'Lungo'),
    Q('Cosa vuol dire {小猫|xiǎomāo}?', 'Gattino', 'Gatto grande', 'Topo'),
  ]),
  w('中国', 'Zhōngguó', 'Cina', A.lantern(), [
    Q('Cosa vuol dire {中国|Zhōngguó}?', 'Cina', 'Giappone', 'Corea'),
    Q('Letteralmente, {中国|Zhōngguó} vuol dire…', 'Paese di mezzo', 'Grande muraglia', 'Terra del sole'),
  ]),
  w('熊猫', 'xióngmāo', 'panda', A.panda(), [
    Q('Cosa vuol dire {熊猫|xióngmāo}?', 'Panda', 'Orso polare', 'Tigre'),
    Q('Letteralmente, {熊猫|xióngmāo} è…', 'Orso + gatto', 'Bianco + nero', 'Montagna + bambù'),
  ]),
];

export default {
  id: 'cinese',
  name: 'Cinese: le basi',
  emoji: '🐼',
  description: 'Prime parole cinesi: tocca una parola per sentire il pinyin con i toni',
  lang: 'zh-CN',
  images: 'src/themes/cinese/img',
  items,
};
