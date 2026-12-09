/*
 * Bildspel: så hanterar jag data (in, omvandla, ut).
 * UPPDATERING 2026-12-09: kurvan (delat.js) visar budget, utfall och avvikelse tydligare. Version 1.7.
 * UPPDATERING 2026-12-10: inget ändrat här utom versionen. Version 1.16.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen. Version 1.15.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen. Version 1.14.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen. Version 1.13.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen. Version 1.12.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen. Version 1.11.
 * UPPDATERING 2026-12-09: teckenläget Minus = bättre än budget (delat.js). Version 1.10.
 * UPPDATERING 2026-12-09: samlat mått (delat.js) visas som tabell med månader i kolumner och tre diagram i samma bild. Version 1.9.
 * UPPDATERING 2026-12-09: kostnader, intäkter, resultat och kostnad per besök; växlingsbart tecken på avvikelsen med källor. Version 1.8.
 * UPPDATERING 2026-12-09: förklaring av BI-system under Diagram 3; lyssnar också på hashchange. Version 1.6.
 * UPPDATERING 2026-12-09: indata i svagt gult, med en rad som förklarar det. Version 1.5.
 * UPPDATERING 2026-12-09: huvudbilder är Diagram 1 och Data ut (Ut); övriga, även Diagram 3, är underbilder; pilar och svep går bara mellan huvudbilderna. Version 1.3.
 * UPPDATERING 2026-12-09: svepet kräver 40 px i sidled och tar inte tabeller som bara är rullbara; version 1.1.
 * UPPDATERING 2026-12-09: ny sida. Version 1.0.
 * Texter och siffror kommer ur ../delat.js, samma som modellsidan.
 */

'use strict';

// ---------------------------------------------------------------------------
// Vilka rutor i Diagram 1 som har en berättelse (bild) att gå till
// ---------------------------------------------------------------------------

const BERATTELSE = {
  chef: 'NyChef',
  bad: 'Utomhusbad',
  it: 'Diagram3',
  bi: 'Diagram3',
  tabellut: 'Ut',
  kurva: 'Ut'
};

// Rutor som inte tas med i bildspelet (för svåra att förklara på en bild).
const UTAN_BILD = ['tabell'];

const FALLET = FALL.mitt;
const nodMed = (id) => ['in', 'mitten', 'ut']
  .flatMap((z) => FALLET[z].noder).find((n) => n.id === id);

// Huvudbilder: pilar, svep och siffertangenter går bara mellan dessa.
// Alla andra bilder är underbilder som nås genom att klicka i en huvudbild.
const HUVUD = ['Diagram1', 'Ut'];

// ---------------------------------------------------------------------------
// Byggstenar
// ---------------------------------------------------------------------------

function bild(id, rubrik, tillbaka, barn) {
  const sektion = el('section', { class: 'bild' + (HUVUD.includes(id) ? ' huvud' : ' under'), id: id, 'aria-label': rubrik });
  const h2 = el('h2', { text: rubrik });
  sektion.appendChild(h2);
  if (tillbaka) {
    sektion.appendChild(el('a', { class: 'tillbaka', href: '#' + tillbaka.id, 'data-till': tillbaka.id, text: '← ' + tillbaka.text }));
  }
  barn.forEach((b) => sektion.appendChild(b));
  gorAnkarbar(h2, id);
  return sektion;
}

function lankRuta(text, mal) {
  return el('a', { class: 'nod nod-lank', href: '#' + mal, 'data-till': mal, text: text });
}

function kallrad(text) {
  return el('p', { class: 'kalla', text: text });
}

/** Ett steg i kedjan (en rad) som tre rutor med pilar, med en markerad ruta. */
function kedjerad(k, markera) {
  const ruta = (klass, etikett, text, vilken) => el('span', {
    class: 'chip ' + klass + (markera === vilken ? ' vald' : '')
  }, [el('small', { class: 'chipetikett', text: etikett }), el('span', { class: 'chiptext', text: text })]);
  return el('div', { class: 'kedjerad' }, [
    ruta('in', 'Indata', k.indata, 'indata'),
    el('span', { class: 'kedjapil', 'aria-hidden': 'true' }),
    ruta('mitten', 'Omvandling', k.omvandling, 'omvandling'),
    el('span', { class: 'kedjapil', 'aria-hidden': 'true' }),
    ruta('ut', 'Rapporter', k.rapporter, 'rapporter')
  ]);
}

