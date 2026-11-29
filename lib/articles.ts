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
