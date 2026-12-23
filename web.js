// Mapa je v souboru první, aby ji nezastavila chyba v ostatních částech.
// Živá mapa OpenStreetMap. Načte se, až když k ní člověk doroluje.
// Dokud neběží (nebo když je bez připojení), je vidět obrázek mapy.
const KRAMEK = [49.7427611, 13.5958822];
const ram = document.querySelector('.mapa');

function spustMapu() {
  const styl = document.createElement('link');
  styl.rel = 'stylesheet';
  styl.href = 'vendor/leaflet.css';
  // Na začátek hlavičky, aby úpravy vzhledu mapy ve styl.css měly přednost.
  document.head.prepend(styl);
  const skript = document.createElement('script');
  skript.src = 'vendor/leaflet.js';
  skript.onload = () => {
    const mapa = L.map('ziva-mapa', { zoomControl: false, scrollWheelZoom: false, attributionControl: false }).setView(KRAMEK, 18);
    L.control.zoom({ zoomInTitle: 'Přiblížit', zoomOutTitle: 'Oddálit' }).addTo(mapa);
    const dlazdice = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxNativeZoom: 19, // podrobnější dlaždice OpenStreetMap nemá, dál se jen zvětšují
      maxZoom: 20,
      referrerPolicy: 'strict-origin-when-cross-origin'
    }).addTo(mapa);
    dlazdice.once('tileload', () => ram.classList.add('bezi'));
    const ikona = L.divIcon({
      html: '<div class="spendlik"><svg aria-hidden="true"><use href="#mono"/></svg></div>',
      iconSize: [58, 72], iconAnchor: [29, 72], popupAnchor: [0, -68]
    });
    L.marker(KRAMEK, { icon: ikona, title: 'Krásný krámek', alt: 'Krásný krámek' }).addTo(mapa)
      .bindPopup('<strong>Krásný krámek</strong><br>Masarykovo náměstí 86<br>337 01 Rokycany');
  };
  document.body.append(skript);
}
// Z disku (file://) server OpenStreetMap dlaždice nevydá, tam zůstane obrázek.
if (location.protocol.startsWith('http')) {
  const hlidac = new IntersectionObserver(z => {
    if (z.some(x => x.isIntersecting)) { hlidac.disconnect(); spustMapu(); }
  }, { rootMargin: '300px' });
  hlidac.observe(ram);
}

// Zvětšení fotek
const dialog = document.getElementById('zvetseni');
const velka = dialog.querySelector('img');
let aktualni = 0;
const nactene = () => [...document.querySelectorAll('.fotky img')];
function ukaz(i) {
  const f = nactene();
  aktualni = (i + f.length) % f.length;
  velka.src = f[aktualni].src;
  velka.alt = f[aktualni].alt;
}
document.querySelector('.fotky').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  ukaz(nactene().indexOf(b.querySelector('img')));
  dialog.showModal();
});
dialog.querySelector('.zpet').onclick = () => ukaz(aktualni - 1);
dialog.querySelector('.dalsi').onclick = () => ukaz(aktualni + 1);
dialog.querySelector('.zavrit').onclick = () => dialog.close();
velka.onclick = () => dialog.close();
dialog.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') ukaz(aktualni - 1);
  if (e.key === 'ArrowRight') ukaz(aktualni + 1);
});

// Střídání citátů z recenzí. Zastaví ho tlačítko i ruční listování,
// počká při najetí myší. Při omezených animacích se samo nespustí.
const citaty = [...document.querySelectorAll('.citaty blockquote')];
const ovladani = document.querySelector('.ovladani');
const pauza = ovladani.querySelector('.pauza');
let citat = 0;
let bezi = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function ukazCitat(i) {
  citaty[citat].classList.remove('videt');
  citat = (i + citaty.length) % citaty.length;
  citaty[citat].classList.add('videt');
}
function nastavStridani(ano) {
  bezi = ano;
  pauza.classList.toggle('stoji', !ano);
  pauza.setAttribute('aria-label', ano ? 'Zastavit střídání' : 'Spustit střídání');
}
pauza.onclick = () => nastavStridani(!bezi);
ovladani.querySelector('.predchozi').onclick = () => { nastavStridani(false); ukazCitat(citat - 1); };
ovladani.querySelector('.nasledujici').onclick = () => { nastavStridani(false); ukazCitat(citat + 1); };
setInterval(() => {
  if (bezi && !document.hidden && !document.querySelector('.citaty:hover')) ukazCitat(citat + 1);
}, 6000);
nastavStridani(bezi);
const rozbalit = ovladani.querySelector('.rozbalit');
const vsechny = document.getElementById('vsechny-recenze');
const popisek = rozbalit.textContent;
rozbalit.onclick = () => {
  vsechny.hidden = !vsechny.hidden;
  rozbalit.setAttribute('aria-expanded', !vsechny.hidden);
  rozbalit.textContent = vsechny.hidden ? popisek : 'Skrýt recenze';
};
ovladani.hidden = false;
