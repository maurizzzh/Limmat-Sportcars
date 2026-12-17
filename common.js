/* =========================================================
   Limmat Sportcars — gemeinsame Daten & Funktionen (alle Seiten)
   Fahrzeuge / Preise unten in CARS pflegen.
   ========================================================= */
const PHONE_WA = '41764739585';
const EMAIL = 'info@limmat-sportcars.ch';
const CDN = 'https://www.limmat-sportcars.ch/cdn/shop/files/';
// Bilder aus dem Shop (CDN) oder lokal aus assets/
const img = (file, w = 900) => (file.startsWith('assets/') ? file : `${CDN}${file}${file.includes('?') ? '&' : '?'}width=${w}`);
// Platzhalter, bis Fotos da sind
const NO_PHOTO = ['assets/fragezeichen.svg'];

const DURATIONS = [
  { key: '3h', label: '3 Std.' },
  { key: '6h', label: '6 Std.' },
  { key: '12h', label: '12 Std.' },
  { key: '24h', label: '24 Std.' },
  { key: '48h', label: '48 Std.' },
  { key: 'week', label: 'Mo – Fr' },
];

const TYPES = ['SUV', 'Supersportwagen', 'Sportwagen'];

/* images: erstes Bild = Titelbild (Aussenansicht), danach weitere Aussen-, dann Innenaufnahmen.
   prices: null = «Preis auf Anfrage» (nicht im Preisrechner) */
