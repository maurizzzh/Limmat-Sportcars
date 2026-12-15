/* =========================================================
   Limmat Sportcars — Daten & Interaktion
   Fahrzeuge / Preise unten in CARS pflegen.
   ========================================================= */
const PHONE_WA = '41764739585';
const EMAIL = 'info@limmat-sportcars.ch';
const CDN = 'https://www.limmat-sportcars.ch/cdn/shop/files/';
const img = (file, w = 900) => `${CDN}${file}${file.includes('?') ? '&' : '?'}width=${w}`;

const DURATIONS = [
  { key: '3h', label: '3 Std.' },
  { key: '6h', label: '6 Std.' },
  { key: '12h', label: '12 Std.' },
  { key: '24h', label: '24 Std.' },
  { key: '48h', label: '48 Std.' },
  { key: 'week', label: 'Mo – Fr' },
];

const TYPES = ['SUV', 'Supersportwagen', 'Sportwagen'];

/* images: erstes Bild = Titelbild (Aussenansicht), danach weitere Aussen-, dann Innenaufnahmen */
const CARS = [
  {
    id: 'huracan', brand: 'Lamborghini', model: 'Huracán', type: 'Supersportwagen', name: 'Lamborghini Huracán',
    spec: 'V10 Saugmotor · Mittelmotor',
    prices: { '3h': 450, '6h': 750, '12h': 1200, '24h': 1800, '48h': 2500, week: 2400 },
    images: ['DesignohneTitel_2_b98c2d23-f60e-49a6-95c8-465f52f4f975.png?v=1781161709', 'DesignohneTitel_1_76ced94f-06f6-452e-89bb-4a3bcbadcede.png?v=1781161702', 'DSC5416.jpg?v=1763497606', 'DSC5422.jpg?v=1763497606'],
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
    id: 'g63', brand: 'Mercedes', model: 'G63 AMG Brabus', type: 'SUV', name: 'Mercedes G63 AMG Brabus',
    spec: 'V8 Biturbo · 4MATIC · Brabus',
    prices: { '3h': 380, '6h': 580, '12h': 880, '24h': 1380, '48h': 2180, week: 1580 },
    images: ['DesignohneTitel_32.png?v=1789216381', '38_84e53b62-910a-45a2-8fba-4ecae3b0afd5.png?v=1789213983', '42_47b6191d-875d-445a-b739-93d31124c3db.png?v=1789214153', '41_b5b4085f-212f-4d25-bf8d-5bb3701dedce.png?v=1789214153', '35_f75a89dd-7bda-4a65-b7fa-76c13be4ee5f.png?v=1789213983', '36_977f0b98-a25a-4e17-b571-3068b5c85080.png?v=1789213984', '37_112d3112-92d3-4f17-a900-e7d82e0f0b83.png?v=1789213983', '40_afb71edb-cfd5-49c4-8133-b509d09d2557.png?v=1789214153', '43_59e6c312-1c61-462b-8fc2-f7e8041fbd29.png?v=1789214153'],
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
    id: 'c63', brand: 'Mercedes', model: 'C63 S AMG', type: 'Sportwagen', name: 'Mercedes-AMG C63 S',
    spec: 'V8 Biturbo · Heckantrieb · AMG',
    prices: { '3h': 200, '6h': 350, '12h': 520, '24h': 690, '48h': 1190, week: 999 },
    images: ['21_7e45a7aa-1629-40cb-9d82-8b9deee35152.png?v=1781162269', '22_20012f62-4d03-4597-bcb7-6ba0a5456317.png?v=1781162268', '24_4e479662-7423-4e83-acb2-92c38072ef9c.png?v=1781162268', '23_bc7c59e6-b056-465c-b9e8-1db2646ab026.png?v=1781162271'],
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
const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 40);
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

/* ---------- Hero Slider ---------- */
(() => {
  const wrap = $('#heroSlides');
  const index = $('#heroIndex');
  let current = 0;
  let timer;
  HERO.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = 'hero__slide';
    el.style.backgroundImage = `url('${s.src || img(s.file, 2000)}')`;
    wrap.appendChild(el);
    const li = document.createElement('li');
    li.innerHTML = `<button type="button"><b>${String(i + 1).padStart(2, '0')}</b>${s.label}</button>`;
    li.firstChild.addEventListener('click', () => { show(i); restart(); });
    index.appendChild(li);
  });
  const slides = $$('.hero__slide', wrap);
  const btns = $$('button', index);
  function show(i) {
    slides[current].classList.remove('is-active');
    btns[current].classList.remove('is-active');
    current = i;
    slides[current].classList.add('is-active');
    btns[current].classList.add('is-active');
  }
  function restart() {
    clearInterval(timer);
    if (slides.length > 1) timer = setInterval(() => show((current + 1) % slides.length), 6000);
  }
  if (slides.length < 2) index.hidden = true;
  requestAnimationFrame(() => show(0));
  restart();

  // Tiefenwirkung: Bild scrollt langsamer als der Text (Parallax)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const hero = $('.hero');
    let ticking = false;
    const parallax = () => {
      ticking = false;
      const y = window.scrollY;
      if (y > hero.offsetHeight) return;
      wrap.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
    }, { passive: true });
  }
})();

