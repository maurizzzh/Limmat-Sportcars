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
    `${car.name} mieten in Spreitenbach bei Zürich: ${car.prices ? `ab ${chf(car.prices['3h'])} für 3 Stunden` : 'Preis auf Anfrage'}. Ohne Kaution, Kilometer unbegrenzt, ab 18 Jahren.`);
  $('#crumbName').textContent = car.name;
  $('#carTag').textContent = `${car.type === 'SUV' ? 'SUV · ' : ''}${car.brand}`;
  $('#carName').textContent = car.name;
  $('#carSpec').textContent = car.spec;
  if (car.prices) {
    $('#carFrom').textContent = chf(car.prices['3h']);
  } else {
    $('.info-panel__from span').textContent = 'Preis';
    $('#carFrom').textContent = 'auf Anfrage';
  }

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
  // nur ein Bild (z.B. Platzhalter): keine Pfeile, Zähler und Vorschaubilder
  if (car.images.length < 2) {
    [$('#galleryPrev'), $('#galleryNext'), count, thumbs].forEach((el) => { el.hidden = true; });
  }

  /* ---------- Preise / Mietdauer ---------- */
  const list = $('#priceList');
  if (!car.prices) {
    // Preis auf Anfrage: keine Preisliste, direkt anfragen
    list.hidden = true;
    list.previousElementSibling.hidden = true;
    $('#carCta').href = `index.html?auto=${car.id}#kontakt`;
    $('#carCta').textContent = 'Preis anfragen';
    $('#carWa').href = waLink(`Hallo Limmat Sportcars, ich interessiere mich für den ${car.name}. Was kostet er und ist er verfügbar?`);
  } else {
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
  }

  /* ---------- Fahrzeugdaten: Tachos ---------- */
  const spec = SPECS[car.id];
  if (!spec) {
    $('#specs').hidden = true;
  } else {
    // Tacho: 270°-Bogen, Mittelpunkt (100,100), Radius 82
    const CX = 100, CY = 100, R = 82, START = 135, SWEEP = 270;
    const pt = (deg, r) => {
      const a = (deg * Math.PI) / 180;
      return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
    };
    const arc = (r, from, to) => {
      const [x1, y1] = pt(from, r);
      const [x2, y2] = pt(to, r);
      return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
    };
    const ticks = () => {
      let out = '';
      for (let i = 0; i <= 30; i++) {
        const deg = START + (SWEEP / 30) * i;
        const major = i % 5 === 0;
        const [x1, y1] = pt(deg, R - 10);
        const [x2, y2] = pt(deg, R - (major ? 22 : 15));
        out += `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" class="${major ? 'tick tick--major' : 'tick'}"/>`;
      }
      return out;
    };
    const clamp01 = (v) => Math.max(0.04, Math.min(1, v));
    const gauges = [
      { value: spec.accel, decimals: 1, unit: 'Sek.', label: '0–100 km/h', fill: clamp01((7 - spec.accel) / (7 - 2.5)) },
      { value: spec.ps, decimals: 0, unit: 'PS', label: 'Leistung', fill: clamp01(spec.ps / 800), hot: true },
      { value: spec.vmax, decimals: 0, unit: 'km/h', label: 'Spitze', fill: clamp01(spec.vmax / 350) },
    ];
    $('#gauges').innerHTML = gauges.map((g, i) => `
      <figure class="gauge${g.hot ? ' gauge--hot' : ''}" data-i="${i}">
        <svg viewBox="0 0 200 178" aria-hidden="true">
          <path d="${arc(R, START, START + SWEEP)}" class="gauge__track"/>
          ${ticks()}
          <path d="${arc(R, START, START + SWEEP)}" class="gauge__value" pathLength="100" style="--fill:${(g.fill * 100).toFixed(1)}"/>
        </svg>
        <figcaption>
          <strong class="gauge__num" data-to="${g.value}" data-dec="${g.decimals}">${g.value.toFixed(g.decimals)}</strong>
          <span class="gauge__unit">${g.unit}</span>
          <span class="gauge__label">${g.label}</span>
        </figcaption>
      </figure>`).join('');

    $('#specsFacts').innerHTML = [
      ['Drehmoment', String(spec.nm), 'Nm'],
      ['Motor', spec.engine, spec.engineNote],
      ['Antrieb', spec.drive, spec.driveNote],
      ['Sitze', String(spec.seats), ''],
    ].map(([k, v, sub]) => `<div><dt>${k}</dt><dd>${v}${sub ? `<small>${sub}</small>` : ''}</dd></div>`).join('');

    // Animation beim Hineinscrollen: Bogen füllt sich, Zahlen zählen hoch
    const specsEl = $('#specs');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const run = () => {
      specsEl.classList.add('is-live');
      if (reduce) return;
      $$('.gauge__num', specsEl).forEach((el) => {
        const to = parseFloat(el.dataset.to);
        const dec = +el.dataset.dec;
        const t0 = performance.now();
        const dur = 1400;
        const step = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          const e = 1 - Math.pow(1 - p, 3);
          el.textContent = (to * e).toFixed(dec);
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = (0).toFixed(dec);
        requestAnimationFrame(step);
      });
    };
    const so = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) { run(); so.disconnect(); }
    }, { threshold: 0.35 });
    so.observe(specsEl);
  }

  /* ---------- Weitere Fahrzeuge: gleicher Typ zuerst ---------- */
  const others = CARS.filter((c) => c.id !== car.id)
    .sort((a, b) => (b.type === car.type) - (a.type === car.type))
    .slice(0, 3);
  const more = $('#moreCars');
  others.forEach((c) => more.appendChild(carCard(c)));

  initPage();
})();
