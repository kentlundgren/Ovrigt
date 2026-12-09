/*
 * Visning i fast ordning.
 * UPPDATERING 2026-12-09: steg 5 heter Input-output-modell och visar bildspelet, steg 6 visar bild 1 i sjöfartens bildspel. Version 1.1.
 * UPPDATERING 2026-12-09: ny sida. Version 1.0.
 *
 * Ändra ordningen här: en rad per steg. "namn" syns i stegraden, "url" är sidan som visas.
 */

'use strict';

const BAS = 'https://kentlundgren.github.io/Ovrigt/Test/sjofart/';

const STEG = [
  { namn: 'Jeeves', url: BAS + 'modell/bildspel/#Jeeves' },
  { namn: 'QlikView', url: BAS + 'modell/bildspel/#QlikView' },
  { namn: 'Utomhusbadet', url: BAS + 'modell/bildspel/#Utomhusbad' },
  { namn: 'Hela kedjan', url: BAS + 'modell/bildspel/#Diagram3' },
  { namn: 'Input-output-modell', url: BAS + 'modell/bildspel/' },
  { namn: 'Sjöfarten i siffror, i olika format', url: BAS + 'bildspel/#1' }
];

let nu = 0;

function visa(i, skjutIn) {
  nu = Math.max(0, Math.min(STEG.length - 1, i));
  const steg = STEG[nu];
  const ram = document.getElementById('ram');
  ram.textContent = '';
  const iframe = document.createElement('iframe');
  iframe.title = steg.namn;
  iframe.src = steg.url;
  iframe.setAttribute('loading', 'eager');
  ram.appendChild(iframe);
  document.querySelectorAll('#steglista button').forEach((k, n) => {
    k.setAttribute('aria-current', n === nu ? 'step' : 'false');
  });
  document.getElementById('raknare').textContent = (nu + 1) + ' av ' + STEG.length + ': ' + steg.namn;
  document.getElementById('bak').disabled = nu === 0;
  document.getElementById('fram').disabled = nu === STEG.length - 1;
  document.getElementById('nyFlik').href = steg.url;
  if (skjutIn) history.replaceState(null, '', '#' + (nu + 1));
}

function byggLista() {
  const lista = document.getElementById('steglista');
  STEG.forEach((s, i) => {
    const li = document.createElement('li');
    const k = document.createElement('button');
    k.type = 'button';
    k.textContent = (i + 1) + '  ' + s.namn;
    k.addEventListener('click', () => visa(i, true));
    li.appendChild(k);
    lista.appendChild(li);
  });
}

function start() {
  byggLista();
  document.getElementById('bak').addEventListener('click', () => visa(nu - 1, true));
  document.getElementById('fram').addEventListener('click', () => visa(nu + 1, true));
  document.getElementById('helskarm').addEventListener('click', () => (
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()));
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.getElementById('modalOverlay').classList.contains('show')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && e.target.tagName !== 'BUTTON')) { e.preventDefault(); visa(nu + 1, true); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); visa(nu - 1, true); }
    else if (e.key === 'f' || e.key === 'F') document.getElementById('helskarm').click();
    else if (/^[1-9]$/.test(e.key) && STEG[+e.key - 1]) visa(+e.key - 1, true);
  });
  window.addEventListener('hashchange', () => visa((parseInt(location.hash.slice(1), 10) || 1) - 1, false));

  const overlay = document.getElementById('modalOverlay');
  const stang = () => overlay.classList.remove('show');
  document.getElementById('techBtn').addEventListener('click', () => overlay.classList.add('show'));
  document.getElementById('modalStang').addEventListener('click', stang);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) stang(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') stang(); });

  visa((parseInt(location.hash.slice(1), 10) || 1) - 1, false);
}

start();
