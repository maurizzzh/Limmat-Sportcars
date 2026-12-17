/* Limmat Sportcars — Startseite (benötigt common.js) */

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
CARS.forEach((car) => fleet.appendChild(carCard(car)));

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

/* ---------- Preisrechner ---------- */
const calcCar = $('#calcCar');
const calcDur = $('#calcDur');
let calcState = { car: CARS[0].id, dur: '24h' };
// nur Fahrzeuge mit Preisen (ohne «Preis auf Anfrage»)
calcCar.innerHTML = CARS.filter((c) => c.prices).map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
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

/* Anfrage von einer Fahrzeugseite: Formular vorausfüllen */
(() => {
  const q = new URLSearchParams(location.search);
  const id = q.get('auto');
  if (id && CARS.some((c) => c.id === id)) {
    prefillForm(id, q.get('dauer') || undefined);
    if (CARS.find((c) => c.id === id).prices) {
      calcState.car = id; calcCar.value = id;
      if (q.get('dauer')) calcState.dur = q.get('dauer');
      updateCalc();
    }
  }
})();

initPage();
