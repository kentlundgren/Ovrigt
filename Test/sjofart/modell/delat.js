/*
* Delad kod och data för sidan och bildspelet: samma siffror och texter på båda ställena.
* UPPDATERING 2026-12-10: måttet kostnad per besök borttaget; formeln för avvikelsen visas vid hovring på teckenknapparna. Version 1.21.
* UPPDATERING 2026-12-09: ordet Minus i rött i knappen Minus = sämre än budget; dubbel mening borttagen under det samlade diagrammet. Version 1.20.
* UPPDATERING 2026-12-09: samlat diagram med intäkter som linjer och kostnader som staplar (positiva belopp), resultatet under; analys per månad vid hovring på månaden i tabellen. Version 1.19.
* UPPDATERING 2026-12-09: mer verkliga påhittade tal, intäkter och kostnader avviker åt olika håll i fyra månader. Version 1.18.
* UPPDATERING 2026-12-09: kostnader är alltid negativa tal; samma formel för alla mått. Version 1.17.
* UPPDATERING 2026-12-09: formeltexten säger att röd text alltid betyder sämre än budget. Version 1.16.
* UPPDATERING 2026-12-09: andra teckenläget är nu 'Minus = bättre än budget' (spegelbild av det första, samma betydelse för alla mått). Version 1.15.
* UPPDATERING 2026-12-09: samlat mått med intäkter, kostnader och resultat i samma bild och tabell. Version 1.14.
* UPPDATERING 2026-12-09: mått för kostnader, intäkter, resultat och kostnad per besök; växlingsbart tecken på avvikelsen med formeln i klartext. Version 1.13.
* UPPDATERING 2026-12-09: kurvan med färgförklaring, färgat fält för avvikelsen och avvikelsens värde vid varje månad (budget och utfall). Version 1.12.
* UPPDATERING 2026-12-09: flyttad ur index.js. Version 1.9.
*/

'use strict';

// ---------------------------------------------------------------------------
// Hjälpfunktioner
// ---------------------------------------------------------------------------

/** Skapar ett element. Text sätts med textContent, så ingen HTML tolkas. */
function el(tagg, attribut, barn) {
  const e = document.createElement(tagg);
  Object.entries(attribut || {}).forEach(([nyckel, varde]) => {
    if (nyckel === 'text') e.textContent = varde;
    else e.setAttribute(nyckel, varde);
  });
  (barn || []).forEach((b) => e.appendChild(b));
  return e;
}

function lank(text, href) {
  return el('a', { href: href, text: text, target: '_blank', rel: 'noopener' });
}

/** Tal med tusentalsavgränsare, till exempel 20 590. */
function tal(v) {
  return Math.round(v).toLocaleString('sv-SE');
}

// ---------------------------------------------------------------------------
// Data: de två exemplen i Diagram 1
// ---------------------------------------------------------------------------

const KALLA_KOF = 'https://lundgren9.github.io/KOF-hyreskostnad/';
const KALLA_SJO = 'https://kentlundgren.github.io/Ovrigt/Test/sjofart/';
const KALLA_AR = 'https://sjofartsverket.se/globalassets/sjov-ar-2025.pdf';

