/*
 * Så hanterar jag data: in, omvandla, ut.
 * UPPDATERING 2026-12-10: inget ändrat här utom versionen. Version 1.21.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen. Version 1.20.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen. Version 1.19.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen. Version 1.18.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen. Version 1.17.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen. Version 1.16.
 * UPPDATERING 2026-12-09: inget ändrat här utom versionen (teckenläget finns i delat.js). Version 1.15.
 * UPPDATERING 2026-12-09: det samlade måttet kommer ur delat.js (inget ändrat här utom versionen). Version 1.14.
 * UPPDATERING 2026-12-09: växlingsknappar för tecknet på avvikelsen i Diagram 2. Version 1.13.
 * UPPDATERING 2026-12-09: BI-texten under Diagram 3 hämtas ur delat.js. Version 1.11.
 * UPPDATERING 2026-12-09: Input-zonen får klassen in (svagt gul). Version 1.10.
 * UPPDATERING 2026-12-09: data, hjälpfunktioner och ritning av tabell och kurva flyttade till delat.js, som bildspelet också använder. Version 1.9.
 * UPPDATERING 2026-12-09: extra ansvar i fetstil med förklaring vid hovring i Diagram 3. Version 1.6.
 * UPPDATERING 2026-12-09: Diagram 3, kedjan från indata via omvandling till rapporter i fyra organisationer. Version 1.5.
 * UPPDATERING 2026-12-09: direktlänk till varje rubrik, diagram och tabell: klick på rubriken kopierar adressen och visar # vid hovring. Version 1.3.
 * UPPDATERING 2026-12-09: pilar mellan stegen, etiketterna Input, Omvandling och Output, siffror i oordning in och i ordning i mitten. Version 1.2.
 * UPPDATERING 2026-12-09: tabell som bild och som exempel i Data ut, och Diagram 2 visar tabell och kurva bredvid varandra. Version 1.1.
 * UPPDATERING 2026-12-09: ny sida. Version 1.0.
 */

'use strict';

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
// Diagram 1: modellen
// ---------------------------------------------------------------------------

let aktivtFall = 'mitt';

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
  yta.appendChild(byggZon('in', 'in', fall.in));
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

function ritaPresentation() {
  const m = MATT[document.getElementById('matt').value];
  document.getElementById('teckenplats').hidden = m.verklig;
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

// ---------------------------------------------------------------------------
// Direktlänkar: klick på en rubrik, ett diagram- eller tabellnamn kopierar länken
// ---------------------------------------------------------------------------

function startaAnkare() {
  document.querySelectorAll('h1[id], h2[id], h3[id], caption[id], figcaption[id]').forEach((nod) => {
    if (nod.closest('.modal')) return;
    gorAnkarbar(nod, nod.id);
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
document.getElementById('biText').textContent = BI_TEXT;
document.getElementById('teckenplats').appendChild(byggTeckenval(ritaPresentation));
ritaPresentation();
startaForklaringar();
startaModal();
startaAnkare();