/* ---------- Flotte ---------- */
const fleet = $('#fleet');
CARS.forEach((car) => {
  const el = document.createElement('article');
  el.className = 'car reveal';
  el.dataset.id = car.id;
  el.tabIndex = 0;
  el.setAttribute('aria-label', `${car.name}, ab ${chf(car.prices['3h'])} für 3 Stunden — Details öffnen`);
  el.innerHTML = `
    <div class="car__media">
      <span class="tag">${car.type === 'SUV' ? 'SUV · ' : ''}${car.brand}</span>
      <img src="${img(car.images[0], 900)}" alt="${car.name}" loading="lazy">
    </div>
    <div class="car__body">
      <h3 class="car__name">${car.name}</h3>
      <p class="car__spec">${car.spec}</p>
      <div class="car__foot">
        <div><span class="car__from">ab / 3 h</span><strong class="car__price">${chf(car.prices['3h'])}</strong></div>
        <a class="car__wa" href="${waLink(`Hallo Limmat Sportcars, ich interessiere mich für den ${car.name}.`)}" target="_blank" rel="noopener" aria-label="${car.name} per WhatsApp anfragen">${WA_ICON}</a>
      </div>
    </div>`;
  el.addEventListener('click', (e) => { if (!e.target.closest('.car__wa')) openModal(car); });
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter') openModal(car); });
  fleet.appendChild(el);
});

/* Filter: Typ (Chips) + Marke + Modell (Auswahl) */
const filters = $('#filters');
const count = $('#fleetCount');
const fBrand = $('#filterBrand');
const fModel = $('#filterModel');
const filter = { type: 'Alle', brand: '', model: '' };

filters.innerHTML = ['Alle', ...TYPES].map((t) =>
  `<button type="button" class="chip" role="tab" data-type="${t}">${t}</button>`).join('');
filters.addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (!b) return;
  filter.type = b.dataset.type;
  applyFilter();
});
fBrand.addEventListener('change', () => { filter.brand = fBrand.value; applyFilter(); });
fModel.addEventListener('change', () => { filter.model = fModel.value; applyFilter(); });
$('#filterReset').addEventListener('click', () => {
  Object.assign(filter, { type: 'Alle', brand: '', model: '' });
  applyFilter();
});

function fillSelect(sel, placeholder, items, value) {
  sel.innerHTML = `<option value="">${placeholder}</option>` +
    items.map(([v, label]) => `<option value="${v}">${label}</option>`).join('');
  sel.value = items.some(([v]) => v === value) ? value : '';
  return sel.value;
}