const FALL = {
  mitt: {
    in: {
      rubrik: 'Data in: jag förstår och validerar den',
      under: 'Först tar jag reda på vad siffran betyder.',
      noder: [
        {
          id: 'chef',
          namn: 'En ny chef',
          rubrik: 'Stöd till en ny chef',
          punkter: [
            'Chefen var ny och osäker på uppdraget, på intäkterna och på kostnaderna, och en del av kostnaderna låg på fel ställe.',
            '1. Jag undersökte själv allt underlag och alla bakomliggande fakta, för att förstå chefens och avdelningens verklighet.',
            '2. Jag gjorde en sammanställning.',
            '3. När jag var redo satte jag mig ner med chefen och gick igenom den tillsammans.',
            'Lärdomen, för både mig och chefen: det är bra att gå igenom redovisningen mer i detalj ibland. En ny chef, oavsett var, kan behöva extra stöd av en ekonom och verksamhetsutvecklare.'
          ]
        },
        {
          id: 'bad',
          namn: 'Ett utomhusbad med läckage',
          rubrik: 'Ett utomhusbad med läckage',
          punkter: [
            'Ett utomhusbad fick ett läckage och vattenkostnaderna hade ökat.',
            '1. Jag undersökte själv först: jag tog kontakt med vattenverket och fick vattenåtgången under ungefär två år, för att se vad som var normalt.',
            '2. Jag gjorde en kalkyl och en sammanställning av vad läckaget kostade i vatten, energi och kemikalier. Det blev flera hundra tusen kronor extra.',
            '3. Sedan satte jag mig ner med den ansvarige, som fick ett konkret underlag att ta vidare i organisationen.'
          ]
        },
        {
          id: 'tabell',
          namn: 'Översättningstabellen för hyresobjekt',
          rubrik: 'Översättningstabell: fastighetsobjekt som hette olika',
          punkter: [
            'Fastighetsobjekten hade olika nummer och namn på olika avdelningar och förvaltningar.',
            'Jag gjorde en översättningstabell, så att samma byggnad gick att följa hos både ägare och hyresgäst.'
          ],
          lanka: { text: 'Öppna översättningstabellen (Lundgren, 2026a)', href: KALLA_KOF },
          hopp: { text: 'Se tre exempel i Tabell 1', href: '#Tabell1' }
        }
      ]
    },
    mitten: {
      rubrik: 'Omvandling: jag jobbar verksamhetsnära',
      under: 'Här behandlas data, och här fångar jag upp behov av utveckling och lärande.',
      noder: [
        {
          id: 'behov',
          namn: 'Behov av utveckling',
          rubrik: 'Behov av utveckling och lärande',
          punkter: [
            'När jag arbetar nära verksamheten ser jag var rutiner, system och kunskap behöver utvecklas.',
            'Det behovet fångar jag upp i själva arbetet med data, inte efteråt.'
          ]
        },
        {
          id: 'it',
          namn: 'Införda IT-system',
          rubrik: 'IT-system jag har infört',
          punkter: [
            'Planacy i Landskrona.',
            'QlikView inom SiS (Statens institutionsstyrelse).',
            'I båda fallen utbildade jag också användarna (se Utbilda chefer).'
          ]
        },
        {
          id: 'bi',
          namn: 'BI-system',
          rubrik: 'BI-system',
          punkter: [
            'BI (business intelligence) betyder verktyg som samlar data och visar den i tabeller och diagram.',
            'Jag har arbetat med Hypergene och Qlik (QlikView och QlikSense).'
          ]
        },
        {
          id: 'excel',
          namn: 'Excel',
          rubrik: 'Excel',
          punkter: [
            'Jag har använt Excel i stort sett genom hela karriären.',
            'Jag har byggt egna kalkyler och modeller i Excel.'
          ]
        },
        {
          id: 'ai',
          namn: 'Generativ AI',
          rubrik: 'Generativ AI',
          punkter: [
            'På senare tid arbetar jag mycket med generativ AI.',
            'Jag har arbetat med generativ AI sedan 2023 och visar exempel på en egen sida.'
          ],
          lanka: { text: 'Exempel på hur jag arbetar med generativ AI', href: 'https://kentlundgren.github.io/AI-teknik/Presentationer/Nr1/' }
        }
      ]
    },
    ut: {
      rubrik: 'Data ut: jag anpassar den till målgruppen',
      under: 'Samma data kan visas på många sätt.',
      noder: [
        {
          id: 'tabellut',
          namn: 'Tabell: budget, utfall, avvikelse',
          rubrik: 'Tabell med budget, utfall och avvikelse',
          punkter: [
            'En kolumn för budget, en för utfall och en tredje för avvikelsen mellan dem.',
            'Bra när mottagaren vill läsa av ett exakt värde.'
          ],
          hopp: { text: 'Se Diagram 2', href: '#Diagram2' }
        },
        {
          id: 'kurva',
          namn: 'Diagram över tid',
          rubrik: 'Diagram över tid',
          punkter: [
            'Varje steg på x-axeln är ofta en månad eller ett år framåt.',
            'Bra för att se utvecklingen, för kostnader och intäkter och för andra nyckeltal.'
          ],
          hopp: { text: 'Se Diagram 2', href: '#Diagram2' }
        },
        {
          id: 'utbilda',
          namn: 'Utbilda chefer',
          rubrik: 'Utbilda chefer',
          punkter: [
            'Jag utbildade enhets- och avdelningschefer i Planacy (Landskrona) och i QlikView (SiS).',
            'En rapport hjälper bara om den som läser den kan använda den.'
          ]
        },
        {
          id: 'coach',
          namn: 'Coacha och undervisa',
          rubrik: 'Coacha och undervisa',
          punkter: [
            'Jag är ICF-certifierad coach (ICF: International Coaching Federation).',
            'Jag har också undervisat, bland annat i organisation, kalkylering och miljöekonomi.'
          ]
        }
      ]
    }
  },

  sjo: {
    in: {
      rubrik: 'Data in: jag förstår och validerar den',
      under: 'Vad betyder siffran, och vem räknar den?',
      noder: [
        {
          id: 'anlop',
          namn: 'Deklarerade och debiterade anlöp',
          rubrik: 'Två sätt att räkna anlöp',
          punkter: [
            'Deklarerade anlöp är de som fartygen anmäler. Debiterade anlöp är de som får farledsavgift. De är inte samma tal.',
            'Lastfartyg 2025: 20 590 deklarerade och 14 873 debiterade anlöp, alltså cirka 72 % debiterade.',
            'Passagerarfartyg 2025: 45 588 deklarerade och 3 947 debiterade anlöp, alltså cirka 9 % debiterade.',
            'För lastfartyg minskade de deklarerade anlöpen med 19 % mellan 2021 och 2025 och de debiterade med 8 %.'
          ],
          lanka: { text: 'Källa: Sjöfartsverket (2026), Tabell 1, s. 34', href: KALLA_AR },
          hopp: { text: 'Se samma siffror i Diagram 2', href: '#Diagram2' },
          varning: 'Siffrorna är hämtade ur källan och inte kvalitetssäkrade. Kontrollera mot källan. Procenten är mina beräkningar.'
        },
        {
          id: 'resultat',
          namn: 'Resultatet två år i rad',
          rubrik: 'Rörelseresultatet 2024 och 2025',
          punkter: [
            'Rörelseresultatet var −456 mnkr 2024 och +109 mnkr 2025.',
            'Ett enskilt års resultat säger lite utan att man vet vad som låg bakom.'
          ],
          lanka: { text: 'Sjöfarten i siffror (Lundgren, 2026b)', href: KALLA_SJO },
          varning: 'Siffrorna är hämtade ur Sjöfartsverkets årsredovisning och inte kvalitetssäkrade. Kontrollera mot källan.'
        }
      ]
    },
    mitten: {
      rubrik: 'Omvandling: jag jobbar verksamhetsnära',
      under: 'Jag vill förstå vad siffran betyder för dem som använder den, innan jag väljer diagram.',
      noder: [
        {
          id: 'fragor',
          namn: 'Frågor jag ställer till en siffra',
          rubrik: 'Frågor jag ställer till en siffra',
          punkter: [
            'Vad mäter den, och vilken definition används?',
            'Vilket beslut ska den hjälpa till med?',
            'Vem läser den, hur ofta och med vilken förkunskap?'
          ]
        },
        {
          id: 'verktyg',
          namn: 'Så gjorde jag sammanställningen',
          rubrik: 'Från tabeller till diagram',
          punkter: [
            'Tabellerna i årsredovisningen är omgjorda till diagram.',
            'Index och procent är mina beräkningar, och diagrammen ritas av samma data som sidan, så att siffrorna inte kan glida isär.'
          ]
        }
      ]
    },
    ut: {
      rubrik: 'Data ut: jag anpassar den till målgruppen',
      under: 'Samma siffror som tabell, diagram, bildspel och räkneverktyg.',
      noder: [
        {
          id: 'tabellsjo',
          namn: 'Tabell',
          rubrik: 'Samma siffror som tabell',
          punkter: [
            'En tabell passar den som vill läsa av exakta värden, rad för rad och år för år.',
            'Här är anlöpen ur Diagram 2 som tabell, med andelen debiterade i sista kolumnen.',
            'Ett diagram av samma siffror passar den som vill se utvecklingen. Ingen av dem är bättre, olika utformning passar olika personer.'
          ],
          bild: {
            src: 'tabell_anlop.png',
            alt: 'Tabell över lastfartygens deklarerade och debiterade anlöp 2021 till 2025 och andelen debiterade.',
            text: 'Tabellen som bild. Källa: Sjöfartsverket (2026), Tabell 1, s. 34. Andelen är min beräkning.'
          },
          hopp: { text: 'Se tabell och kurva bredvid varandra i Diagram 2', href: '#Diagram2' },
          varning: 'Siffrorna är hämtade ur källan och inte kvalitetssäkrade. Kontrollera mot källan.'
        },
        {
          id: 'diagram',
          namn: 'Diagram över tid',
          rubrik: 'Fyra diagram 2021–2025',
          punkter: [
            'Ett diagram visar utvecklingen över tid. Siffrorna är samma som i tabellen.',
            'Anlöpen minskar mer än godset: deklarerade anlöp −19 %, debiterade −8 % och gods −3 % för lastfartyg mellan 2021 och 2025.',
            'Lotsbeställningar −7,1 % mot 2024.'
          ],
          lanka: { text: 'Öppna Sjöfarten i siffror', href: KALLA_SJO },
          varning: 'Kontrollera mot årsredovisningen före användning.'
        },
        {
          id: 'bildspel',
          namn: 'Bildspel för mobil',
          rubrik: 'Bildspel',
          punkter: [
            'En bild per skärm med ett budskap, ett diagram och tre stora tal.',
            'Går att bläddra med svep på mobilen.'
          ],
          lanka: { text: 'Öppna bildspelet', href: KALLA_SJO + 'bildspel/' }
        },
        {
          id: 'rakna',
          namn: 'Räkna själv',
          rubrik: 'Ett räkneverktyg',
          punkter: [
            'Läsaren ändrar ett värde och ser hur nyckeltalen, till exempel avgift per anlöp, ändras.',
            'Indata och beräknade fält är färgkodade.'
          ],
          lanka: { text: 'Öppna räkneverktyget', href: KALLA_SJO + 'nyckeltal/' }
        }
      ]
    }
  }
};