// ---------------------------------------------------------------------------
// Bild 1: Diagram 1, modellen
// ---------------------------------------------------------------------------

function modellbild() {
  const zoner = [['in', '1  Input'], ['mitten', '2  Omvandling'], ['ut', '3  Output']];
  const rad = el('div', { class: 'modell' });
  zoner.forEach(([nyckel, etikett], i) => {
    const zon = FALLET[nyckel];
    const sektion = el('div', { class: 'zon' + (nyckel === 'mitten' ? ' mitten' : '') + (nyckel === 'in' ? ' in' : '') }, [
      el('p', { class: 'etikett', text: etikett }),
      piktogram(nyckel),
      el('h3', { text: zon.rubrik }),
      el('p', { class: 'undertext', text: zon.under })
    ]);
    zon.noder.filter((n) => !UTAN_BILD.includes(n.id)).forEach((n) => {
      sektion.appendChild(BERATTELSE[n.id]
        ? lankRuta(n.namn, BERATTELSE[n.id])
        : el('span', { class: 'nod nod-plain', text: n.namn }));
    });
    rad.appendChild(sektion);
    if (i < 2) rad.appendChild(el('div', { class: 'pil', 'aria-hidden': 'true' }));
  });
  return bild('Diagram1', 'Så hanterar jag data: in, omvandla, ut', null, [
    el('p', { class: 'lead', text: 'En så kallad input-output-modell av hur jag går tillväga. Rutor med en pil öppnar en berättelse.' }),
    rad,
    el('p', { class: 'not', text: 'Svagt gult markerar indata, som i mina kalkyler.' }),
    kallrad('Modell: input-output-modell, se Wikipedia (u.å.a), IPO model, en.wikipedia.org/wiki/IPO_model.')
  ]);
}

// ---------------------------------------------------------------------------
// Berättelsebilder: en ny chef, utomhusbadet
// ---------------------------------------------------------------------------

function berattelse(id, rubrik, nod) {
  const steg = nod.punkter.filter((p) => /^\d\.\s/.test(p));
  const ovriga = nod.punkter.filter((p) => !/^\d\.\s/.test(p));
  const intro = ovriga[0];
  const lardom = ovriga.length > 1 ? ovriga[ovriga.length - 1] : null;
  const kort = steg.map((s) => el('div', { class: 'steg' }, [
    el('b', { class: 'stegnr', text: s.slice(0, 1) }),
    el('p', { text: s.replace(/^\d\.\s/, '') })
  ]));
  return bild(id, rubrik, { id: 'Diagram1', text: 'Tillbaka till modellen' }, [
    el('p', { class: 'lead', text: intro }),
    el('div', { class: 'stegrad' }, kort),
    lardom ? el('p', { class: 'lardom', text: lardom }) : el('span')
  ]);
}

// ---------------------------------------------------------------------------
// Bild: Data ut, samma data som tabell och kurva
// ---------------------------------------------------------------------------

let valtMatt = 'anlop';

function utbild() {
  const yta = el('div', { class: 'bada', id: 'utyta' });
  const knappar = el('div', { class: 'val', role: 'group', 'aria-label': 'Välj data' });
  Object.keys(MATT).forEach((nyckel) => {
    const k = el('button', { type: 'button', 'data-matt': nyckel, 'aria-pressed': String(nyckel === valtMatt), text: MATT[nyckel].etikett });
    k.addEventListener('click', () => { valtMatt = nyckel; ritaUt(); });
    knappar.appendChild(k);
  });
  return bild('Ut', 'Samma data, olika sätt att visa den', null, [
    el('p', { class: 'lead', text: 'Tabellen passar den som vill läsa av exakta värden, kurvan den som vill se utvecklingen. Ingen form är bättre än den andra: olika utformning passar olika personer.' }),
    knappar,
    el('div', { id: 'teckenplats' }, [byggTeckenval(ritaUt)]),
    yta,
    el('p', { class: 'not', text: 'I rapporter: min erfarenhet är att många BI-system är bra på att presentera data som tabeller, men att det är svårare att få fram diagram och grafer som passar mottagaren.' }),
    el('p', { class: 'kalla' }, [
      document.createTextNode('Anlöpen: Sjöfartsverket (2026), Årsredovisning 2025, Tabell 1 s. 34. Procent är mina beräkningar. Inte kvalitetssäkrat: kontrollera mot källan. Om tecknet på avvikelsen: se '),
      lank('Metabase (u.å.)', 'https://www.metabase.com/metrics/budget-variance'),
      document.createTextNode(', '),
      lank('Wikipedia (u.å.b)', 'https://en.wikipedia.org/wiki/Variance_(accounting)'),
      document.createTextNode(' och '),
      lank('Sala kommun (2026)', 'https://www.sala.se/resources/files/%2F_Nystruktur%2FProtokoll-kallelser%2FPolitisk%20organisation%2FV%C3%A5rd-%20och%20omsorgsn%C3%A4mnd%2F2026%2FSAN%202026-04-16%2F/M%C3%A5nadsuppf%C3%B6ljning%20t%20o%20m%20mars%202026.pdf'),
      document.createTextNode('. Källförteckning på modellsidan.')
    ])
  ]);
}