const CARS = [
  {
    id: 'huracan', brand: 'Lamborghini', model: 'Huracán', type: 'Supersportwagen', name: 'Lamborghini Huracán',
    spec: 'V10 Saugmotor · Mittelmotor',
    prices: { '3h': 450, '6h': 750, '12h': 1200, '24h': 1800, '48h': 2500, week: 2400 },
    images: ['DesignohneTitel_2_b98c2d23-f60e-49a6-95c8-465f52f4f975.png?v=1781161709', 'DesignohneTitel_1_76ced94f-06f6-452e-89bb-4a3bcbadcede.png?v=1781161702', 'DSC5416.jpg?v=1763497606', 'DSC5422.jpg?v=1763497606'],
  },
  {
    id: 'huracanspyder', brand: 'Lamborghini', model: 'Huracán Spyder', type: 'Supersportwagen', name: 'Lamborghini Huracán Spyder',
    spec: 'V10 Saugmotor · Cabrio',
    prices: null,
    images: NO_PHOTO,
  },
  {
    id: 'urus', brand: 'Lamborghini', model: 'Urus Novitec', type: 'SUV', name: 'Lamborghini Urus Novitec',
    spec: 'V8 Biturbo · Allrad · Novitec',
    prices: { '3h': 450, '6h': 750, '12h': 1300, '24h': 1900, '48h': 2700, week: 2500 },
    images: ['11.jpg?v=1775680826', '12.jpg?v=1775680826', '13.jpg?v=1775680826', '14.jpg?v=1775680826'],
  },
  {
    id: 'mclaren', brand: 'McLaren', model: '570S', type: 'Supersportwagen', name: 'McLaren 570S',
    spec: '570 PS · V8 Biturbo · Mittelmotor',
    prices: { '3h': 380, '6h': 580, '12h': 880, '24h': 1380, '48h': 2180, week: 1580 },
    images: ['46_7b588645-18b5-43df-88ce-8ac8b80e7737.png?v=1789215509', '44_b107e8fc-5d83-469f-8791-72e2cb59a690.png?v=1789215509', 'DSC3393.jpg?v=1756422803', 'DSC3395.jpg?v=1756422880'],
  },
  {
    id: 'mclaren720', brand: 'McLaren', model: '720S', type: 'Supersportwagen', name: 'McLaren 720S',
    spec: '720 PS · V8 Biturbo · Mittelmotor',
    prices: { '3h': 450, '6h': 750, '12h': 1300, '24h': 1900, '48h': 2700, week: 2400 },
    images: ['assets/fahrzeuge/mclaren-720s-1.jpg', 'assets/fahrzeuge/mclaren-720s-2.jpg', 'assets/fahrzeuge/mclaren-720s-3.jpg', 'assets/fahrzeuge/mclaren-720s-4.jpg', 'assets/fahrzeuge/mclaren-720s-5.jpg', 'assets/fahrzeuge/mclaren-720s-6.jpg'],
  },
  {
    id: 'r8', brand: 'Audi', model: 'R8 V10+ Coupé', type: 'Supersportwagen', name: 'Audi R8 V10+ Coupé',
    spec: 'V10 Saugmotor · quattro · Mittelmotor',
    prices: { '3h': 380, '6h': 580, '12h': 880, '24h': 1380, '48h': 2180, week: 1580 },
    images: ['assets/fahrzeuge/r8-coupe-1.jpg', 'assets/fahrzeuge/r8-coupe-2.jpg', 'assets/fahrzeuge/r8-coupe-3.jpg', 'assets/fahrzeuge/r8-coupe-4.jpg'],
  },
  {
    id: 'r8spyder', brand: 'Audi', model: 'R8 V10+ Spyder', type: 'Supersportwagen', name: 'Audi R8 V10+ Spyder',
    spec: 'V10 Saugmotor · quattro · Cabrio',
    prices: { '3h': 380, '6h': 580, '12h': 880, '24h': 1380, '48h': 2180, week: 1580 },
    images: NO_PHOTO,
  },
  {
    id: 'g63', brand: 'Mercedes', model: 'G63 AMG Brabus', type: 'SUV', name: 'Mercedes G63 AMG Brabus',
    spec: 'V8 Biturbo · 4MATIC · Brabus',
    prices: { '3h': 380, '6h': 580, '12h': 880, '24h': 1380, '48h': 2180, week: 1580 },
    images: ['DesignohneTitel_32.png?v=1789216381', '38_84e53b62-910a-45a2-8fba-4ecae3b0afd5.png?v=1789213983', '42_47b6191d-875d-445a-b739-93d31124c3db.png?v=1789214153', '41_b5b4085f-212f-4d25-bf8d-5bb3701dedce.png?v=1789214153', '35_f75a89dd-7bda-4a65-b7fa-76c13be4ee5f.png?v=1789213983', '36_977f0b98-a25a-4e17-b571-3068b5c85080.png?v=1789213984', '37_112d3112-92d3-4f17-a900-e7d82e0f0b83.png?v=1789213983', '40_afb71edb-cfd5-49c4-8133-b509d09d2557.png?v=1789214153', '43_59e6c312-1c61-462b-8fc2-f7e8041fbd29.png?v=1789214153'],
  },
  {
    id: 'm5', brand: 'BMW', model: 'M5', type: 'Sportwagen', name: 'BMW M5',
    spec: 'V8 Biturbo · ohne OPF',
    prices: null,
    images: NO_PHOTO,
  },
  {
    id: 'cls63', brand: 'Mercedes', model: 'CLS63 S AMG', type: 'Sportwagen', name: 'Mercedes CLS63 S AMG',
    spec: 'V8 Biturbo · AMG',
    prices: null,
    images: NO_PHOTO,
  },
  {
    id: 'rs6', brand: 'Audi', model: 'RS6', type: 'Sportwagen', name: 'Audi RS6',
    spec: 'V8 Biturbo · quattro · Avant',
    prices: { '3h': 280, '6h': 450, '12h': 620, '24h': 890, '48h': 1590, week: 1190 },
    images: ['DSC5762.jpg?v=1749229028', 'DSC5763.jpg?v=1749229030', 'DSC5766.jpg?v=1749229032', 'DSC5770.jpg?v=1749229035'],
  },
  {
    id: 'm3', brand: 'BMW', model: 'M3', type: 'Sportwagen', name: 'BMW M3',
    spec: 'Reihensechszylinder Biturbo · Grail Auspuffanlage',
    prices: { '3h': 200, '6h': 350, '12h': 520, '24h': 690, '48h': 1190, week: 999 },
    images: ['DesignohneTitel_3_b0dfe003-51a0-45cc-b031-25c872b05c67.png?v=1781161763', 'DesignohneTitel_4.png?v=1781161792', 'DSC9556.jpg?v=1724944410', 'DSC9560.jpg?v=1724944410'],
  },
  {
    id: 'm4', brand: 'BMW', model: 'M4 Cabrio', type: 'Sportwagen', name: 'BMW M4 Cabrio',
    spec: 'Cabrio · Grail Auspuffanlage',
    prices: { '3h': 200, '6h': 350, '12h': 520, '24h': 690, '48h': 1190, week: 999 },
    images: ['26_7ff4477f-83b8-4391-9be6-c502ed710fdb.png?v=1781162635', '27_a766533f-cc19-48a1-a5af-476965638f56.png?v=1781162636', '25_a2aa8e88-78b2-4c07-b8c1-ccdc8af00653.png?v=1781162636', '28_ebc1243a-c677-46b6-9572-7b0e9f04e00c.png?v=1781162636', '30_71949470-1f5b-4f24-a901-d716e859eee5.png?v=1781162732', '29_b8f0cef0-8252-473b-be4f-1f8129661ce1.png?v=1781162734'],
  },
  {
    id: 'rs3', brand: 'Audi', model: 'RS3', type: 'Sportwagen', name: 'Audi RS3',
    spec: '5-Zylinder Turbo · quattro',
    prices: { '3h': 150, '6h': 250, '12h': 350, '24h': 500, '48h': 800, week: 700 },
    images: ['DesignohneTitel_3.png?v=1775681701', '4_b40835f5-b0cf-4d70-860d-09e1612f8d1d.jpg?v=1775681701', '5_a282b234-ea7b-431d-a0b3-c2392e276197.jpg?v=1775681701', '6.jpg?v=1775681701'],
  },
];

/* Titelbild Startseite. Mehrere Einträge = Diashow mit Nummern-Liste oben rechts.
   Weitere Bilder vom Shop z.B.: { label: 'BMW M3', file: 'Design_ohne_Titel_19.png?v=1781165193' } */