// ---------------------------------------------------------------------------
// Data: Diagram 2
// ---------------------------------------------------------------------------

// Påhittade tal. Månaderna skiljer sig åt som i verkligheten:
//   jan: både intäkter och kostnader bättre än budget   feb: båda sämre
//   mar och maj: låg efterfrågan, färre besök och lägre intäkter, men lägre kostnader (mindre personal)
//   apr och jun: hög efterfrågan, fler besök och högre intäkter, men högre kostnader (mer personal)
// Kostnader skrivs alltid som negativa tal (−500 = en kostnad på 500). Då är intäkter plus kostnader lika med resultatet,
// och utfall minus budget är negativt när utfallet är sämre, för alla mått.
const KOSTNAD_BUDGET = [-500, -500, -500, -520, -520, -520];
const KOSTNAD_UTFALL = [-480, -510, -485, -545, -495, -565];

const INTAKT_BUDGET = [540, 540, 540, 560, 560, 560];
const INTAKT_UTFALL = [548, 535, 510, 600, 540, 585];
const MANADER = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun'];

// Tecknet på avvikelsen. Det finns ingen enhetlig standard, så sidan låter läsaren välja mellan två lägen
// som är varandras spegelbild. Kostnader är negativa tal, så samma formel gäller alla mått:
//   'samre':  avvikelse = utfall − budget. Minus betyder sämre än budget.
//   'battre': avvikelse = budget − utfall. Minus betyder bättre än budget.
let TECKEN = 'samre';

/** Avvikelsens värde för punkt i, med det valda tecknet. */
function avvikelse(m, i) {
  const rå = m.serier[1].v[i] - m.serier[0].v[i];
  return TECKEN === 'samre' ? rå : -rå;
}

/** Är utfallet sämre än budget? Med kostnader som negativa tal är lägre alltid sämre. */
function arSamre(m, i) {
  return m.serier[1].v[i] < m.serier[0].v[i];
}

function medTecken(v) {
  if (v > 0) return '+' + tal(v);
  if (v < 0) return '−' + tal(-v);
  return '0';
}

const RODTEXT = ' Röd text betyder alltid att utfallet är sämre än budget, oavsett om tecknet är plus eller minus.';

/** Formeln i klartext, så att tecknet aldrig är en gissning. */
function formelText(m) {
  const samre = TECKEN === 'samre';
  const formel = samre ? 'utfall − budget' : 'budget − utfall';
  const slut = samre ? ' Minus betyder sämre än budget, plus bättre.' : ' Minus betyder bättre än budget, plus sämre.';
  return 'Kostnader skrivs som negativa tal. Avvikelse = ' + formel + ' för alla mått.' + slut + RODTEXT;
}

/** Bygger ett mått med budget och utfall. */
function budgetmatt(d) {
  const m = {
    verklig: false,
    kort: d.kort,
    etikett: d.etikett,
    titel: d.titel,
    typ: d.typ,
    etiketter: MANADER,
    serier: [
      { namn: 'Budget', v: d.budget, farg: '#1a3a5c', streck: true },
      { namn: 'Utfall', v: d.utfall, farg: '#2f7d4a', streck: false }
    ]
  };
  m.beraknad = {
    namn: 'Avvikelse',
    fn: (s, i) => medTecken(avvikelse(m, i)),
    markera: (s, i) => arSamre(m, i)
  };
  m.fot = () => 'Påhittade tal som bara visar formen. ' + d.extra + formelText(m);
  return m;
}

function fotText(m) {
  return typeof m.fot === 'function' ? m.fot() : m.fot;
}