function ritaUt() {
  const m = MATT[valtMatt];
  document.getElementById('teckenplats').hidden = m.verklig;
  const yta = document.getElementById('utyta');
  yta.textContent = '';
  yta.appendChild(ritaTabell(m));
  yta.appendChild(ritaKurva(m));
  document.querySelectorAll('[data-matt]').forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.matt === valtMatt)));
}

// ---------------------------------------------------------------------------
// Diagram 3: hela kedjan, och en bild per fetmarkerad ruta
// ---------------------------------------------------------------------------

function kedjebild() {
  const rubrikrad = el('div', { class: 'kedjehuvud', 'aria-hidden': 'true' }, [
    el('span'), el('span', { text: 'Indata' }), el('span'), el('span', { text: 'Omvandling' }), el('span'), el('span', { text: 'Rapporter' })
  ]);
  const rader = KEDJOR.map((k) => {
    const chip = (klass, etikett, text, tips) => {
      const innehall = [el('small', { class: 'chipetikett', text: etikett })];
      if (tips) {
        innehall.push(el('b', { class: 'chiptext', text: text + ' →' }));
        return el('a', { class: 'chip ' + klass + ' chip-lank', href: '#' + k.slide, 'data-till': k.slide }, innehall);
      }
      innehall.push(el('span', { class: 'chiptext', text: text }));
      return el('span', { class: 'chip ' + klass }, innehall);
    };
    return el('div', { class: 'kedjarad' }, [
      el('span', { class: 'kedjaorg', text: k.org }),
      chip('in', 'Indata', k.indata, k.ansvar.indata),
      el('span', { class: 'kedjapil', 'aria-hidden': 'true' }),
      chip('mitten', 'Omvandling', k.omvandling, k.ansvar.omvandling),
      el('span', { class: 'kedjapil', 'aria-hidden': 'true' }),
      chip('ut', 'Rapporter', k.rapporter, k.ansvar.rapporter)
    ]);
  });
  return bild('Diagram3', 'Hela kedjan: från indata till rapport', { id: 'Diagram1', text: 'Tillbaka till modellen' }, [
    el('p', { class: 'lead', text: 'Jag är van vid att ta ansvar för hela kedjan av data: från indata, via omvandling, till rapporter.' }),
    el('p', { class: 'not', text: BI_TEXT }),
    rubrikrad,
    el('div', { class: 'kedjor' }, rader),
    kallrad('Fetstil och pil: där jag hade ett extra ansvar. Klicka för att läsa vilket.')
  ]);
}

function ansvarsbild(k) {
  const steg = ['indata', 'omvandling', 'rapporter'].find((s) => k.ansvar[s]);
  const namn = k[steg];
  const barn = [
    kedjerad(k, steg),
    el('p', { class: 'stortcitat', text: k.ansvar[steg] })
  ];
  if (k.extra) barn.push(el('p', { class: 'lead', text: k.extra }));
  barn.push(el('p', { class: 'not', text: k.text }));
  return bild(k.slide, namn + ': ' + k.org, { id: 'Diagram3', text: 'Tillbaka till hela kedjan' }, barn);
}

// ---------------------------------------------------------------------------
// Ordning och bläddring
// ---------------------------------------------------------------------------

