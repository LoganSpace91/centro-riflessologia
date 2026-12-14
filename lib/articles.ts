export type Article = {
  slug: string
  title: string
  /** Meta description e sottotitolo in hero. */
  description: string
  keywords: string[]
  /** Data di pubblicazione ISO (YYYY-MM-DD). */
  date: string
  image: string
  /** Slug del servizio collegato: l'articolo appare anche nella sua pagina. */
  service?: string
  intro: string
  sections: { heading: string; paragraphs: string[]; list?: string[] }[]
}

/** Più recenti per primi. Per aggiungere un articolo basta un nuovo oggetto qui. */
export const ARTICLES: Article[] = [
  {
    slug: 'stress-natalizio',
    title: 'Stress natalizio: come arrivare alle feste senza esaurirsi',
    description:
      'Regali, cene, conti, parenti e lavoro da chiudere: perché a dicembre ci sentiamo più stanchi e tesi, e piccoli gesti pratici per vivere le feste con più calma, anche quando sono un periodo difficile.',
    keywords: [
      'stress natalizio',
      'stress feste di Natale',
      'come sopravvivere al Natale',
      'malinconia a Natale',
      'rilassarsi durante le feste',
      'massaggio San Bonifacio',
    ],
    date: '2026-12-14',
    image: '/images/natale-relax.jpg',
    service: 'stone-massage',
    intro:
      'Dicembre dovrebbe essere il mese più sereno dell’anno, eppure per molti è il più faticoso: la lista dei regali, il lavoro da chiudere prima delle ferie, le cene una dopo l’altra, i conti, le aspettative di tutti. Arriviamo alla vigilia già stanchi e a gennaio ci chiediamo dove siano finite le feste. Non deve per forza andare così.',
    sections: [
      {
        heading: 'Perché a dicembre siamo più stanchi',
        paragraphs: [
          'Lo stress natalizio non nasce da una cosa sola, ma da tante piccole cose che si sommano proprio nel periodo in cui avremmo più bisogno di riposo:',
        ],
        list: [
          'Le giornate corte e il freddo, che già di loro ci tolgono energia.',
          'Il lavoro da chiudere entro fine anno, spesso con scadenze tutte insieme.',
          'Regali, spese e organizzazione: tante decisioni piccole che stancano la mente.',
          'Cene, pranzi e auguri in serie, con meno sonno e pasti più pesanti.',
          'L’idea che tutto debba essere perfetto: la casa, la tavola, l’atmosfera, l’umore.',
        ],
      },
      {
        heading: 'I segnali da non ignorare',
        paragraphs: [
          'Il corpo di solito ci avvisa prima della testa. Se in questi giorni ti riconosci in qualcuno di questi segnali, è il momento di rallentare un po’:',
        ],
        list: [
          'Spalle e collo rigidi, mascella serrata, mal di testa a fine giornata.',
          'Sonno leggero o difficoltà ad addormentarsi con la lista delle cose da fare in testa.',
          'Irritabilità per piccole cose, poca pazienza con chi ti sta vicino.',
          'Stanchezza che non passa, voglia di dolci e caffè per tirare avanti.',
        ],
      },
      {
        heading: 'Sette gesti pratici per vivere meglio le feste',
        paragraphs: ['Non serve rivoluzionare il Natale. Bastano alcune scelte semplici, decise prima che sia il calendario a decidere per te:'],
        list: [
          'Scrivi tutto su un foglio e scegli cosa togliere: non ogni invito va accettato, non ogni tradizione va rispettata alla lettera.',
          'Fissa un budget per i regali e rispettalo: meno pensieri a gennaio.',
          'Dividi i compiti: chi cucina, chi apparecchia, chi sparecchia. Il Natale è di tutti, anche la fatica.',
          'Proteggi il sonno: almeno qualche sera a letto presto, anche in mezzo alle feste.',
          'Tra un pranzo e l’altro, una camminata all’aria aperta e pasti più leggeri.',
          'Ritagliati ogni giorno dieci minuti solo per te, senza telefono: un tè caldo, una doccia lunga, qualche respiro lento.',
          'Lascia andare la perfezione: le feste che ricordiamo non sono quelle impeccabili, ma quelle in cui eravamo presenti.',
        ],
      },
      {
        heading: 'Quando le feste non sono un periodo felice',
        paragraphs: [
          'Non per tutti il Natale è gioia. C’è chi lo vive con la mancanza di qualcuno, chi è solo, chi sta attraversando un momento difficile e sente ancora di più il contrasto con le luci e gli auguri. Un po’ di malinconia in questo periodo è più comune di quanto si pensi, e non c’è niente di sbagliato.',
          'Concediti di vivere le feste a modo tuo, anche più in piccolo, e cerca la compagnia delle persone con cui stai bene davvero. Se la tristezza è forte, dura da settimane o ti toglie la voglia di fare le cose di sempre, parlane con il tuo medico o con uno psicologo: chiedere aiuto è un gesto di cura, non di debolezza.',
        ],
      },
      {
        heading: 'Un’ora di calore tutta per te',
        paragraphs: [
          'In mezzo alla corsa di dicembre, fermarsi un’ora può sembrare un lusso. In realtà è spesso quello che ci permette di arrivare alle feste con più energia e meno tensione addosso.',
          'Lo stone massage, con il calore delle pietre che scioglie spalle e schiena, è un trattamento particolarmente adatto ai mesi freddi; la riflessologia plantare aiuta a rallentare e a lasciare andare i pensieri. Non sono una soluzione allo stress, ma possono essere il tuo modo di dire “adesso tocca a me”, prima o dopo le feste.',
        ],
      },
    ],
  },
  {
    slug: 'riflessologia-plantare-benefici-controindicazioni',
    title: 'Riflessologia plantare: benefici, controindicazioni e a cosa serve davvero',
    description:
      'A cosa serve la riflessologia plantare, quali benefici puoi aspettarti, quando è meglio rimandarla e cosa succede durante e dopo una seduta. Una guida chiara, senza promesse miracolose.',
    keywords: [
      'riflessologia plantare benefici',
      'riflessologia plantare controindicazioni',
      'riflessologia plantare a cosa serve',
      'riflessologia plantare fa male',
      'riflessologia plantare prima volta',
      'riflessologia plantare San Bonifacio',
    ],
    date: '2026-12-07',
    image: '/images/riflessologia-piede-mani.jpg',
    service: 'massaggio-riflessologia-corpo',
    intro:
      'Chi si avvicina alla riflessologia plantare per la prima volta di solito ha tre domande: a cosa serve, cosa si sente e se ci sono casi in cui è meglio non farla. In rete si trova di tutto, da chi la presenta come una cura per ogni disturbo a chi la liquida come inutile. Proviamo a fare chiarezza, con onestà.',
    sections: [
      {
        heading: 'Che cos’è la riflessologia plantare',
        paragraphs: [
          'È una tecnica manuale che lavora sui piedi con pressioni mirate, eseguite soprattutto con il pollice e le dita. Si basa sull’idea che sul piede si possa leggere una mappa dell’intero corpo: ogni zona del piede corrisponde, per riflesso, a un organo o a una parte del corpo.',
          'Non è un massaggio estetico e non è un trattamento medico. È una pratica di benessere: lo scopo è favorire un rilassamento profondo e aiutare la persona a ritrovare il proprio equilibrio.',
        ],
      },
      {
        heading: 'A cosa serve: i benefici che si possono aspettare',
        paragraphs: [
          'Il beneficio più riferito da chi la prova è anche il più semplice: un rilassamento profondo, spesso più intenso di quanto ci si aspetti da un trattamento “solo ai piedi”. Molte persone descrivono anche:',
        ],
        list: [
          'Una sensazione di leggerezza e di calore, soprattutto a gambe e piedi.',
          'Mente più calma e respiro più lento, già durante la seduta.',
          'Un riposo migliore nelle notti successive.',
          'Meno tensione accumulata nei periodi di stress o di stanchezza.',
          'Un momento tutto per sé, in cui il corpo smette di “fare” e può ascoltarsi.',
        ],
      },
      {
        heading: 'Cosa dice la ricerca',
        paragraphs: [
          'È giusto essere onesti: gli studi sulla riflessologia sono ancora pochi e spesso piccoli. Alcuni osservano effetti positivi su ansia, stress percepito e qualità della vita, soprattutto in gravidanza; le revisioni più rigorose però concludono che le prove non sono ancora solide abbastanza da trarre conclusioni certe.',
          'Per questo non troverai qui promesse di guarigione. La riflessologia plantare non cura malattie e non sostituisce visite, esami o terapie. Può affiancarli come momento di rilassamento e di cura di sé, ed è così che la proponiamo in studio.',
        ],
      },
      {
        heading: 'Controindicazioni: quando è meglio rimandare',
        paragraphs: [
          'La riflessologia plantare è una pratica dolce, ma ci sono situazioni in cui è meglio aspettare o non farla affatto:',
        ],
        list: [
          'Trombosi, flebite o sospetto di coaguli nelle gambe.',
          'Febbre, influenza o infezioni in corso.',
          'Ferite, fratture, distorsioni recenti o infiammazioni a piede e caviglia.',
          'Micosi, verruche o altre infezioni della pelle del piede.',
          'Un attacco di gotta in corso.',
          'Interventi chirurgici recenti, finché il medico non dà il via libera.',
        ],
      },
      {
        heading: 'Quando parlarne prima con il medico',
        paragraphs: [
          'In altri casi la riflessologia si può fare, ma con qualche attenzione in più e dopo averne parlato con chi ti segue:',
        ],
        list: [
          'Gravidanza, soprattutto nei primi mesi: si usano manualità adattate e si concorda il momento con ginecologo o ostetrica.',
          'Diabete, in particolare se c’è ridotta sensibilità o cattiva circolazione ai piedi.',
          'Malattie del cuore o pressione non controllata.',
          'Terapie oncologiche in corso.',
          'Qualsiasi condizione per cui stai seguendo una cura e hai un dubbio.',
        ],
      },
      {
        heading: 'Fa male? Cosa si sente durante la seduta',
        paragraphs: [
          'No, non deve fare male. La pressione viene adattata alla persona: alcuni punti possono risultare più sensibili di altri, ed è una sensazione che di solito si attenua mentre il trattamento procede. Se qualcosa dà fastidio basta dirlo, e la pressione si alleggerisce.',
          'Si sta sdraiati e vestiti, si tolgono solo scarpe e calze. Molte persone si addormentano: è un buon segno, vuol dire che il corpo si sta lasciando andare.',
        ],
      },
      {
        heading: 'Dopo il trattamento',
        paragraphs: [
          'Nelle ore successive alcune persone si sentono molto rilassate, a volte un po’ assonnate; altre notano di dover andare in bagno più spesso o di avere più sete. Sono sensazioni passeggere. Il consiglio è semplice: bere acqua, evitare impegni pesanti subito dopo e, se puoi, concederti una serata tranquilla.',
        ],
      },
      {
        heading: 'Ogni quanto farla',
        paragraphs: [
          'Non c’è una regola uguale per tutti. Chi la sceglie per staccare dallo stress spesso si trova bene con una seduta ogni due o tre settimane, altri preferiscono un appuntamento al mese o nei cambi di stagione. Ne parliamo insieme al primo incontro, in base a come stai e a cosa cerchi.',
        ],
      },
    ],
  },
  {
    slug: 'inverno-elemento-acqua',
    title: 'Inverno ed elemento Acqua: perché d’inverno abbiamo bisogno di rallentare',
    description:
      'Nella tradizione dei cinque elementi l’inverno è la stagione dell’Acqua: riposo, riserva di energia e ascolto delle paure. Cosa significa e come vivere meglio i mesi freddi.',
    keywords: [
      'elemento acqua',
      'cinque elementi medicina cinese',
      'inverno medicina tradizionale cinese',
      'stanchezza invernale',
      'oli essenziali inverno',
      'riflessologia plantare inverno',
      'riflessologia San Bonifacio',
    ],
    date: '2026-11-29',
    image: '/images/inverno-elemento-acqua.jpg',
    service: 'massaggio-riflessologia-corpo',
    intro:
      'Le giornate si accorciano, il freddo entra nelle ossa e la voglia di uscire la sera cala. Spesso lo viviamo come un problema da combattere, con più caffè e più impegni. La tradizione dei cinque elementi propone un altro sguardo: l’inverno è la stagione dell’Acqua, e chiede di rallentare per ricaricarsi.',
    sections: [
      {
        heading: 'I cinque elementi in breve',
        paragraphs: [
          'La tradizione cinese legge la natura e le persone attraverso cinque elementi: Legno, Fuoco, Terra, Metallo e Acqua. Ognuno corrisponde a una stagione, a un tipo di energia e a un’emozione. Non sono compartimenti rigidi, ma movimenti che si alimentano a vicenda, come le stagioni che si susseguono.',
        ],
        list: [
          'Legno: la primavera, la forza che spinge al cambiamento, la rabbia e il coraggio.',
          'Fuoco: l’estate, l’entusiasmo, la gioia e la parola.',
          'Terra: la fine dell’estate, il nutrimento, la riflessione e la preoccupazione.',
          'Metallo: l’autunno, il respiro, il lasciar andare e la tristezza.',
          'Acqua: l’inverno, la riserva di energia, la volontà e la paura.',
        ],
      },
      {
        heading: 'L’Acqua, l’elemento dell’inverno',
        paragraphs: [
          'In natura l’inverno è il momento in cui tutto si ritira: i semi riposano sotto terra, gli alberi rallentano la linfa, gli animali vanno in letargo. Non è un tempo vuoto: è il tempo in cui si accumula l’energia che servirà alla primavera.',
          'L’Acqua rappresenta proprio questa energia di riserva. Nella lettura tradizionale è legata a reni e vescica, alle articolazioni e alla libertà di movimento. Il suo sentimento è la paura, che nella sua forma sana diventa prudenza; il suo lato forte è la volontà. Un’immagine della tradizione lo riassume bene: nella vescica c’è il chiaro obiettivo, nei reni la voglia di raggiungerlo.',
        ],
      },
      {
        heading: 'Quando l’Acqua è in affanno: i segnali di tutti i giorni',
        paragraphs: [
          'Secondo questa lettura, quando consumiamo più energia di quanta ne recuperiamo l’Acqua si svuota. Nella vita di tutti i giorni può tradursi in sensazioni che in inverno conosciamo bene:',
        ],
        list: [
          'Una stanchezza che non passa nemmeno dopo il fine settimana.',
          'Mani e piedi sempre freddi, schiena e articolazioni più rigide.',
          'Preoccupazioni e paure che sembrano più grandi del solito.',
          'Fatica a fermarsi, anche quando il corpo lo chiede.',
        ],
      },
      {
        heading: 'Come ascoltare l’Acqua in inverno',
        paragraphs: ['Non servono grandi cambiamenti. Piccole attenzioni, ripetute ogni giorno, aiutano a rispettare il ritmo della stagione:'],
        list: [
          'Andare a dormire un po’ prima: in inverno il riposo vale doppio.',
          'Tenere al caldo piedi e zona lombare, con calze di lana e una coperta sulla schiena.',
          'Preferire cibi caldi e cotti, come zuppe, legumi e brodi, e bere acqua tiepida o tisane.',
          'Muoversi con dolcezza: camminate, stretching, yoga, senza forzare.',
          'Ritagliarsi qualche minuto di silenzio e di respiro lento ogni giorno.',
        ],
      },
      {
        heading: 'Le essenze dell’Acqua',
        paragraphs: [
          'Alcune essenze sono tradizionalmente associate all’elemento Acqua: rosmarino, zenzero, arancio amaro, menta, eucalipto e camomilla. Hanno profumi che scaldano o rinfrescano, e accompagnano bene i momenti di pausa.',
          'Puoi usarle in un diffusore, oppure aggiungere qualche goccia, sempre diluita in un olio vegetale, a un bagno caldo. Gli oli essenziali puri non vanno applicati direttamente sulla pelle né ingeriti. In gravidanza, con i bambini o se hai la pelle sensibile chiedi prima consiglio al medico o al farmacista.',
        ],
      },
      {
        heading: 'La riflessologia plantare in inverno',
        paragraphs: [
          'D’inverno i piedi sono spesso i più trascurati: freddi, chiusi per ore nelle scarpe, dimenticati. La riflessologia plantare parte proprio da lì. Un’ora in cui il corpo si scalda, il respiro rallenta e la mente può passare dal “fare” al “riposare”.',
          'È un modo concreto per vivere la stagione dell’Acqua: fermarsi, ricaricarsi, ascoltare cosa ci chiede il corpo. Non sostituisce il riposo, l’alimentazione o il parere del medico, ma può essere un appuntamento fisso per prenderti cura di te nei mesi freddi.',
        ],
      },
      {
        heading: 'Quando rivolgersi a un medico',
        paragraphs: [
          'Un po’ di stanchezza invernale è normale. Parlane con il tuo medico se la stanchezza dura settimane, se si accompagna a dolori, febbre, cali di peso o di umore persistenti, o se le paure e l’ansia iniziano a limitare la tua vita di tutti i giorni.',
        ],
      },
    ],
  },
  {
    slug: 'crampi-in-gara-runner',
    title: 'Crampi e gambe pesanti in gara: non è solo questione di magnesio',
    description:
      'Perché ai runner vengono i crampi anche quando integrano sali minerali? Il ruolo della fatica, della tensione pre gara e del recupero, con consigli pratici per prima, durante e dopo la corsa.',
    keywords: [
      'crampi corsa',
      'crampi maratona',
      'crampi in gara cause',
      'gambe pesanti dopo la gara',
      'massaggio pre gara',
      'massaggio post gara',
      'runner San Bonifacio',
    ],
    date: '2026-11-25',
    image: '/images/runner-gara-gambe.jpg',
    service: 'massaggio-sportivo-emozionale',
    intro:
      'Chilometro 30, il ritmo tiene, e all’improvviso il polpaccio si blocca. Chi corre la maratona o la mezza lo sa: il crampo arriva quando meno te lo aspetti, spesso anche se hai preso magnesio e potassio per giorni. Ecco perché succede e cosa puoi fare, prima, durante e dopo la gara.',
    sections: [
      {
        heading: 'Il mito dei sali minerali',
        paragraphs: [
          'Per anni il crampo è stato spiegato quasi solo con disidratazione e carenza di sali minerali. Bere e reintegrare resta importante, soprattutto nelle gare lunghe e con il caldo. Ma molti runner con idratazione corretta e integrazione regolare continuano ad avere crampi, sempre più o meno allo stesso punto della gara.',
          'Oggi si dà molto peso alla fatica neuromuscolare: quando un muscolo lavora a lungo vicino al suo limite, i segnali che lo fanno contrarre e quelli che lo fanno rilasciare perdono equilibrio. Il muscolo “resta acceso” e si contrae da solo. Non a caso i crampi colpiscono soprattutto i muscoli più sollecitati, come polpacci e cosce, e nella seconda metà della gara.',
        ],
      },
      {
        heading: 'Cosa c’entra la testa',
        paragraphs: [
          'La fatica non è solo fisica. L’adrenalina della partenza spinge a correre i primi chilometri più forte del previsto, e quel ritmo si paga dopo. La tensione dei giorni prima si traduce in sonno scarso, respirazione corta e muscoli già contratti prima ancora di partire.',
          'In altre parole: come affronti la gara, e come la vivi emotivamente, incide su quanto arrivi stanco ai chilometri finali. Lavorare sulla tensione è parte della preparazione, non un extra.',
        ],
      },
      {
        heading: 'Prima della gara: cosa puoi fare',
        paragraphs: ['Nei giorni che precedono la gara, poche regole fanno la differenza:'],
        list: [
          'Allenati al ritmo che terrai davvero in gara, anche nei lunghi: il muscolo si abitua a quello sforzo specifico.',
          'Non cambiare nulla il giorno della gara: scarpe, integratori e colazione devono essere già collaudati.',
          'Idratati con regolarità nei giorni prima, senza esagerare la mattina stessa.',
          'Proteggi il sonno delle due notti precedenti: quella subito prima conta meno di quanto pensi.',
          'Ritagliati un momento per scaricare la tensione: respirazione lenta, una camminata, un trattamento rilassante.',
        ],
      },
      {
        heading: 'Se arriva il crampo in gara',
        paragraphs: ['Quando il muscolo si blocca, insistere peggiora le cose. Meglio:'],
        list: [
          'Rallentare o fermarti per qualche secondo.',
          'Allungare con dolcezza il muscolo colpito: per il polpaccio, punta del piede verso di te.',
          'Respirare lentamente e lasciare che la contrazione si sciolga.',
          'Ripartire con un ritmo più basso, aumentando solo quando le sensazioni tornano normali.',
        ],
      },
      {
        heading: 'Dopo la gara: il recupero conta quanto la preparazione',
        paragraphs: [
          'Gambe pesanti, rigidità, scale da affrontare di lato: nei 2–3 giorni dopo una gara lunga è normale. Una camminata leggera subito dopo l’arrivo, reidratarsi, mangiare bene e dormire aiutano il corpo a smaltire la fatica.',
          'Il rischio, soprattutto per chi corre tanto, è restare bloccati: tensioni che si accumulano gara dopo gara e che rendono ogni allenamento un po’ più faticoso del precedente.',
        ],
      },
      {
        heading: 'Dove entra il massaggio sportivo emozionale',
        paragraphs: [
          'Il massaggio sportivo emozionale lavora su entrambi i piani di cui abbiamo parlato: le tensioni muscolari e quella mentale. Qualche giorno prima della gara aiuta a sciogliere la rigidità e ad arrivare alla partenza più sciolto e concentrato. Nei giorni dopo favorisce il recupero e la sensazione di leggerezza nelle gambe.',
          'Molti runner arrivano scettici, convinti che serva solo “sciogliere i muscoli”. Poi scoprono che arrivare alla gara rilassati cambia anche come la si corre. Non sostituisce allenamento, alimentazione o il parere di un professionista sanitario: è un alleato in più nella preparazione.',
        ],
      },
      {
        heading: 'Quando rivolgersi a un medico',
        paragraphs: [
          'Un crampo occasionale durante uno sforzo intenso è comune. Parlane con il tuo medico o con un medico dello sport se i crampi sono frequenti, compaiono anche a riposo o di notte, si accompagnano a gonfiore, debolezza o dolore che non passa. Dopo una gara, un dolore muscolare molto intenso insieme a urine scure è un segnale da non sottovalutare: in quel caso contatta subito un medico.',
        ],
      },
    ],
  },
]

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug)

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })

/** Minuti di lettura stimati (≈200 parole/minuto). */
export const readingTime = (a: Article) => {
  const text = [a.intro, ...a.sections.flatMap((s) => [...s.paragraphs, ...(s.list ?? [])])].join(' ')
  return Math.max(1, Math.round(text.split(/\s+/).length / 200))
}