/** Två knappar för tecknet på avvikelsen. vidAndring anropas när läsaren växlar. */
function byggTeckenval(vidAndring) {
  const grupp = el('div', { class: 'val teckenval', role: 'group', 'aria-label': 'Tecken på avvikelsen' });
  grupp.appendChild(el('span', { class: 'valetikett', text: 'Tecken på avvikelsen:' }));
  // I det förvalda läget står ordet Minus i rött, så att det syns att minus betyder sämre än budget.
  [['samre', 'Minus = sämre än budget'], ['battre', 'Minus = bättre än budget']].forEach(([nyckel, text]) => {
    // Hovring, fokus eller tryck visar hur avvikelsen räknas.
    const k = el('button', {
      type: 'button',
      class: 'term',
      'data-tecken': nyckel,
      'aria-pressed': String(TECKEN === nyckel),
      'data-tip': nyckel === 'samre'
        ? 'Avvikelse = utfall − budget. Exempel: budgeterad kostnad −520, utfall −545. Avvikelsen blir −545 − (−520) = −25: dyrare än budget, alltså sämre, och därför minus i rött.'
        : 'Avvikelse = budget − utfall. Samma tal med omvänt tecken: kostnaden ovan blir +25. Röd text betyder ändå sämre än budget.'
    });
    if (nyckel === 'samre') {
      k.appendChild(el('span', { class: 'minus-rod', text: 'Minus' }));
      k.appendChild(document.createTextNode(text.slice(5)));
    } else {
      k.textContent = text;
    }
    k.addEventListener('click', () => {
      TECKEN = nyckel;
      grupp.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tecken === TECKEN)));
      vidAndring();
    });
    grupp.appendChild(k);
  });
  return grupp;
}

const MATT = {
  anlop: {
    verklig: true,
    etikett: 'Verkliga siffror: lastfartygens anlöp 2021–2025',
    titel: 'Lastfartygens anlöp 2021–2025 (antal)',
    etiketter: ['2021', '2022', '2023', '2024', '2025'],
    // Källa: Sjöfartsverket (2026), Tabell 1, s. 34 (lastfartyg, kolumnerna Dekl. och Deb.).
    serier: [
      { namn: 'Deklarerade', v: [25510, 24704, 22129, 21681, 20590], farg: '#1a3a5c', streck: false },
      { namn: 'Debiterade', v: [16138, 15879, 15169, 15414, 14873], farg: '#2f7d4a', streck: true }
    ],
    beraknad: {
      namn: 'Andel debiterade',
      fn: (s, i) => ((s[1].v[i] / s[0].v[i]) * 100).toFixed(0) + ' %',
      markera: () => false
    },
    fot: 'Källa: Sjöfartsverket (2026), Tabell 1, s. 34. Andelen är min beräkning. Siffrorna är inte kvalitetssäkrade: kontrollera mot källan.'
  },
  samlat: {
    verklig: false,
    typ: 'samlat',
    etikett: 'Intäkter, kostnader och resultat (påhittade tal)',
    titel: 'Intäkter, kostnader och resultat, påhittade tal (tkr)',
    etiketter: MANADER,
    // Uppslag i stället för kopior, så att siffrorna bara finns på ett ställe.
    get paneler() { return [MATT.intakt, MATT.kostnad, MATT.resultat]; },
    fot: () => 'Påhittade tal som bara visar formen. Resultat: intäkter plus kostnader. ' + formelText(MATT.samlat)
  },
  kostnad: budgetmatt({
    kort: 'Kostnader',
    etikett: 'Kostnader (påhittade tal)',
    titel: 'Kostnader, påhittade tal (tkr)',
    typ: 'kostnad',
    budget: KOSTNAD_BUDGET,
    utfall: KOSTNAD_UTFALL,
    extra: ''
  }),
  intakt: budgetmatt({
    kort: 'Intäkter',
    etikett: 'Intäkter (påhittade tal)',
    titel: 'Intäkter, påhittade tal (tkr)',
    typ: 'intakt',
    budget: INTAKT_BUDGET,
    utfall: INTAKT_UTFALL,
    extra: ''
  }),
  resultat: budgetmatt({
    kort: 'Resultat',
    etikett: 'Resultat (påhittade tal)',
    titel: 'Resultat, påhittade tal (tkr)',
    typ: 'resultat',
    budget: INTAKT_BUDGET.map((v, i) => v + KOSTNAD_BUDGET[i]),
    utfall: INTAKT_UTFALL.map((v, i) => v + KOSTNAD_UTFALL[i]),
    extra: 'Resultat: intäkter plus kostnader. '
  })
};

// Vad som hände varje månad. Talen räknas fram ur data, så att de följer det valda tecknet.
const MANADSANALYS = [
  'Både intäkter och kostnader blev bättre än budget.',
  'Både intäkter och kostnader blev sämre än budget.',
  'Låg efterfrågan: färre besök gav lägre intäkter. Mindre personal behövdes, så kostnaderna blev lägre än budget, men besparingen räckte inte.',
  'Hög efterfrågan: fler besök gav högre intäkter. Mer personal behövdes, så kostnaderna blev högre än budget, men resultatet blev ändå bättre.',
  'Låg efterfrågan igen: lägre intäkter, men personalen anpassades i tid. Kostnaderna sjönk mer än intäkterna, så resultatet blev bättre än budget.',
  'Hög efterfrågan: högre intäkter, men extra personal och övertid gjorde kostnaderna betydligt högre. Resultatet blev sämre trots högre intäkter.'
];

function manadsanalys(i) {
  const a = (m) => medTecken(avvikelse(m, i));
  return MANADSANALYS[i] + ' Avvikelse mot budget: intäkter ' + a(MATT.intakt) + ', kostnader ' + a(MATT.kostnad) +
    ', resultat ' + a(MATT.resultat) + ' tkr.';
}