function byggBilder() {
  const yta = document.getElementById('bilder');
  [
    modellbild(),
    berattelse('NyChef', nodMed('chef').rubrik, nodMed('chef')),
    berattelse('Utomhusbad', nodMed('bad').rubrik, nodMed('bad')),
    utbild(),
    kedjebild()
  ].concat(KEDJOR.map(ansvarsbild)).forEach((b) => yta.appendChild(b));
  ritaUt();
}

let bilder = [];
let nu = 0;

function till(id, skjutIn) {
  let i = bilder.findIndex((b) => b.id === id);
  if (i < 0) i = 0;
  nu = i;
  bilder.forEach((b, n) => b.classList.toggle('visas', n === nu));
  const huvud = HUVUD.indexOf(bilder[nu].id);
  const bak = document.getElementById('bak');
  const fram = document.getElementById('fram');
  document.getElementById('raknare').textContent = huvud >= 0 ? (huvud + 1) + ' av ' + HUVUD.length : 'Underbild';
  bak.disabled = huvud === 0;
  fram.disabled = huvud < 0 || huvud === HUVUD.length - 1;
  bak.setAttribute('aria-label', huvud >= 0 ? 'Föregående huvudbild' : 'Tillbaka');
  if (skjutIn && location.hash !== '#' + bilder[nu].id) history.pushState(null, '', '#' + bilder[nu].id);
  bilder[nu].scrollTop = 0;
}

function steg(d) {
  const huvud = HUVUD.indexOf(bilder[nu].id);
  if (huvud < 0) {
    // Underbild: bakåt går tillbaka dit man kom från, framåt gör ingenting.
    const t = bilder[nu].querySelector('.tillbaka');
    if (d < 0 && t) till(t.dataset.till, true);
    return;
  }
  const i = huvud + d;
  if (i >= 0 && i < HUVUD.length) till(HUVUD[i], true);
}

function startaBladdring() {
  bilder = [...document.querySelectorAll('.bild')];
  document.getElementById('bak').addEventListener('click', () => steg(-1));
  document.getElementById('fram').addEventListener('click', () => steg(1));
  document.addEventListener('click', (e) => {
    const l = e.target.closest('[data-till]');
    if (!l) return;
    e.preventDefault();
    till(l.dataset.till, true);
  });
  window.addEventListener('popstate', () => till(location.hash.slice(1), false));
  window.addEventListener('hashchange', () => till(location.hash.slice(1), false));
  document.getElementById('helskarm').addEventListener('click', () => (
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()));

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.getElementById('modalOverlay').classList.contains('show')) return;
    if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && e.target.tagName !== 'BUTTON')) { e.preventDefault(); steg(1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); steg(-1); }
    else if (e.key === 'f' || e.key === 'F') document.getElementById('helskarm').click();
    else if (e.key === 'b' || e.key === 'B') { const t = bilder[nu].querySelector('.tillbaka'); if (t) t.click(); }
    else if (/^[1-9]$/.test(e.key) && HUVUD[+e.key - 1]) till(HUVUD[+e.key - 1], true);
  });

  // Svep åt vänster och höger med tummen. Hela skärmen räknas, utom en tabell som själv går att rulla i sidled.
  let sx = null; let sy = 0; let st = 0;
  const rullbar = (nod) => {
    const r = nod.closest && nod.closest('.rull');
    return !!r && r.scrollWidth > r.clientWidth + 1;
  };
  document.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1 || rullbar(e.target) || document.getElementById('modalOverlay').classList.contains('show')) { sx = null; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now();
  }, { passive: true });
  document.addEventListener('touchcancel', () => { sx = null; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - sx; const dy = t.clientY - sy; sx = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2 && Date.now() - st < 1000) steg(dx < 0 ? 1 : -1);
  }, { passive: true });
}

function startaModal() {
  const overlay = document.getElementById('modalOverlay');
  const stang = () => overlay.classList.remove('show');
  document.getElementById('techBtn').addEventListener('click', () => overlay.classList.add('show'));
  document.getElementById('modalStang').addEventListener('click', stang);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) stang(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') stang(); });
}

byggBilder();
startaBladdring();
startaModal();
till(location.hash.slice(1) || 'Diagram1', false);