function applyFilter(initial = false) {
  const byType = CARS.filter((c) => filter.type === 'Alle' || c.type === filter.type);
  const brands = [...new Set(byType.map((c) => c.brand))].map((b) => [b, b]);
  filter.brand = fillSelect(fBrand, 'Alle Marken', brands, filter.brand);
  const byBrand = byType.filter((c) => !filter.brand || c.brand === filter.brand);
  filter.model = fillSelect(fModel, 'Alle Modelle', byBrand.map((c) => [c.id, filter.brand ? c.model : c.name]), filter.model);
  const visible = byBrand.filter((c) => !filter.model || c.id === filter.model).map((c) => c.id);

  $$('.car', fleet).forEach((el) => {
    const show = visible.includes(el.dataset.id);
    el.classList.toggle('is-hidden', !show);
    if (show && !initial) el.classList.add('is-in');
  });
  $$('.chip', filters).forEach((c) => {
    const on = c.dataset.type === filter.type;
    c.classList.toggle('is-active', on);
    c.setAttribute('aria-selected', on);
  });
  const active = filter.type !== 'Alle' || filter.brand || filter.model;
  $('#filterReset').hidden = !active;
  count.textContent = `${visible.length} von ${CARS.length} Wagen`;
}
applyFilter(true);

$('#footerFleet').innerHTML = CARS.map((c) => `<a href="#flotte" data-car="${c.id}">${c.name}</a>`).join('');
$$('#footerFleet a').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  openModal(CARS.find((c) => c.id === a.dataset.car));
}));

/* ---------- Modal ---------- */
const modal = $('#modal');
function openModal(car) {
  $('#modalBrand').textContent = car.brand;
  $('#modalTitle').textContent = car.name;
  $('#modalSpec').textContent = car.spec;
  const main = $('#modalImg');
  // sofort das bereits geladene Kartenbild (Aussenansicht) zeigen, danach in höherer Auflösung ersetzen
  main.src = img(car.images[0], 900);
  const hi = new Image();
  hi.onload = () => { if (main.dataset.car === car.id && main.src.includes(car.images[0].split('?')[0])) main.src = hi.src; };
  hi.src = img(car.images[0], 1400);
  main.dataset.car = car.id;
  main.alt = car.name;
  const thumbs = $('#modalThumbs');
  thumbs.innerHTML = car.images.map((f, i) =>
    `<button type="button" class="${i === 0 ? 'is-active' : ''}" aria-label="Bild ${i + 1}"><img src="${img(f, 400)}" alt=""></button>`).join('');
  $$('button', thumbs).forEach((b, i) => b.addEventListener('click', () => {
    main.src = img(car.images[i], 1400);
    $$('button', thumbs).forEach((x) => x.classList.toggle('is-active', x === b));
  }));
  $('#modalPrices').innerHTML = DURATIONS.map((d) =>
    `<tr><td>${d.key === 'week' ? 'Montag – Freitag (inkl. 650 km)' : d.label.replace('Std.', 'Stunden')}</td><td>${chf(car.prices[d.key])}</td></tr>`).join('');
  $('#modalWa').href = waLink(`Hallo Limmat Sportcars, ich interessiere mich für den ${car.name}.`);
  $('#modalCta').onclick = () => prefillForm(car.id);
  modal.showModal();
  // immer oben beim Titelbild (Aussenansicht) starten, auch auf dem Handy
  modal.focus({ preventScroll: true });
  const toTop = () => { modal.scrollTop = 0; thumbs.scrollLeft = 0; };
  toTop();
  requestAnimationFrame(toTop);
  main.addEventListener('load', toTop, { once: true });
}
modal.addEventListener('click', (e) => {
  if (e.target === modal || e.target.closest('[data-close]')) modal.close();
});