/** Tabell för flera mått samtidigt: månaderna i kolumner, och Budget, Utfall och Avvikelse per mått. */
function ritaSamladTabell(m) {
  const tabell = el('table', { class: 'samlad' });
  tabell.appendChild(el('caption', { text: m.titel }));
  const huvud = el('tr');
  huvud.appendChild(el('th', { scope: 'col', text: 'Månad' }));
  m.etiketter.forEach((e, i) => {
    // Hovring, fokus eller tryck på månaden visar vad som hände.
    const t = el('span', { class: 'term' + (i >= m.etiketter.length / 2 ? ' hoger' : ''), tabindex: '0', 'data-tip': manadsanalys(i), text: e });
    t.addEventListener('click', () => t.classList.toggle('visa'));
    t.addEventListener('blur', () => t.classList.remove('visa'));
    huvud.appendChild(el('th', { scope: 'col', class: 'tal' }, [t]));
  });
  tabell.appendChild(el('thead', {}, [huvud]));
  const kropp = el('tbody');
  m.paneler.forEach((p) => {
    kropp.appendChild(el('tr', { class: 'grupp' }, [el('th', { scope: 'colgroup', colspan: String(m.etiketter.length + 1), text: p.kort })]));
    p.serier.forEach((s) => {
      const rad = el('tr');
      rad.appendChild(el('th', { scope: 'row', text: s.namn }));
      s.v.forEach((v) => rad.appendChild(el('td', { class: 'tal', text: tal(v) })));
      kropp.appendChild(rad);
    });
    const avv = el('tr');
    avv.appendChild(el('th', { scope: 'row', text: 'Avvikelse' }));
    m.etiketter.forEach((e, i) => avv.appendChild(el('td', {
      class: 'tal' + (p.beraknad.markera(p.serier, i) ? ' over' : ''),
      text: p.beraknad.fn(p.serier, i)
    })));
    kropp.appendChild(avv);
  });
  tabell.appendChild(kropp);
  return tabell;
}

function ritaTabell(m) {
  const ruta = el('div', { class: 'rull' });
  if (m.paneler) {
    ruta.appendChild(ritaSamladTabell(m));
    ruta.appendChild(el('p', { class: 'forkl', text: fotText(m) }));
    return ruta;
  }
  const tabell = el('table');
  tabell.appendChild(el('caption', { text: m.titel }));
  const huvud = el('tr');
  huvud.appendChild(el('th', { scope: 'col', text: m.verklig ? 'År' : 'Månad' }));
  m.serier.forEach((s) => huvud.appendChild(el('th', { scope: 'col', class: 'tal', text: s.namn })));
  huvud.appendChild(el('th', { scope: 'col', class: 'tal', text: m.beraknad.namn }));
  tabell.appendChild(el('thead', {}, [huvud]));
  const kropp = el('tbody');
  m.etiketter.forEach((etikett, i) => {
    const rad = el('tr');
    rad.appendChild(el('td', { text: etikett }));
    m.serier.forEach((s) => rad.appendChild(el('td', { class: 'tal', text: tal(s.v[i]) })));
    rad.appendChild(el('td', {
      class: 'tal' + (m.beraknad.markera(m.serier, i) ? ' over' : ''),
      text: m.beraknad.fn(m.serier, i)
    }));
    kropp.appendChild(rad);
  });
  tabell.appendChild(kropp);
  ruta.appendChild(tabell);
  ruta.appendChild(el('p', { class: 'forkl', text: fotText(m) }));
  return ruta;
}

/** Färgförklaring överst i diagrammet: vilken linje som är vilken, och vad det färgade fältet betyder. */
function kurvforklaring(serier, harAvvikelse, vänster) {
  const fargruta = (xx, farg) => '<rect x="' + xx + '" y="9" width="22" height="12" rx="2" fill="' + farg + '" fill-opacity="0.35"/>';
  const text = (xx) => '<text x="' + xx + '" y="20" font-size="14" fill="#14212e">';
  let ut = '';
  let fx = vänster;
  serier.forEach((s) => {
    ut += '<line x1="' + fx + '" x2="' + (fx + 30) + '" y1="15" y2="15" stroke="' + s.farg + '" stroke-width="3"' + (s.streck ? ' stroke-dasharray="7 5"' : '') + '/>' +
      '<circle cx="' + (fx + 15) + '" cy="15" r="4" fill="' + (s.streck ? '#fff' : s.farg) + '" stroke="' + s.farg + '" stroke-width="2"/>' +
      text(fx + 38) + s.namn + '</text>';
    fx += 38 + s.namn.length * 8 + 22;
  });
  if (harAvvikelse) {
    ut += fargruta(fx, '#d9534f') + text(fx + 28) + 'Avvikelse: sämre än budget</text>';
    fx += 28 + 176 + 14;
    ut += fargruta(fx, '#5b8fd0') + text(fx + 28) + 'bättre än budget</text>';
  }
  return ut;
}

/**
 * Ritar ett diagram (linjer, färgat fält för avvikelsen och avvikelsens värden) som SVG-text.
 * g anger ytan: g.y0 och g.h är panelens överkant och höjd, g.innerTopp och g.innerBotten marginalerna inuti.
 */
