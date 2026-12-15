/* Limmat Sportcars — Fahrzeug-Detailseite (benötigt common.js)
   Aufruf: fahrzeug.html?auto=<id>  (id aus CARS in common.js) */

(() => {
  const id = new URLSearchParams(location.search).get('auto');
  const car = CARS.find((c) => c.id === id);

  // Unbekanntes Fahrzeug → zurück zur Flotte
  if (!car) {
    location.replace('index.html#flotte');
    return;
  }

  const durText = (k) => (k === 'week' ? 'Montag – Freitag (inkl. 650 km)' : durLabel(k).replace('Std.', 'Stunden'));
  let dur = '24h';

  /* ---------- Texte ---------- */
  document.title = `${car.name} mieten — Limmat Sportcars`;
  $('meta[name="description"]').setAttribute('content',
    `${car.name} mieten in Spreitenbach bei Zürich: ab ${chf(car.prices['3h'])} für 3 Stunden. Ohne Kaution, Kilometer unbegrenzt, ab 18 Jahren.`);
  $('#crumbName').textContent = car.name;
  $('#carTag').textContent = `${car.type === 'SUV' ? 'SUV · ' : ''}${car.brand}`;
  $('#carName').textContent = car.name;
  $('#carSpec').textContent = car.spec;
  $('#carFrom').textContent = chf(car.prices['3h']);

  /* ---------- Galerie ---------- */
  const main = $('#galleryImg');
  const thumbs = $('#galleryThumbs');
  const count = $('#galleryCount');
  let current = 0;
  main.alt = car.name;
  // Titelbild = Aussenansicht; zuerst die kleinere (schon im Cache), dann scharf
  main.src = img(car.images[0], 900);
  const hi = new Image();
  hi.onload = () => { if (current === 0) main.src = hi.src; };
  hi.src = img(car.images[0], 1600);

  thumbs.innerHTML = car.images.map((f, i) =>
    `<button type="button" aria-label="Bild ${i + 1} von ${car.images.length}"><img src="${img(f, 400)}" alt="" loading="lazy"></button>`).join('');
  const btns = $$('button', thumbs);

  function show(i) {
    current = (i + car.images.length) % car.images.length;
    main.classList.add('is-fading');
    const next = new Image();
    next.onload = () => { main.src = next.src; main.classList.remove('is-fading'); };
    next.src = img(car.images[current], 1600);
    btns.forEach((b, j) => b.classList.toggle('is-active', j === current));
    btns[current].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    count.textContent = `${current + 1} / ${car.images.length}`;
  }
  btns.forEach((b, i) => b.addEventListener('click', () => show(i)));
  $('#galleryPrev').addEventListener('click', () => show(current - 1));
  $('#galleryNext').addEventListener('click', () => show(current + 1));
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, select, textarea')) return;
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  // Wischen auf dem Handy
  let x0 = null;
  main.parentElement.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  main.parentElement.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  btns[0].classList.add('is-active');
  count.textContent = `1 / ${car.images.length}`;

  /* ---------- Preise / Mietdauer ---------- */
  const list = $('#priceList');
  list.innerHTML = DURATIONS.map((d) =>
    `<button type="button" role="radio" data-dur="${d.key}"><span>${durText(d.key)}</span><strong>${chf(car.prices[d.key])}</strong></button>`).join('');

  function setDur(k) {
    dur = k;
    $$('button', list).forEach((b) => {
      const on = b.dataset.dur === k;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', on);
    });
    $('#carCta').href = `index.html?auto=${car.id}&dauer=${k}#kontakt`;
    $('#carCta').textContent = `Anfragen · ${chf(car.prices[k])}`;
    $('#carWa').href = waLink(`Hallo Limmat Sportcars, ich möchte den ${car.name} mieten (${durText(k)}, ${chf(car.prices[k])}). Ist er verfügbar?`);
  }
  list.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) setDur(b.dataset.dur);
  });
  setDur(dur);

  /* ---------- Weitere Fahrzeuge: gleicher Typ zuerst ---------- */
  const others = CARS.filter((c) => c.id !== car.id)
    .sort((a, b) => (b.type === car.type) - (a.type === car.type))
    .slice(0, 3);
  const more = $('#moreCars');
  others.forEach((c) => more.appendChild(carCard(c)));

  initPage();
})();
