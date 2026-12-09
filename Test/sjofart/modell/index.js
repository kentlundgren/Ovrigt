/*
 * Så hanterar jag data: in, omvandla, ut.
 * UPPDATERING 2026-12-09: extra ansvar i fetstil med förklaring vid hovring i Diagram 3. Version 1.6.
 * UPPDATERING 2026-12-09: Diagram 3, kedjan från indata via omvandling till rapporter i fyra organisationer. Version 1.5.
 * UPPDATERING 2026-12-09: direktlänk till varje rubrik, diagram och tabell: klick på rubriken kopierar adressen och visar # vid hovring. Version 1.3.
 * UPPDATERING 2026-12-09: pilar mellan stegen, etiketterna Input, Omvandling och Output, siffror i oordning in och i ordning i mitten. Version 1.2.
 * UPPDATERING 2026-12-09: tabell som bild och som exempel i Data ut, och Diagram 2 visar tabell och kurva bredvid varandra. Version 1.1.
 * UPPDATERING 2026-12-09: ny sida. Version 1.0.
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

// Tre exempel ur översättningstabellen (SBN till KOF), hämtade ur dess datafil.
const MAPPNING = [
  {
    sbn: '10025', namn: 'Valfisken Västra 1', kommentar: 'Tre verksamheter i en byggnad',
    kof: [['30011', 'Galleri'], ['30019', 'Benka-Dí'], ['30026', 'Bibliotek/Dagcentral']]
  },
  {
    sbn: '10035', namn: 'Hafreborg Museum', kommentar: 'Uppdelat på museet och museibutiken',
    kof: [['30018', 'Hafreborg Museum – Museet'], ['30027', 'Hafreborg Museum – Museibutiken']]
  },
  {
    sbn: '10047', namn: 'Jonsbergsskolan', kommentar: 'Sporthall och matsal i samma skola',
    kof: [['30002', 'Jonsbergsskolans Sporthall och BUDO'], ['30007', 'Jonsbergsskolans Matsal']]
  }
];

// ---------------------------------------------------------------------------
// Data: Diagram 2
// ---------------------------------------------------------------------------

const BESOK = [1800, 1900, 2100, 2000, 2200, 2150];
const KOSTNAD_BUDGET = [500, 500, 500, 520, 520, 520];
const KOSTNAD_UTFALL = [480, 510, 545, 500, 560, 575];

const MATT = {
  anlop: {
    verklig: true,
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
  kostnad: {
    verklig: false,
    titel: 'Illustration med påhittade tal (tkr)',
    etiketter: ['jan', 'feb', 'mar', 'apr', 'maj', 'jun'],
    serier: [
      { namn: 'Budget', v: KOSTNAD_BUDGET, farg: '#1a3a5c', streck: true },
      { namn: 'Utfall', v: KOSTNAD_UTFALL, farg: '#2f7d4a', streck: false }
    ],
    beraknad: {
      namn: 'Avvikelse',
      fn: (s, i) => { const a = s[1].v[i] - s[0].v[i]; return (a > 0 ? '+' : '') + a; },
      markera: (s, i) => s[1].v[i] > s[0].v[i]
    },
    fot: 'Påhittade tal som bara visar formen.'
  },
  nyckeltal: {
    verklig: false,
    titel: 'Illustration med påhittade tal (kr per besök)',
    etiketter: ['jan', 'feb', 'mar', 'apr', 'maj', 'jun'],
    serier: [
      { namn: 'Budget', v: KOSTNAD_BUDGET.map((b, i) => Math.round((b * 1000) / BESOK[i])), farg: '#1a3a5c', streck: true },
      { namn: 'Utfall', v: KOSTNAD_UTFALL.map((u, i) => Math.round((u * 1000) / BESOK[i])), farg: '#2f7d4a', streck: false }
    ],
    beraknad: {
      namn: 'Avvikelse',
      fn: (s, i) => { const a = s[1].v[i] - s[0].v[i]; return (a > 0 ? '+' : '') + a; },
      markera: (s, i) => s[1].v[i] > s[0].v[i]
    },
    fot: 'Påhittade tal som bara visar formen. Nyckeltal: kostnad delat med antal besök.'
  }
};

// ---------------------------------------------------------------------------
// Diagram 1: modellen
// ---------------------------------------------------------------------------

let aktivtFall = 'mitt';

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

function byggZon(klass, nyckel, zon) {
  const sektion = el('section', { class: 'zon ' + klass, 'aria-labelledby': 'zon_' + nyckel });
  const etikett = { in: '1  Input', mitten: '2  Omvandling', ut: '3  Output' }[nyckel];
  sektion.appendChild(el('p', { class: 'etikett', text: etikett }));
  sektion.appendChild(piktogram(nyckel));
  sektion.appendChild(el('h3', { id: 'zon_' + nyckel, text: zon.rubrik }));
  sektion.appendChild(el('p', { class: 'undertext', text: zon.under }));
  zon.noder.forEach((nod) => {
    const knapp = el('button', { type: 'button', class: 'nod', 'aria-pressed': 'false', text: nod.namn });
    knapp.addEventListener('click', () => visaNod(nod, knapp));
    sektion.appendChild(knapp);
  });
  return sektion;
}

function ritaModell() {
  const fall = FALL[aktivtFall];
  const yta = document.getElementById('modell');
  yta.textContent = '';
  yta.appendChild(byggZon('', 'in', fall.in));
  yta.appendChild(el('div', { class: 'pil', 'aria-hidden': 'true' }));
  yta.appendChild(byggZon('mitten', 'mitten', fall.mitten));
  yta.appendChild(el('div', { class: 'pil', 'aria-hidden': 'true' }));
  yta.appendChild(byggZon('', 'ut', fall.ut));
  const detalj = document.getElementById('detalj');
  detalj.textContent = '';
  detalj.appendChild(el('p', {
    class: 'tips',
    text: 'Välj en ruta i diagrammet för att se vad jag gjorde och vilka verktyg jag använde.'
  }));
}

function visaNod(nod, knapp) {
  document.querySelectorAll('.nod').forEach((n) => n.setAttribute('aria-pressed', 'false'));
  knapp.setAttribute('aria-pressed', 'true');
  const detalj = document.getElementById('detalj');
  detalj.textContent = '';
  detalj.appendChild(el('h3', { text: nod.rubrik }));
  const lista = el('ul');
  nod.punkter.forEach((p) => lista.appendChild(el('li', { text: p })));
  detalj.appendChild(lista);
  if (nod.bild) {
    detalj.appendChild(el('figure', { class: 'bildruta' }, [
      el('img', { src: nod.bild.src, alt: nod.bild.alt }),
      el('figcaption', { text: nod.bild.text })
    ]));
  }
  if (nod.lanka) {
    detalj.appendChild(el('p', { class: 'markering' }, [lank(nod.lanka.text, nod.lanka.href)]));
  }
  if (nod.hopp) {
    detalj.appendChild(el('p', {}, [el('a', { href: nod.hopp.href, text: nod.hopp.text })]));
  }
  if (nod.varning) {
    detalj.appendChild(el('p', { class: 'varning', text: nod.varning }));
  }
}

function valjFall(nyckel) {
  aktivtFall = nyckel;
  document.getElementById('fallMitt').setAttribute('aria-pressed', String(nyckel === 'mitt'));
  document.getElementById('fallSjo').setAttribute('aria-pressed', String(nyckel === 'sjo'));
  ritaModell();
}

// ---------------------------------------------------------------------------
// Diagram 2: samma data som tabell och som kurva
// ---------------------------------------------------------------------------

let presentation = 'bada';

function ritaTabell(m) {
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
  const ruta = el('div', { class: 'rull' });
  ruta.appendChild(tabell);
  ruta.appendChild(el('p', { class: 'forkl', text: m.fot }));
  return ruta;
}

function ritaKurva(m) {
  const ns = 'http://www.w3.org/2000/svg';
  const B = 640, H = 280, vänster = 64, höger = 16, topp = 16, botten = 40;
  const alla = m.serier.flatMap((s) => s.v);
  // Runda skalan till jämna tal (1, 2 eller 5 gånger en tiopotens).
  const spann = Math.max.apply(null, alla) - Math.min.apply(null, alla);
  const grov = Math.pow(10, Math.floor(Math.log10(spann / 3)));
  const steg = [1, 2, 5, 10].map((k) => k * grov).find((k) => spann / k <= 4) || grov * 10;
  const min = Math.floor((Math.min.apply(null, alla) - steg * 0.3) / steg) * steg;
  const max = Math.ceil((Math.max.apply(null, alla) + steg * 0.3) / steg) * steg;
  const n = m.etiketter.length;
  const x = (i) => vänster + (i * (B - vänster - höger)) / (n - 1);
  const y = (val) => H - botten - ((val - min) * (H - topp - botten)) / (max - min);
  const linje = (s) =>
    '<polyline fill="none" stroke="' + s.farg + '" stroke-width="3"' + (s.streck ? ' stroke-dasharray="7 5"' : '') +
    ' points="' + s.v.map((d, i) => x(i) + ',' + y(d)).join(' ') + '"/>' +
    s.v.map((d, i) => '<circle cx="' + x(i) + '" cy="' + y(d) + '" r="4" fill="' + (s.streck ? '#fff' : s.farg) +
      '" stroke="' + s.farg + '" stroke-width="2"/>').join('');
  const etiketter = m.etiketter.map((e, i) =>
    '<text x="' + x(i) + '" y="' + (H - 16) + '" text-anchor="middle" font-size="14" fill="#52606d">' + e + '</text>').join('');
  const skala = [min, (min + max) / 2, max].map((s) =>
    '<text x="' + (vänster - 6) + '" y="' + (y(s) + 4) + '" text-anchor="end" font-size="13" fill="#52606d">' + tal(s) + '</text>' +
    '<line x1="' + vänster + '" x2="' + (B - höger) + '" y1="' + y(s) + '" y2="' + y(s) + '" stroke="#e1e7ee"/>').join('');
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + B + ' ' + H);
  svg.setAttribute('class', 'linje');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Linjediagram: ' + m.titel + '.');
  svg.innerHTML = skala + m.serier.map(linje).join('') + etiketter;
  const forklaring = m.serier.map((s) => (s.streck ? 'Streckad linje och ihålig punkt: ' : 'Heldragen linje och fylld punkt: ') + s.namn.toLowerCase()).join('. ');
  const ruta = el('div');
  ruta.appendChild(svg);
  ruta.appendChild(el('p', { class: 'forkl', text: forklaring + '. ' + m.fot }));
  return ruta;
}

function ritaPresentation() {
  const m = MATT[document.getElementById('matt').value];
  const yta = document.getElementById('presentation');
  yta.textContent = '';
  if (presentation === 'bada') {
    yta.appendChild(el('div', { class: 'bada' }, [ritaTabell(m), ritaKurva(m)]));
  } else {
    yta.appendChild(presentation === 'tabell' ? ritaTabell(m) : ritaKurva(m));
  }
  document.getElementById('visaTabell').setAttribute('aria-pressed', String(presentation === 'tabell'));
  document.getElementById('visaKurva').setAttribute('aria-pressed', String(presentation === 'kurva'));
  document.getElementById('visaBada').setAttribute('aria-pressed', String(presentation === 'bada'));
}

// ---------------------------------------------------------------------------
// Tabell 1: översättningstabellen
// ---------------------------------------------------------------------------

function ritaMappning() {
  const kropp = document.getElementById('mappningRader');
  kropp.textContent = '';
  MAPPNING.forEach((m) => {
    const rad = el('tr', { class: 'klickbar', tabindex: '0', 'aria-expanded': 'false' });
    rad.appendChild(el('td', { text: m.sbn + ' ' + m.namn }));
    rad.appendChild(el('td', { class: 'tal', text: String(m.kof.length) }));
    rad.appendChild(el('td', { text: m.kommentar }));
    kropp.appendChild(rad);
    const barn = m.kof.map((k) => {
      const r = el('tr', { class: 'under', hidden: '' });
      r.appendChild(el('td', { text: '→ KOF ' + k[0] }));
      r.appendChild(el('td', { colspan: '2', text: k[1] }));
      kropp.appendChild(r);
      return r;
    });
    const vaxla = () => {
      const oppen = rad.getAttribute('aria-expanded') === 'true';
      rad.setAttribute('aria-expanded', String(!oppen));
      rad.classList.toggle('oppen', !oppen);
      barn.forEach((r) => { r.hidden = oppen; });
    };
    rad.addEventListener('click', vaxla);
    rad.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vaxla(); }
    });
  });
}

// ---------------------------------------------------------------------------
// Diagram 3: hela kedjan i fyra organisationer
// ---------------------------------------------------------------------------

const KEDJOR = [
  {
    org: 'Producerande företag: SCA',
    indata: 'Jeeves', omvandling: 'Agresso', rapporter: 'Excel-rapporter',
    ansvar: { indata: 'Jag var med i en utvecklingsgrupp för Jeeves.' },
    text: 'Jag var med i ERP-systemet Jeeves (produktionsdata) och i en utvecklingsgrupp för det. Datan fördes över till ekonomisystemet Agresso, och därifrån producerades rapporter i Excel.'
  },
  {
    org: 'Statlig myndighet: SiS',
    indata: 'Agresso', omvandling: 'QlikView', rapporter: 'Excel- och QlikView-rapporter',
    ansvar: { omvandling: 'Jag införde QlikView vid SiS institutioner i södra Sverige.' },
    text: 'Ekonomidata fanns i Agresso, omvandlades i QlikView och blev rapporter i Excel och i QlikView. Jag införde QlikView vid SiS institutioner i södra Sverige.'
  },
  {
    org: 'Landskrona stad',
    indata: 'UB4', omvandling: 'Planacy', rapporter: 'Stratsys-rapporter',
    ansvar: { omvandling: 'Jag var med och införde Planacy.' },
    text: 'Ekonomidata fanns i UB4, omvandlades i Planacy och blev rapporter i Stratsys. Jag var med och införde Planacy.'
  },
  {
    org: 'Simrishamns kommun',
    indata: 'Raindance', omvandling: 'Hypergene', rapporter: 'Rapporter i Word',
    ansvar: { omvandling: 'Jag gjorde alla enhetschefer mer förtrogna med Hypergene när prognoser, budget och annan information om verksamheten skulle matas in.' },
    text: 'Jag hämtade ekonomidata från Raindance, matade in ekonomi- och verksamhetsdata i Hypergene och skapade därifrån verksamhetsrapporter i Word. Rapporterna matades sedan in i ett diariesystem. Jag gjorde alla enhetschefer mer förtrogna med Hypergene när prognoser, budget och annan information om verksamheten skulle matas in.'
  }
];

function ritaKedjor() {
  const yta = document.getElementById('kedjor');
  yta.textContent = '';
  const chip = (klass, etikett, text, tips) => el('span', { class: 'chip ' + klass }, [
    el('small', { class: 'chipetikett', text: etikett }),
    tips ? el('b', { class: 'term', 'data-tip': tips, text: text }) : el('span', { class: 'chiptext', text: text })
  ]);
  KEDJOR.forEach((k, i) => {
    const text = el('p', { class: 'kedjatext', id: 'kedjatext' + i, hidden: '', text: k.text });
    const rad = el('button', {
      type: 'button', class: 'kedjarad', 'aria-expanded': 'false', 'aria-controls': 'kedjatext' + i
    }, [
      el('span', { class: 'kedjaorg', text: k.org }),
      chip('in', 'Indata', k.indata, k.ansvar.indata),
      el('span', { class: 'kedjapil', 'aria-hidden': 'true' }),
      chip('mitten', 'Omvandling', k.omvandling, k.ansvar.omvandling),
      el('span', { class: 'kedjapil', 'aria-hidden': 'true' }),
      chip('ut', 'Rapporter', k.rapporter, k.ansvar.rapporter)
    ]);
    rad.addEventListener('click', () => {
      const oppen = rad.getAttribute('aria-expanded') === 'true';
      rad.setAttribute('aria-expanded', String(!oppen));
      text.hidden = oppen;
    });
    yta.appendChild(rad);
    yta.appendChild(text);
  });
}

// ---------------------------------------------------------------------------
// Förklaringar (tryck på mobil) och teknikrutan
// ---------------------------------------------------------------------------

function startaForklaringar() {
  document.querySelectorAll('.term').forEach((t) => {
    t.addEventListener('click', () => t.classList.toggle('visa'));
    t.addEventListener('blur', () => t.classList.remove('visa'));
  });
}

function startaModal() {
  const overlay = document.getElementById('modalOverlay');
  const stang = () => overlay.classList.remove('show');
  document.getElementById('techBtn').addEventListener('click', () => overlay.classList.add('show'));
  document.getElementById('modalStang').addEventListener('click', stang);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) stang(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') stang(); });
}

// ---------------------------------------------------------------------------
// Direktlänkar: klick på en rubrik, ett diagram- eller tabellnamn kopierar länken
// ---------------------------------------------------------------------------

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

function startaAnkare() {
  const mal = document.querySelectorAll('h1[id], h2[id], h3[id], caption[id], figcaption[id]');
  mal.forEach((nod) => {
    if (nod.closest('.modal')) return;
    const id = nod.id;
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
  });
}

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------

document.getElementById('fallMitt').addEventListener('click', () => valjFall('mitt'));
document.getElementById('fallSjo').addEventListener('click', () => valjFall('sjo'));
document.getElementById('visaTabell').addEventListener('click', () => { presentation = 'tabell'; ritaPresentation(); });
document.getElementById('visaKurva').addEventListener('click', () => { presentation = 'kurva'; ritaPresentation(); });
document.getElementById('visaBada').addEventListener('click', () => { presentation = 'bada'; ritaPresentation(); });
document.getElementById('matt').addEventListener('change', ritaPresentation);

ritaModell();
ritaPresentation();
ritaMappning();
ritaKedjor();
startaForklaringar();
startaModal();
startaAnkare();