function kurvpanel(m, g) {
  const alla = m.serier.flatMap((s) => s.v);
  // Runda skalan till jämna tal (1, 2 eller 5 gånger en tiopotens).
  const spann = Math.max.apply(null, alla) - Math.min.apply(null, alla);
  const grov = Math.pow(10, Math.floor(Math.log10(spann / 3)));
  const steg = [1, 2, 5, 10].map((k) => k * grov).find((k) => spann / k <= 4) || grov * 10;
  const min = Math.floor((Math.min.apply(null, alla) - steg * 0.3) / steg) * steg;
  const max = Math.ceil((Math.max.apply(null, alla) + steg * 0.3) / steg) * steg;
  const n = m.etiketter.length;
  // Första och sista punkten ligger lite inåt, så att avvikelsens värde inte hamnar över skalsiffrorna.
  const x = (i) => g.vänster + 20 + (i * (g.B - g.vänster - g.höger - 40)) / (n - 1);
  const yTopp = g.y0 + g.innerTopp;
  const yBotten = g.y0 + g.h - g.innerBotten;
  const y = (val) => yBotten - ((val - min) * (yBotten - yTopp)) / (max - min);
  const harAvvikelse = !m.verklig && m.serier.length === 2;
  const linje = (s) =>
    '<polyline fill="none" stroke="' + s.farg + '" stroke-width="3"' + (s.streck ? ' stroke-dasharray="7 5"' : '') +
    ' points="' + s.v.map((d, i) => x(i) + ',' + y(d)).join(' ') + '"/>' +
    s.v.map((d, i) => '<circle cx="' + x(i) + '" cy="' + y(d) + '" r="4" fill="' + (s.streck ? '#fff' : s.farg) +
      '" stroke="' + s.farg + '" stroke-width="2"/>').join('');
  let fält = '';
  let avvikelser = '';
  if (harAvvikelse) {
    const b = m.serier[0].v;
    const u = m.serier[1].v;
    const samre = (d) => d < 0;
    const fyll = (pts, over) => '<polygon points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + (over ? '#d9534f' : '#5b8fd0') + '" fill-opacity="0.3"/>';
    for (let i = 0; i < n - 1; i++) {
      const d0 = u[i] - b[i];
      const d1 = u[i + 1] - b[i + 1];
      if (d0 * d1 >= 0) {
        fält += fyll([[x(i), y(b[i])], [x(i + 1), y(b[i + 1])], [x(i + 1), y(u[i + 1])], [x(i), y(u[i])]], samre(d0 + d1));
      } else {
        const t = d0 / (d0 - d1);
        const xc = x(i) + t * (x(i + 1) - x(i));
        const yc = y(b[i] + t * (b[i + 1] - b[i]));
        fält += fyll([[x(i), y(b[i])], [xc, yc], [x(i), y(u[i])]], samre(d0));
        fält += fyll([[xc, yc], [x(i + 1), y(b[i + 1])], [x(i + 1), y(u[i + 1])]], samre(d1));
      }
    }
    m.etiketter.forEach((e, i) => {
      const ya = y(b[i]);
      const yb = y(u[i]);
      const ty = Math.abs(ya - yb) >= 24 ? (ya + yb) / 2 + 5 : Math.min(ya, yb) - 12;
      avvikelser += '<text x="' + x(i) + '" y="' + ty + '" text-anchor="middle" font-size="14" font-weight="700" fill="' +
        (m.beraknad.markera(m.serier, i) ? '#a12727' : '#1a3a5c') +
        '" stroke="#fff" stroke-width="4" paint-order="stroke">' + m.beraknad.fn(m.serier, i) + '</text>';
    });
  }
  const skala = [min, (min + max) / 2, max].map((v) =>
    '<text x="' + (g.vänster - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="13" fill="#52606d">' + tal(v) + '</text>' +
    '<line x1="' + g.vänster + '" x2="' + (g.B - g.höger) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#e1e7ee"/>').join('');
  const rubrik = g.rubrik
    ? '<text x="' + g.vänster + '" y="' + (g.y0 + 14) + '" font-size="15" font-weight="700" fill="#1a3a5c">' + g.rubrik + '</text>'
    : '';
  const etiketter = g.xetiketter
    ? m.etiketter.map((e, i) => '<text x="' + x(i) + '" y="' + (yBotten + 24) + '" text-anchor="middle" font-size="14" fill="#52606d">' + e + '</text>').join('')
    : '';
  return rubrik + skala + fält + m.serier.map(linje).join('') + avvikelser + etiketter;
}

/**
 * Samlat diagram: intäkter som linjer och kostnader som staplar, båda som positiva belopp på samma skala,
 * och resultatet under, med noll på skalan. Tabellen har kostnaderna som negativa tal.
 */
function ritaSamlatDiagram(m) {
  const ns = 'http://www.w3.org/2000/svg';
  const B = 640, vänster = 64, höger = 16;
  const I = MATT.intakt, K = MATT.kostnad, R = MATT.resultat;
  const kb = K.serier[0].v.map(Math.abs);
  const ku = K.serier[1].v.map(Math.abs);
  const ib = I.serier[0].v;
  const iu = I.serier[1].v;
  const n = m.etiketter.length;
  const x = (i) => vänster + 20 + (i * (B - vänster - höger - 40)) / (n - 1);
  // Panel A: intäkter och kostnader
  const aTopp = 70, aBotten = 330;
  const max = Math.ceil((Math.max.apply(null, ib.concat(iu, kb, ku)) * 1.12) / 100) * 100;
  const y = (v) => aBotten - (v * (aBotten - aTopp)) / max;
  const BLA = '#1a3a5c', GRON = '#2f7d4a', ROD = '#a12727', BLAA = '#1a3a5c';
  const farg = (m2, i) => (arSamre(m2, i) ? ROD : BLAA);
  const etikett = (xx, yy, text, f) => '<text x="' + xx + '" y="' + yy + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + f +
    '" stroke="#fff" stroke-width="4" paint-order="stroke">' + text + '</text>';
  let o = '';
  // Färgförklaring, två rader
  const linjeTecken = (xx, yy, f, streck) => '<line x1="' + xx + '" x2="' + (xx + 28) + '" y1="' + yy + '" y2="' + yy + '" stroke="' + f + '" stroke-width="3"' + (streck ? ' stroke-dasharray="7 5"' : '') + '/>';
  const text = (xx, yy, t) => '<text x="' + xx + '" y="' + (yy + 5) + '" font-size="13" fill="#14212e">' + t + '</text>';
  o += linjeTecken(vänster, 14, BLA, true) + text(vänster + 34, 14, 'Intäkter, budget');
  o += linjeTecken(vänster + 150, 14, GRON, false) + text(vänster + 184, 14, 'Intäkter, utfall');
  o += '<rect x="' + (vänster + 300) + '" y="6" width="14" height="16" fill="#fff" stroke="#8a96a3" stroke-dasharray="3 2"/>' + text(vänster + 320, 14, 'Kostnader, budget');
  o += '<rect x="' + (vänster + 440) + '" y="6" width="14" height="16" fill="#f6c3a8"/>' + text(vänster + 460, 14, 'Kostnader, utfall');
  o += '<rect x="' + vänster + '" y="32" width="22" height="12" rx="2" fill="#d9534f" fill-opacity="0.35"/>' + text(vänster + 28, 38, 'Sämre än budget (röd text)');
  o += '<rect x="' + (vänster + 230) + '" y="32" width="22" height="12" rx="2" fill="#5b8fd0" fill-opacity="0.35"/>' + text(vänster + 258, 38, 'Bättre än budget');
  // Skala och rubrik
  for (let g = 0; g <= max; g += 100) {
    o += '<line x1="' + vänster + '" x2="' + (B - höger) + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="' + (g ? '#e1e7ee' : '#8a96a3') + '"/>';
    if (g % 200 === 0) o += '<text x="' + (vänster - 6) + '" y="' + (y(g) + 4) + '" text-anchor="end" font-size="13" fill="#52606d">' + tal(g) + '</text>';
  }
  o += '<text x="' + vänster + '" y="' + (aTopp - 8) + '" font-size="15" font-weight="700" fill="#1a3a5c">Intäkter (linjer) och kostnader (staplar)</text>';
  // Staplar för kostnaderna, med kostnadsavvikelsen nere i staplarna
  for (let i = 0; i < n; i++) {
    o += '<rect x="' + (x(i) - 17) + '" y="' + y(kb[i]) + '" width="16" height="' + (y(0) - y(kb[i])) + '" fill="#fff" stroke="#8a96a3" stroke-dasharray="3 2"/>';
    o += '<rect x="' + (x(i) + 1) + '" y="' + y(ku[i]) + '" width="16" height="' + (y(0) - y(ku[i])) + '" fill="#f6c3a8"/>';
    o += etikett(x(i), y(0) - 12, medTecken(avvikelse(K, i)), farg(K, i));
  }
  // Linjer för intäkterna, med intäktsavvikelsen ovanför
  const linje = (v, f, streck) => '<polyline fill="none" stroke="' + f + '" stroke-width="3"' + (streck ? ' stroke-dasharray="7 5"' : '') +
    ' points="' + v.map((d, i) => x(i) + ',' + y(d)).join(' ') + '"/>' +
    v.map((d, i) => '<circle cx="' + x(i) + '" cy="' + y(d) + '" r="4" fill="' + (streck ? '#fff' : f) + '" stroke="' + f + '" stroke-width="2"/>').join('');
  o += linje(ib, BLA, true) + linje(iu, GRON, false);
  for (let i = 0; i < n; i++) o += etikett(x(i), Math.min(y(ib[i]), y(iu[i])) - 10, medTecken(avvikelse(I, i)), farg(I, i));
  // Panel B: resultatet
  const H = 520;
  o += kurvpanel(R, { B: B, vänster: vänster, höger: höger, y0: 350, h: 170, innerTopp: 30, innerBotten: 30, rubrik: 'Resultat', xetiketter: true });
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'linje samlad');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Diagram: intäkter som linjer, kostnader som staplar och resultatet under, påhittade tal.');
  svg.setAttribute('viewBox', '0 0 ' + B + ' ' + H);
  svg.innerHTML = o;
  const ruta = el('div');
  ruta.appendChild(svg);
  ruta.appendChild(el('p', { class: 'forkl', text:
    'Intäkterna är linjer och kostnaderna staplar, båda som positiva belopp på samma skala. Streckad linje och ofylld stapel: budget. ' +
    'Heldragen linje och fylld stapel: utfall. Talen vid linjerna och i staplarna är avvikelsen mot budget. Resultatet står under, med noll på skalan. ' +
    formelText(m).replace('Kostnader skrivs som negativa tal.', 'I tabellen står kostnaderna som negativa tal.') }));
  return ruta;
}

function ritaKurva(m) {
  if (m.paneler) return ritaSamlatDiagram(m);
  const ns = 'http://www.w3.org/2000/svg';
  const B = 640, vänster = 64, höger = 16;
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'linje' + (m.paneler ? ' samlad' : ''));
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Linjediagram: ' + m.titel + '.');
  let H;
  let serierForKlaring = m.serier;
  let harAvvikelse = !m.verklig && !!m.serier && m.serier.length === 2;
  if (m.paneler) {
    // Flera mått i samma bild: en färgförklaring överst och ett diagram per mått, med gemensam månadsaxel.
    const P = 122;
    H = 32 + P * m.paneler.length + 8;
    serierForKlaring = m.paneler[0].serier;
    harAvvikelse = true;
    svg.innerHTML = kurvforklaring(serierForKlaring, true, vänster) + m.paneler.map((p, k) => kurvpanel(p, {
      B: B, vänster: vänster, höger: höger, y0: 32 + k * P, h: P, innerTopp: 24, innerBotten: k === m.paneler.length - 1 ? 30 : 10,
      rubrik: p.kort, xetiketter: k === m.paneler.length - 1
    })).join('');
  } else {
    H = 310;
    svg.innerHTML = kurvforklaring(m.serier, harAvvikelse, vänster) + kurvpanel(m, {
      B: B, vänster: vänster, höger: höger, y0: 0, h: H, innerTopp: 46, innerBotten: 40, rubrik: '', xetiketter: true
    });
  }
  svg.setAttribute('viewBox', '0 0 ' + B + ' ' + H);
  let forklaring = serierForKlaring.map((s) => (s.streck ? 'Streckad linje och ihålig punkt: ' : 'Heldragen linje och fylld punkt: ') + s.namn.toLowerCase()).join('. ');
  if (harAvvikelse) forklaring += '. Färgat fält och tal i diagrammet: avvikelsen, röd när utfallet är sämre än budget och blå när det är bättre';
  const ruta = el('div');
  ruta.appendChild(svg);
  ruta.appendChild(el('p', { class: 'forkl', text: forklaring + '. ' + (harAvvikelse ? formelText(m) : fotText(m)) }));
  return ruta;
}