/* ---------- Preisrechner ---------- */
const calcCar = $('#calcCar');
const calcDur = $('#calcDur');
let calcState = { car: CARS[0].id, dur: '24h' };
calcCar.innerHTML = CARS.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
calcCar.value = calcState.car;
calcDur.innerHTML = DURATIONS.map((d) => `<button type="button" role="radio" data-dur="${d.key}">${d.label}</button>`).join('');
const updateCalc = () => {
  const car = CARS.find((c) => c.id === calcState.car);
  $('#calcPrice').textContent = chf(car.prices[calcState.dur]);
  $('#calcMeta').textContent = `${car.name} · ${calcState.dur === 'week' ? 'Montag bis Freitag, inkl. 650 km' : durLabel(calcState.dur).replace('Std.', 'Stunden') + ', Kilometer unbegrenzt'}`;
  $$('button', calcDur).forEach((b) => {
    const on = b.dataset.dur === calcState.dur;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-checked', on);
  });
};
calcCar.addEventListener('change', () => { calcState.car = calcCar.value; updateCalc(); });
calcDur.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) { calcState.dur = b.dataset.dur; updateCalc(); }
});
$('#calcCta').addEventListener('click', () => prefillForm(calcState.car, calcState.dur));
updateCalc();

/* ---------- Formular ---------- */
const form = $('#form');
const formCar = $('#formCar');
const formDur = $('#formDur');
formCar.innerHTML = '<option value="">Bitte wählen</option>' + CARS.map((c) => `<option value="${c.id}">${c.name}</option>`).join('') + '<option value="gutschein">Geschenkgutschein</option>';
formDur.innerHTML = DURATIONS.map((d) => `<option value="${d.key}">${d.key === 'week' ? 'Montag – Freitag' : d.label.replace('Std.', 'Stunden')}</option>`).join('');
formDur.value = '24h';
form.date.min = new Date().toISOString().slice(0, 10);

function prefillForm(carId, dur) {
  formCar.value = carId;
  if (dur) formDur.value = dur;
}
$$('[data-prefill="Gutschein"]').forEach((a) => a.addEventListener('click', () => {
  formCar.value = 'gutschein';
  if (!$('#formMsg').value) $('#formMsg').value = 'Ich möchte gerne einen Geschenkgutschein über CHF … bestellen.';
}));

let via = 'mail';
$$('button[type="submit"]', form).forEach((b) => b.addEventListener('click', () => { via = b.dataset.via; }));
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const err = $('#formError');
  const required = ['name', 'phone'];
  let ok = true;
  required.forEach((n) => {
    const field = form[n].closest('.field');
    const bad = !form[n].value.trim();
    field.classList.toggle('is-invalid', bad);
    if (bad) ok = false;
  });
  if (!ok) { err.textContent = 'Bitte Name und Telefonnummer angeben.'; return; }
  err.textContent = '';

  const carOpt = formCar.selectedOptions[0];
  const dateStr = form.date.value ? new Date(form.date.value + 'T00:00').toLocaleDateString('de-CH') : '—';
  const lines = [
    'Hallo Limmat Sportcars, ich möchte gerne anfragen:',
    '',
    `Fahrzeug: ${formCar.value ? carOpt.textContent : 'noch offen'}`,
    formCar.value !== 'gutschein' ? `Mietdauer: ${formDur.selectedOptions[0].textContent}` : null,
    formCar.value !== 'gutschein' ? `Datum: ${dateStr}${form.time.value ? ', ' + form.time.value + ' Uhr' : ''}` : null,
    form.msg.value.trim() ? `Nachricht: ${form.msg.value.trim()}` : null,
    '',
    `Name: ${form.name.value.trim()}`,
    `Telefon: ${form.phone.value.trim()}`,
  ].filter((l) => l !== null).join('\n');

  if (via === 'wa') {
    window.open(waLink(lines), '_blank', 'noopener');
  } else {
    const subject = `Anfrage: ${formCar.value ? carOpt.textContent : 'Sportwagen mieten'}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
  }
});

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el) => io.observe(el));

$('#year').textContent = new Date().getFullYear();
