// Dati delle schede e delle mappe. SVG originali, nessuna immagine esterna.
const CARD_TYPES = ["Vie di fuga","Aerodinamica","Banking","Infrastruttura","Altitudine e clima","Notturna","Layout","Cordoli"];

const CARDS = [
{
 id:"paulricard-runoff",
 title:"Vie di fuga blu e rosso",
 circuit:"Paul Ricard (Francia)",
 type:"Vie di fuga",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <path d="M40 140 Q120 60 200 90 T280 70" stroke="#555" stroke-width="18" fill="none" stroke-linecap="round"/>
  <path d="M40 140 Q120 60 200 90 T280 70" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="8 6"/>
  <path d="M40 140 Q120 60 200 90 T280 70" stroke="#555" stroke-width="18" fill="none" stroke-linecap="round" transform="translate(0,0)" opacity="0"/>
  <rect x="20" y="20" width="60" height="40" fill="#1e90ff" opacity=".85"/>
  <rect x="240" y="120" width="70" height="40" fill="#c0392b" opacity=".85"/>
  <text x="30" y="45" fill="#fff" font-size="10">blu = rallenta</text>
  <text x="245" y="145" fill="#fff" font-size="10">rosso = ferma</text>
 </svg>`,
 text:"A Paul Ricard non ci sono ghiaia o erba alle vie di fuga. Ci sono strisce blu e rosse di materiale ruvido. Il blu rallenta la macchina, il rosso la ferma quasi del tutto. Il colore indica il livello di pericolo: più scuro, più frenante. Così si evitano incidenti gravi e si risparmiano i muri.",
 curiosity:"Il circuito era usato per i test ed era famoso per le sue vie di fuga colorate, uniche al mondo.",
 quiz:{question:"A Paul Ricard, a cosa servono le strisce blu e rosse?", options:["Sono solo decorative","Indicano livelli di frenata della via di fuga","Segnano le zone DRS","Indicano i punti di sorpasso"], answer:1}
},
{
 id:"drs-zones",
 title:"Zone DRS e come funzionano",
 circuit:"Vari circuiti",
 type:"Aerodinamica",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <path d="M30 90 L290 90" stroke="#555" stroke-width="20" fill="none" stroke-linecap="round"/>
  <rect x="110" y="78" width="120" height="24" fill="#2ecc71" opacity=".6"/>
  <text x="135" y="95" fill="#fff" font-size="11">zona DRS</text>
  <g transform="translate(60,50)">
    <rect x="0" y="0" width="40" height="12" fill="#aaa" rx="2"/>
    <rect x="0" y="0" width="40" height="4" fill="#e10600"/>
    <text x="0" y="-6" fill="#fff" font-size="9">ala chiusa</text>
  </g>
  <g transform="translate(200,50)">
    <rect x="0" y="0" width="40" height="12" fill="#aaa" rx="2"/>
    <rect x="0" y="0" width="40" height="4" fill="#e10600" transform="rotate(-25 20 2)"/>
    <text x="0" y="-6" fill="#fff" font-size="9">ala aperta</text>
  </g>
  <text x="30" y="150" fill="#9aa3b8" font-size="10">Il pilota apre l'ala posteriore per ridurre il carico e andare più forte.</text>
 </svg>`,
 text:"Il DRS è un alettone posteriore che si apre in rettilineo. Quando si apre, l'aria passa attraverso e la macchina ha meno resistenza. Il pilota può usarlo solo in zone segnate e solo se è a meno di un secondo dal rivale davanti. Serve a facilitare i sorpassi.",
 curiosity:"Il DRS si chiude da solo quando il pilota frena, per ridare carico aerodinamico in curva.",
 quiz:{question:"Quando un pilota può usare il DRS?", options:["Sempre in rettilineo","Solo se è entro 1 secondo dal rivale davanti, in zone segnate","Solo in curva","Solo sotto la pioggia"], answer:1}
},
{
 id:"spa-eaurouge",
 title:"Curve sopraelevate di Spa",
 circuit:"Spa-Francorchamps (Belgio)",
 type:"Banking",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <path d="M40 150 L120 60 L200 60 L280 120" stroke="#555" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M40 150 L120 60 L200 60 L280 120" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <polygon points="110,75 130,55 150,75" fill="#f1c40f" opacity=".7"/>
  <text x="105" y="50" fill="#fff" font-size="9">Eau Rouge</text>
  <text x="185" y="50" fill="#fff" font-size="9">Raidillon</text>
  <line x1="120" y1="60" x2="120" y2="100" stroke="#e10600" stroke-width="2"/>
  <text x="125" y="90" fill="#e10600" font-size="9">salita</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">La pista sale bruscamente dopo la curva.</text>
 </svg>`,
 text:"A Spa, Eau Rouge e Raidillon formano una curva in salita molto ripida. La macchina affronta la curva in pieno, poi sale. Il pilota non vede l'uscita: guida a memoria. Il carico aerodinamico aumenta in salita e la macchina si schiaccia sull'asfalto.",
 curiosity:"Il nome Eau Rouge viene dal ruscello rosso che passa sotto il circuito.",
 quiz:{question:"Perché Eau Rouge è considerata una curva difficile?", options:["Perché è molto stretta","Perché il pilota non vede l'uscita in salita","Perché è bagnata sempre"," Perché è lenta"], answer:1}
},
{
 id:"austin-cota",
 title:"Curve sopraelevate di Austin",
 circuit:"Circuit of the Americas (USA)",
 type:"Banking",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <circle cx="90" cy="90" r="55" stroke="#555" stroke-width="14" fill="none"/>
  <circle cx="90" cy="90" r="55" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <path d="M90 35 A55 55 0 0 1 145 90" stroke="#f1c40f" stroke-width="3" fill="none"/>
  <text x="100" y="60" fill="#fff" font-size="9">curva 1 sopraelevata</text>
  <path d="M160 120 L290 120" stroke="#555" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M160 120 L290 120" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <text x="195" y="110" fill="#fff" font-size="9">rettilineo</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">La curva 1 è in salita e sopraelevata, facilita i sorpassi.</text>
 </svg>`,
 text:"Ad Austin la curva 1 è in forte salita e leggermente sopraelevata. Questo permette di frenare tardi e attaccare. Inoltre le curve 16-18 sono ispirate alla sequenza veloce di Silverstone e Suzuka. Il layout è pensato per i sorpassi.",
 curiosity:"Il circuito è stato disegnato anche per le moto, con curve ampie e vie di fuga grandi.",
 quiz:{question:"Perché la curva 1 di Austin è considerata favorevole ai sorpassi?", options:["È molto stretta","È in salita e sopraelevata","È bagnata","È lenta"], answer:1}
},
{
 id:"monza-wall",
 title:"Il muro dei campioni",
 circuit:"Monza (Italia)",
 type:"Infrastruttura",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <rect x="0" y="120" width="320" height="60" fill="#2a2f40"/>
  <rect x="60" y="100" width="200" height="20" fill="#888"/>
  <rect x="60" y="70" width="200" height="30" fill="#c0392b"/>
  <text x="70" y="90" fill="#fff" font-size="11">MURO DEI CAMPIONI</text>
  <circle cx="90" cy="60" r="8" fill="#f1c40f"/>
  <circle cx="130" cy="60" r="8" fill="#f1c40f"/>
  <circle cx="170" cy="60" r="8" fill="#f1c40f"/>
  <circle cx="210" cy="60" r="8" fill="#f1c40f"/>
  <text x="80" y="45" fill="#fff" font-size="9">nomi dei campioni</text>
  <path d="M30 120 L40 90 L50 120" stroke="#e10600" stroke-width="2" fill="none"/>
  <text x="20" y="170" fill="#9aa3b8" font-size="9">Il muro segna la fine del rettilineo principale.</text>
 </svg>`,
 text:"A Monza, dopo il rettilineo principale, c'è il 'muro dei campioni' con i nomi dei piloti che hanno vinto qui. È un punto di frenata durissima: si passa da oltre 350 km/h a circa 70 km/h per la prima chicane. Il muro è un simbodo storico e un punto di riferimento per il pubblico.",
 curiosity:"Monza è uno dei circuiti più veloci del calendario, con molte sezioni in pieno.",
 quiz:{question:"Cosa c'è di speciale nel muro dei campioni a Monza?", options:["È un muro di protezione morbido","Porta i nomi dei vincitori di Monza","È il punto più lento"," È fatto di gomma"], answer:1}
},
{
 id:"abudhabi-pit",
 title:"Pit lane sotto la pista",
 circuit:"Abu Dhabi (Yas Marina)",
 type:"Infrastruttura",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <path d="M40 60 L280 60" stroke="#555" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="M40 60 L280 60" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <text x="120" y="50" fill="#fff" font-size="10">pista principale</text>
  <rect x="80" y="110" width="160" height="18" fill="#2ecc71" opacity=".7"/>
  <text x="110" y="124" fill="#fff" font-size="10">pit lane</text>
  <path d="M100 70 L100 108" stroke="#f1c40f" stroke-width="2" fill="none"/>
  <path d="M220 70 L220 108" stroke="#f1c40f" stroke-width="2" fill="none"/>
  <text x="95" y="95" fill="#f1c40f" font-size="9">tunnel</text>
  <text x="215" y="95" fill="#f1c40f" font-size="9">tunnel</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">La pit lane passa sotto la pista tramite due tunnel.</text>
 </svg>`,
 text:"A Yas Marina la pit lane passa sotto la pista principale attraverso due tunnel. Questo layout insolito fa sì che le macchine in pit lane non incrocino quelle in pista. Il circuito è anche l'unico che finisce al tramonto e corre di notte con luci artificiali.",
 curiosity:"La gara di Abu Dhabi conclude spesso la stagione e finisce sotto le luci.",
 quiz:{question:"Perché la pit lane di Abu Dhabi è speciale?", options:["È la più corta","Passa sotto la pista con due tunnel","È in salita","È tutta in curva"], answer:1}
},
{
 id:"monaco-tunnel",
 title:"Il tunnel di Monaco",
 circuit:"Monte Carlo (Monaco)",
 type:"Layout",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <rect x="0" y="0" width="320" height="180" fill="#1a1a2e"/>
  <path d="M40 90 L120 90" stroke="#555" stroke-width="16" fill="none" stroke-linecap="round"/>
  <rect x="120" y="72" width="90" height="36" fill="#333" stroke="#888" stroke-width="2" rx="4"/>
  <text x="145" y="95" fill="#fff" font-size="10">TUNNEL</text>
  <path d="M210 90 L290 90" stroke="#555" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="M40 90 L290 90" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <circle cx="100" cy="90" r="6" fill="#f1c40f"/>
  <circle cx="230" cy="90" r="6" fill="#f1c40f"/>
  <text x="85" y="75" fill="#fff" font-size="9">luce</text>
  <text x="215" y="75" fill="#fff" font-size="9">ombra</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">Dentro il tunnel la luce cambia bruscamente.</text>
 </svg>`,
 text:"Il circuito di Monaco passa sotto un tunnel. Entrando e uscendo, la luce cambia in un attimo. Gli occhi del pilota devono adattarsi in fretta. Dentro il tunnel l'aria è diversa e il rumore è amplificato. È uno dei punti più tecnici del tracciato.",
 curiosity:"Monaco è il circuito cittadino più famoso e uno dei più lenti del calendario.",
 quiz:{question:"Perché il tunnel di Monaco è difficile per i piloti?", options:["Perché è stretto","Perché la luce cambia bruscamente","Perché è in salita","Perché è bagnato"], answer:1}
},
{
 id:"grounds-effect",
 title:"Effetto suolo e cordoli rumorosi",
 circuit:"Vari circuiti",
 type:"Aerodinamica",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <path d="M40 120 L280 120" stroke="#555" stroke-width="20" fill="none" stroke-linecap="round"/>
  <path d="M40 120 L280 120" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <g transform="translate(120,80)">
    <rect x="0" y="0" width="80" height="12" fill="#aaa" rx="2"/>
    <path d="M0 12 Q40 30 80 12" stroke="#2ecc71" stroke-width="2" fill="none"/>
    <text x="5" y="-5" fill="#fff" font-size="9">macchina</text>
    <text x="5" y="38" fill="#2ecc71" font-size="9">effetto suolo</text>
  </g>
  <rect x="200" y="118" width="30" height="6" fill="#f1c40f"/>
  <text x="195" y="110" fill="#f1c40f" font-size="9">cordolo</text>
  <path d="M215 124 L215 140" stroke="#e10600" stroke-width="2"/>
  <text x="220" y="140" fill="#e10600" font-size="9">rumore</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">L'aria sotto la macchina la schiaccia a terra.</text>
 </svg>`,
 text:"L'effetto suolo usa l'aria sotto la macchina per crearvi una zona di bassa pressione. Questo la schiaccia a terra e la rende più veloce in curva. I cordoli rumorosi, invece, hanno strisce che vibrano e fanno rumore quando la macchina esce di pista, avvisando il pilota.",
 curiosity:"I cordoli rumorosi sono studiati per non danneggiare la macchina ma per essere chiaramente avvertibili.",
 quiz:{question:"A cosa servono i cordoli rumorosi?", options:["A rallentare la macchina","A avvisare il pilota che è uscito di pista"," A decorare la pista"," A raffreddare i pneumatici"], answer:1}
},
{
 id:"bahrain-sand",
 title:"La sabbia di Bahrain",
 circuit:"Bahrain (Sakhir)",
 type:"Vie di fuga",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <path d="M40 100 L280 100" stroke="#555" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="M40 100 L280 100" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <rect x="100" y="118" width="140" height="40" fill="#c2a36b" opacity=".8"/>
  <text x="130" y="142" fill="#000" font-size="10">sabbia</text>
  <circle cx="60" cy="40" r="18" fill="#f1c40f" opacity=".6"/>
  <text x="50" y="44" fill="#000" font-size="9">sole</text>
  <path d="M260 30 L280 45 L260 60" stroke="#9aa3b8" stroke-width="2" fill="none"/>
  <text x="230" y="30" fill="#9aa3b8" font-size="9">vento</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">La sabbia può finire in pista e cambiare l'aderenza.</text>
 </svg>`,
 text:"Bahrain è nel deserto. Il vento porta sabbia sulla pista, che cambia l'aderenza e rende le prove libere difficili. Le vie di fuga sono spesso di asfalto, non di ghiaia, perché la sabbia si accumulerebbe. Il caldo e il vento rendono la gara dura per i motori.",
 curiosity:"La gara si corre al tramonto e finisce di notte, con le luci artificiali.",
 quiz:{question:"Perché a Bahrain l'aderenza può cambiare durante il weekend?", options:["Per la pioggia","Per la sabbia portata dal vento","Per il freddo","Per le gomme dure"], answer:1}
},
{
 id:"melbourne-park",
 title:"Pista semipermanente di Melbourne",
 circuit:"Melbourne (Albert Park)",
 type:"Layout",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <ellipse cx="160" cy="90" rx="110" ry="60" stroke="#2ecc71" stroke-width="3" fill="none" opacity=".6"/>
  <text x="120" y="35" fill="#2ecc71" font-size="9">lago Albert Park</text>
  <path d="M60 90 Q100 40 160 50 Q220 40 260 90 Q220 140 160 130 Q100 140 60 90" stroke="#555" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M60 90 Q100 40 160 50 Q220 40 260 90 Q220 140 160 130 Q100 140 60 90" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <rect x="20" y="150" width="80" height="18" fill="#888"/>
  <text x="25" y="163" fill="#fff" font-size="9">box temporanei</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">La pista è montata in un parco pubblico.</text>
 </svg>`,
 text:"Melbourne non è un circuito fisso: è una pista semipermanente dentro il parco Albert Park. Le strade pubbliche vengono chiuse e trasformate in pista per il weekend di gara. I box sono strutture temporanee. Il resto dell'anno il parco è aperto ai cittadini.",
 curiosity:"La gara australiana apre spesso la stagione di Formula 1.",
 quiz:{question:"Perché Melbourne è chiamata pista semipermanente?", options:["Perché è di ghiaccio","Perché è montata in un parco pubblico per il weekend"," Perché è sotterranea"," Perché è sul mare"], answer:1}
},
{
 id:"singapore-night",
 title:"Il tracciato di Singapore di notte",
 circuit:"Singapore (Marina Bay)",
 type:"Notturna",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#05070d"/>
  <path d="M40 90 L120 90 L120 130 L200 130 L200 60 L280 60" stroke="#555" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M40 90 L120 90 L120 130 L200 130 L200 60 L280 60" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <circle cx="80" cy="40" r="6" fill="#f1c40f"/>
  <circle cx="160" cy="40" r="6" fill="#f1c40f"/>
  <circle cx="240" cy="40" r="6" fill="#f1c40f"/>
  <text x="70" y="30" fill="#f1c40f" font-size="9">luci</text>
  <rect x="150" y="145" width="90" height="14" fill="#1e90ff" opacity=".6"/>
  <text x="155" y="156" fill="#fff" font-size="9">baia illuminata</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">Gara notturna con migliaia di luci.</text>
 </svg>`,
 text:"Singapore è la prima gara notturna della Formula 1. Si corre sotto migliaia di luci artificiali, per il fuso orario europeo e per evitare il caldo del giorno. Il tracciato è cittadino, con muri vicini. Il caldo e l'umidità rendono la gara fisicamente dura.",
 curiosity:"I piloti perdono fino a 3 kg di peso per il sudore durante la gara.",
 quiz:{question:"Perché Singapore si corre di notte?", options:["Per il fuso orario e per evitare il caldo","Per la pioggia","Per le luci decorative"," Per la bassa marea"], answer:0}
},
{
 id:"zandvoort-banking",
 title:"Il banking di Zandvoort",
 circuit:"Zandvoort (Olanda)",
 type:"Banking",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <path d="M40 140 L120 60" stroke="#555" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="M40 140 L120 60" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <path d="M140 140 Q200 60 280 90" stroke="#555" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="M140 140 Q200 60 280 90" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <path d="M120 60 L140 140" stroke="#f1c40f" stroke-width="2" fill="none"/>
  <text x="100" y="55" fill="#fff" font-size="9">curva 3 banking</text>
  <text x="200" y="55" fill="#fff" font-size="9">curva 14 banking</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">Le curve sopraelevate permettono traiettorie diverse.</text>
 </svg>`,
 text:"A Zandvoort le curve 3 e 14 sono sopraelevate di circa 18 gradi. Questo banking permette ai piloti di prendere la curva in più modi e facilita i sorpassi. Il circuito è stretto e vecchio stile, con dune di sabbia intorno.",
 curiosity:"Il circuito è tornato in calendario nel 2021 dopo una lunga assenza.",
 quiz:{question:"A cosa serve il banking a Zandvoort?", options:["A rallentare","A permettere più traiettorie e sorpassi"," A raffreddare"," A decorare"], answer:1}
},
{
 id:"baku-straight",
 title:"Il rettilineo di Baku",
 circuit:"Baku (Azerbaijan)",
 type:"Layout",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <path d="M40 90 L280 90" stroke="#555" stroke-width="18" fill="none" stroke-linecap="round"/>
  <path d="M40 90 L280 90" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="10 6"/>
  <text x="120" y="80" fill="#fff" font-size="11">rettilineo 2 km</text>
  <rect x="40" y="40" width="60" height="30" fill="#c0392b" opacity=".6"/>
  <text x="45" y="60" fill="#fff" font-size="9">castello</text>
  <path d="M260 110 L280 90 L260 70" stroke="#2ecc71" stroke-width="2" fill="none"/>
  <text x="230" y="125" fill="#2ecc71" font-size="9">curva stretta</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">Lungo rettilineo tra muri stretti.</text>
 </svg>`,
 text:"Baku ha uno dei rettilinei più lunghi della Formula 1, circa 2 km, con velocità oltre 350 km/h, ma anche curve strette tra muri antichi. Questo mix rende la gara imprevedibile: si può sorpassare in rettilineo ma basta un errore in curva per finire nel muro.",
 curiosity:"Il circuito passa vicino alle mura della città vecchia, patrimonio UNESCO.",
 quiz:{question:"Perché Baku è considerato imprevedibile?", options:["Per il meteo"," Per il mix di rettilineo lunghissimo e curve strette tra muri"," Per la sabbia"," Per l'altitudine"], answer:1}
},
{
 id:"mexico-altitude",
 title:"La quota di Città del Messico",
 circuit:"Città del Messico (Hermanos Rodriguez)",
 type:"Altitudine e clima",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <path d="M20 150 L80 120 L140 100 L200 80 L260 60 L300 50" stroke="#555" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M20 150 L80 120 L140 100 L200 80 L260 60 L300 50" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <text x="180" y="70" fill="#fff" font-size="10">2240 m s.l.m.</text>
  <circle cx="60" cy="40" r="20" fill="#f1c40f" opacity=".5"/>
  <text x="50" y="44" fill="#000" font-size="9">aria rarefatta</text>
  <rect x="230" y="120" width="70" height="30" fill="#888" opacity=".7"/>
  <text x="235" y="140" fill="#fff" font-size="9">stadio</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">Aria rarefatta riduce carico e raffreddamento.</text>
 </svg>`,
 text:"Il circuito di Città del Messico è a circa 2240 metri di altitudine. L'aria è rarefatta: i motori producono meno potenza e il raffreddamento è più difficile. Anche l'aerodinamica funziona meno. Per questo si usano alettoni con più carico del solito.",
 curiosity:"Il tracciato passa dentro lo stadio Foro Sol, con il pubblico vicinissimo.",
 quiz:{question:"Perché a Città del Messico si usano alettoni con più carico?", options:["Per il freddo"," Per l'altitudine e aria rarefatta"," Per la pioggia"," Per il vento"], answer:1}
},
{
 id:"interlagos-rain",
 title:"La pioggia di Interlagos",
 circuit:"Interlagos (Brasile)",
 type:"Altitudine e clima",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <path d="M40 140 L120 70 L200 70 L280 110" stroke="#555" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M40 140 L120 70 L200 70 L280 110" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
  <g fill="#1e90ff" opacity=".7">
    <line x1="60" y1="20" x2="55" y2="40" stroke="#1e90ff" stroke-width="2"/>
    <line x1="90" y1="15" x2="85" y2="35" stroke="#1e90ff" stroke-width="2"/>
    <line x1="120" y1="25" x2="115" y2="45" stroke="#1e90ff" stroke-width="2"/>
    <line x1="150" y1="10" x2="145" y2="30" stroke="#1e90ff" stroke-width="2"/>
    <line x1="180" y1="22" x2="175" y2="42" stroke="#1e90ff" stroke-width="2"/>
    <line x1="210" y1="18" x2="205" y2="38" stroke="#1e90ff" stroke-width="2"/>
  </g>
  <text x="100" y="60" fill="#fff" font-size="9">curva 1 in salita</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">Pioggia improvvisa e curva 1 in salita.</text>
 </svg>`,
 text:"Interlagos è famoso per il meteo imprevedibile: può piovere in pochi minuti. La curva 1 è in salita e spesso si allaga. Il tracciato è corto e vecchio stile, con molte curve in salita e discesa. La gara brasiliana è spesso decisiva per il campionato.",
 curiosity:"Il circuito è uno dei pochi a girare in senso antiorario.",
 quiz:{question:"Perché Interlagos è considerato imprevedibile?", options:["Per la neve"," Per la pioggia improvvisa"," Per il caldo"," Per la sabbia"], answer:1}
},
{
 id:"monaco-wall-close",
 title:"Muri vicini a Monaco",
 circuit:"Monte Carlo (Monaco)",
 type:"Layout",
 svg:`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#0a0c12"/>
  <rect x="60" y="70" width="200" height="40" fill="#555"/>
  <rect x="60" y="70" width="200" height="40" stroke="#fff" stroke-width="2" fill="none"/>
  <rect x="40" y="60" width="20" height="60" fill="#c0392b"/>
  <rect x="260" y="60" width="20" height="60" fill="#c0392b"/>
  <text x="120" y="95" fill="#fff" font-size="10">pista stretta</text>
  <text x="45" y="55" fill="#fff" font-size="9">muro</text>
  <text x="265" y="55" fill="#fff" font-size="9">muro</text>
  <text x="30" y="170" fill="#9aa3b8" font-size="9">A Monaco i muri sono vicinissimi alla pista.</text>
 </svg>`,
 text:"A Monaco le barriere sono a pochi centimetri dalla pista. Non c'è via di fuga: un errore finisce nel muro. Questo rende la gara unica: sorpassare è quasi impossibile e la concentrazione deve essere totale per tutte le 78 tornate.",
 curiosity:"La gara di Monaco è la più prestigiosa del calendario.",
 quiz:{question:"Perché sorpassare a Monaco è difficile?", options:["Perché la pista è larga"," Perché i muri sono vicinissimi e non c'è via di fuga"," Perché è tutta in salita"," Perché è notturna"], answer:1}
}
];

const MAPS = [
{
 name:"Monza",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M40 130 L40 40 L120 40 L120 80 L200 80 L200 130 L40 130" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M40 130 L40 40 L120 40 L120 80 L200 80 L200 130 L40 130" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="45" y="35" fill="#9aa3b8" font-size="9">Monza</text>
 </svg>`
},
{
 name:"Spa",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M30 130 L60 60 L140 60 L170 90 L220 90 L230 130 L30 130" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M30 130 L60 60 L140 60 L170 90 L220 90 L230 130 L30 130" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="50" y="55" fill="#9aa3b8" font-size="9">Spa</text>
 </svg>`
},
{
 name:"Monaco",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M40 120 L40 40 L120 40 L120 80 L200 80 L200 120 L40 120" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M40 120 L40 40 L120 40 L120 80 L200 80 L200 120 L40 120" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="45" y="35" fill="#9aa3b8" font-size="9">Monaco</text>
 </svg>`
},
{
 name:"Zandvoort",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M30 130 Q80 40 130 80 Q180 40 230 130" stroke="#555" stroke-width="10" fill="none"/>
  <path d="M30 130 Q80 40 130 80 Q180 40 230 130" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="100" y="35" fill="#9aa3b8" font-size="9">Zandvoort</text>
 </svg>`
},
{
 name:"Baku",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M30 80 L230 80 L230 130 L80 130 L80 100 L30 100 L30 80" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M30 80 L230 80 L230 130 L80 130 L80 100 L30 100 L30 80" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="110" y="70" fill="#9aa3b8" font-size="9">Baku</text>
 </svg>`
},
{
 name:"Singapore",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M30 50 L120 50 L120 110 L200 110 L200 80 L230 80" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M30 50 L120 50 L120 110 L200 110 L200 80 L230 80" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="100" y="45" fill="#9aa3b8" font-size="9">Singapore</text>
 </svg>`
},
{
 name:"Interlagos",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M30 130 L80 60 L160 60 L200 100 L230 130 L30 130" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M30 130 L80 60 L160 60 L200 100 L230 130 L30 130" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="90" y="55" fill="#9aa3b8" font-size="9">Interlagos</text>
 </svg>`
},
{
 name:"Città del Messico",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M30 130 L30 40 L180 40 L180 90 L230 90 L230 130 L30 130" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M30 130 L30 40 L180 40 L180 90 L230 90 L230 130 L30 130" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="80" y="35" fill="#9aa3b8" font-size="9">Città del Messico</text>
 </svg>`
},
{
 name:"Abu Dhabi",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M30 50 L230 50 L230 110 L160 110 L160 140 L100 140 L100 110 L30 110 L30 50" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M30 50 L230 50 L230 110 L160 110 L160 140 L100 140 L100 110 L30 110 L30 50" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="90" y="45" fill="#9aa3b8" font-size="9">Abu Dhabi</text>
 </svg>`
},
{
 name:"Austin",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M30 130 L30 60 L120 30 L200 60 L230 130 L30 130" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M30 130 L30 60 L120 30 L200 60 L230 130 L30 130" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="100" y="25" fill="#9aa3b8" font-size="9">Austin</text>
 </svg>`
},
{
 name:"Melbourne",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <ellipse cx="130" cy="80" rx="90" ry="50" stroke="#2ecc71" stroke-width="2" fill="none" opacity=".5"/>
  <path d="M50 80 Q90 40 130 50 Q170 40 210 80 Q170 120 130 110 Q90 120 50 80" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M50 80 Q90 40 130 50 Q170 40 210 80 Q170 120 130 110 Q90 120 50 80" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="90" y="35" fill="#9aa3b8" font-size="9">Melbourne</text>
 </svg>`
},
{
 name:"Paul Ricard",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M30 130 L30 40 L230 40 L230 130 L30 130" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M30 130 L30 40 L230 40 L230 130 L30 130" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="90" y="35" fill="#9aa3b8" font-size="9">Paul Ricard</text>
 </svg>`
},
{
 name:"Bahrain",
 svg:`<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="160" fill="#0a0c12"/>
  <path d="M30 130 L80 50 L180 50 L230 130 L30 130" stroke="#555" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M30 130 L80 50 L180 50 L230 130 L30 130" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="100" y="45" fill="#9aa3b8" font-size="9">Bahrain</text>
 </svg>`
}
];