// ---------------------------------------------------------------------------
// Diagram 3: hela kedjan i fyra organisationer
// ---------------------------------------------------------------------------

// Förklaring till Diagram 3: allmän information, den används av både sidan och bildspelet.
const BI_TEXT = 'Den som arbetar som controller eller med verksamhetsanalys vill ta fram bra rapporter: diagram, tabeller och text som beskriver verksamheten och hur väl målen uppfylls. Det görs ofta i så kallade BI-system (beslutsstödsystem), alltså IT-system som ska ge underlag till beslut, till exempel Hypergene och Stratsys.';

const KEDJOR = [
  {
    org: 'Producerande företag: SCA',
    slide: 'Jeeves',
    indata: 'Jeeves', omvandling: 'Agresso', rapporter: 'Excel-rapporter',
    ansvar: { indata: 'Jag var med i en utvecklingsgrupp för Jeeves.' },
    text: 'Jag var med i ERP-systemet Jeeves (produktionsdata) och i en utvecklingsgrupp för det. Datan fördes över till ekonomisystemet Agresso, och därifrån producerades rapporter i Excel.'
  },
  {
    org: 'Statlig myndighet: SiS',
    slide: 'QlikView',
    extra: 'Jag utbildade också enhets- och avdelningschefer i QlikView.',
    indata: 'Agresso', omvandling: 'QlikView', rapporter: 'Excel- och QlikView-rapporter',
    ansvar: { omvandling: 'Jag införde QlikView vid SiS institutioner i södra Sverige.' },
    text: 'Ekonomidata fanns i Agresso, omvandlades i QlikView och blev rapporter i Excel och i QlikView. Jag införde QlikView vid SiS institutioner i södra Sverige.'
  },
  {
    org: 'Landskrona stad',
    slide: 'Planacy',
    extra: 'Jag utbildade också enhets- och avdelningschefer i Planacy.',
    indata: 'UB4', omvandling: 'Planacy', rapporter: 'Stratsys-rapporter',
    ansvar: { omvandling: 'Jag var med och införde Planacy.' },
    text: 'Ekonomidata fanns i UB4, omvandlades i Planacy och blev rapporter i Stratsys. Jag var med och införde Planacy.'
  },
  {
    org: 'Simrishamns kommun',
    slide: 'Hypergene',
    indata: 'Raindance', omvandling: 'Hypergene', rapporter: 'Rapporter i Word',
    ansvar: { omvandling: 'Jag gjorde alla enhetschefer mer förtrogna med Hypergene när prognoser, budget och annan information om verksamheten skulle matas in.' },
    text: 'Jag hämtade ekonomidata från Raindance, matade in ekonomi- och verksamhetsdata i Hypergene och skapade därifrån verksamhetsrapporter i Word. Rapporterna matades sedan in i ett diariesystem. Jag gjorde alla enhetschefer mer förtrogna med Hypergene när prognoser, budget och annan information om verksamheten skulle matas in.'
  }
];