const HERO = [
  { label: 'McLaren 570S & Lamborghini Huracán', src: 'assets/hero.jpg' },
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const chf = (n) => 'CHF ' + n.toLocaleString('de-CH').replace(/,/g, '’');
const durLabel = (k) => DURATIONS.find((d) => d.key === k)?.label ?? k;
const waLink = (text) => `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(text)}`;
const WA_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.43 9.43 0 0 1 0 18.87zm8.03-17.46A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38c6.27 0 11.36-5.09 11.36-11.35 0-3.03-1.18-5.89-3.32-8.03z"/></svg>';

/* ---------- Header / Menu ---------- */
const header = $('#header');
const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 40 || document.body.dataset.page === 'fahrzeug');
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const burger = $('#burger');
const setMenu = (open) => {
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Menü schliessen' : 'Menü öffnen');
  $('#menu').setAttribute('aria-hidden', !open);
};
burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
$$('#menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));


/* ---------- Fahrzeug-Links & Karten ---------- */
const carUrl = (car) => `fahrzeug.html?auto=${car.id}`;

function carCard(car) {
  const el = document.createElement('article');
  el.className = 'car reveal';
  el.dataset.id = car.id;
  el.innerHTML = `
    <div class="car__media">
      <span class="tag">${car.type === 'SUV' ? 'SUV · ' : ''}${car.brand}</span>
      <img src="${img(car.images[0], 900)}" alt="${car.name}" loading="lazy">
    </div>
    <div class="car__body">
      <h3 class="car__name"><a href="${carUrl(car)}" class="car__link">${car.name}</a></h3>
      <p class="car__spec">${car.spec}</p>
      <div class="car__foot">
        <div>${car.prices
          ? `<span class="car__from">ab / 3 h</span><strong class="car__price">${chf(car.prices['3h'])}</strong>`
          : '<span class="car__from">Preis</span><strong class="car__price">auf Anfrage</strong>'}</div>
        <a class="car__wa" href="${waLink(`Hallo Limmat Sportcars, ich interessiere mich für den ${car.name}.`)}" target="_blank" rel="noopener" aria-label="${car.name} per WhatsApp anfragen">${WA_ICON}</a>
      </div>
    </div>`;
  // ganze Karte klickbar → Fahrzeugseite
  el.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    location.href = carUrl(car);
  });
  return el;
}

/* ---------- Seiten-Abschluss: Footer, Reveal, Jahr ---------- */
function initPage() {
  const ff = $('#footerFleet');
  if (ff) ff.innerHTML = CARS.map((c) => `<a href="${carUrl(c)}">${c.name}</a>`).join('');

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
}

/* ---------- Fahrzeugdaten (Werksangaben der Serienmodelle) ----------
   accel = 0–100 km/h in Sek., ps = Leistung, vmax = Spitze in km/h, nm = Drehmoment.
   Bitte mit euren Fahrzeugpapieren abgleichen (Tuning wie Brabus/Novitec kann abweichen). */
const SPECS = {
  huracan: { accel: 3.2, ps: 610, vmax: 325, nm: 560, engine: '5.2 L V10', engineNote: 'Saugmotor', drive: 'Allrad', driveNote: 'Permanent', seats: 2 },
  urus:    { accel: 3.6, ps: 650, vmax: 305, nm: 850, engine: '4.0 L V8', engineNote: 'Biturbo', drive: 'Allrad', driveNote: 'Permanent', seats: 5 },
  mclaren: { accel: 3.2, ps: 570, vmax: 328, nm: 600, engine: '3.8 L V8', engineNote: 'Biturbo', drive: 'Heck', driveNote: 'Hinterrad', seats: 2 },
  g63:     { accel: 4.5, ps: 585, vmax: 220, nm: 850, engine: '4.0 L V8', engineNote: 'Biturbo', drive: 'Allrad', driveNote: '4MATIC', seats: 5 },
  mclaren720: { accel: 2.9, ps: 720, vmax: 341, nm: 770, engine: '4.0 L V8', engineNote: 'Biturbo', drive: 'Heck', driveNote: 'Hinterrad', seats: 2 },
  rs6:     { accel: 3.6, ps: 600, vmax: 250, nm: 800, engine: '4.0 L V8', engineNote: 'Biturbo', drive: 'Allrad', driveNote: 'quattro', seats: 5 },
  m3:      { accel: 4.0, ps: 450, vmax: 250, nm: 550, engine: '3.0 L R6', engineNote: 'Biturbo', drive: 'Heck', driveNote: 'Hinterrad', seats: 5 },
  m4:      { accel: 4.3, ps: 450, vmax: 250, nm: 550, engine: '3.0 L R6', engineNote: 'Biturbo', drive: 'Heck', driveNote: 'Hinterrad', seats: 4 },
  r8:      { accel: 3.2, ps: 610, vmax: 330, nm: 560, engine: '5.2 L V10', engineNote: 'Saugmotor', drive: 'Allrad', driveNote: 'quattro', seats: 2 },
  rs3:     { accel: 4.1, ps: 400, vmax: 250, nm: 480, engine: '2.5 L R5', engineNote: 'Turbo', drive: 'Allrad', driveNote: 'quattro', seats: 5 },
};