function visaMeddelande(text) {
  let ruta = document.getElementById('ankarMeddelande');
  if (!ruta) {
    ruta = el('div', { id: 'ankarMeddelande', class: 'ankarmeddelande', role: 'status', 'aria-live': 'polite' });
    document.body.appendChild(ruta);
  }
  ruta.textContent = text;
  ruta.classList.add('show');
  clearTimeout(visaMeddelande.timer);
  visaMeddelande.timer = setTimeout(() => ruta.classList.remove('show'), 3500);
}

function kopieraAdress(adress) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(adress).then(() => true, () => false);
  }
  return Promise.resolve(false);
}

/** Gör en rubrik, ett diagram- eller tabellnamn klickbart: klick kopierar direktlänken URL#id. */
/** Enkel piktogram som SVG, så att varje zon får en bild. */
function piktogram(typ) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 120 56');
  svg.setAttribute('width', '120');
  svg.setAttribute('height', '56');
  svg.setAttribute('class', 'piktogram');
  svg.setAttribute('aria-hidden', 'true');
  // Data in: siffror i oordning, olika storlek, vinkel och plats.
  const spridda = [
    ['2', 8, 20, -18, 15], ['3', 30, 46, 12, 12], ['7', 52, 16, 25, 17], ['29', 66, 44, -8, 14],
    ['410', 84, 26, 10, 13], ['8', 108, 50, -22, 16], ['1,4', 12, 42, 30, 11], ['92', 100, 10, -12, 12],
    ['5', 44, 30, -30, 13], ['17', 90, 44, 20, 10]
  ];
  const oordning = spridda.map((t) =>
    '<text x="' + t[1] + '" y="' + t[2] + '" font-size="' + t[4] + '" font-weight="600" fill="#1a3a5c" ' +
    'transform="rotate(' + t[3] + ' ' + t[1] + ' ' + t[2] + ')">' + t[0] + '</text>').join('');
  // Omvandling: samma sorts siffror, nu rakt i kolumner med en summalinje.
  const rader = [['2', '3', '7'], ['8', '17', '29'], ['5', '92', '410']];
  const ordning = rader.map((r, ri) => r.map((v, ci) =>
    '<text x="' + (36 + ci * 32) + '" y="' + (14 + ri * 14) + '" font-size="12" font-weight="600" fill="#1a3a5c" text-anchor="end">' + v + '</text>').join('')).join('') +
    '<path d="M10 49h100" stroke="#1a3a5c" stroke-width="2.5" stroke-linecap="round"/>';
  const former = {
    in: oordning,
    mitten: ordning,
    ut: '<rect x="4" y="8" width="48" height="40" rx="3" fill="none" stroke="#1a3a5c" stroke-width="2.5"/>' +
        '<path d="M4 21h48M4 34.5h48M20 8v40M36 8v40" fill="none" stroke="#1a3a5c" stroke-width="2"/>' +
        '<path d="M66 8v40h50" fill="none" stroke="#1a3a5c" stroke-width="3"/>' +
        '<path d="M72 38l14-14 10 8 18-20" fill="none" stroke="#2f7d4a" stroke-width="3.5" stroke-linecap="round"/>'
  };
  svg.innerHTML = former[typ];
  return svg;
}

function gorAnkarbar(nod, id) {
  const namn = nod.textContent.trim();
  const lankNod = el('a', {
    class: 'ankarlank', href: '#' + id,
    'aria-label': 'Direktlänk till ' + namn, title: 'Kopiera direktlänk'
  });
  lankNod.textContent = '#';
  nod.appendChild(lankNod);
  nod.classList.add('harankare');
  const valj = (handelse) => {
    handelse.preventDefault();
    history.replaceState(null, '', '#' + id);
    const adress = location.href;
    kopieraAdress(adress).then((ok) => {
      visaMeddelande(ok ? 'Direktlänk kopierad: ' + adress : 'Direktlänk (kopiera från adressfältet): ' + adress);
    });
  };
  lankNod.addEventListener('click', valj);
  nod.addEventListener('click', (handelse) => {
    if (handelse.target.closest('a, button, input, select')) return;
    valj(handelse);
  });
}

