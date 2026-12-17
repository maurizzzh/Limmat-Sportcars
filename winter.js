/* =========================================================
   WINTER SPECIAL / WINTERAKTION — vorübergehend
   Wird direkt nach common.js geladen (vor main.js / fahrzeug.js),
   damit Preisrechner, Knöpfe und WhatsApp die Aktionspreise nutzen.
   Entfernen: Zeilen mit winter.css / winter.js aus den
   HTML-Seiten löschen — dann gelten wieder die normalen Preise.
   ========================================================= */

/* ---------- Aktionspreise (aus den Instagram-Storys «Winteraktion») ----------
   Nicht aufgeführt = normaler Preis (z. B. das Paket Mo–Fr). */
const WINTER_PRICES = {
  huracan: { '3h': 450, '6h': 650, '12h': 1100, '24h': 1500, '48h': 2200 },
  urus:    { '3h': 450, '6h': 650, '12h': 1100, '24h': 1500, '48h': 2200 },
  mclaren: { '3h': 380, '6h': 500, '12h': 700,  '24h': 1000, '48h': 1600 },
  g63:     { '3h': 380, '6h': 500, '12h': 700,  '24h': 1000, '48h': 1600 },
  rs6:     { '3h': 280, '6h': 390, '12h': 550,  '24h': 750,  '48h': 1300 },
  m3:      { '3h': 200, '6h': 300, '12h': 450,  '24h': 590,  '48h': 900 },
  m4:      { '3h': 200, '6h': 300, '12h': 450,  '24h': 590,  '48h': 900 },
  mclaren720: { '3h': 450, '6h': 650, '12h': 1100, '24h': 1500, '48h': 2200 },
  r8:      { '3h': 380, '6h': 500, '12h': 700,  '24h': 1000, '48h': 1600 },
  r8spyder: { '3h': 380, '6h': 500, '12h': 700,  '24h': 1000, '48h': 1600 },
  cls63:   { '3h': 200, '6h': 300, '12h': 450,  '24h': 590,  '48h': 900 },  // greift erst, wenn der CLS Normalpreise hat
};

// Aktion gültig bis und mit 01.02.2027 — danach gelten automatisch wieder die Normalpreise
const PROMO_END = new Date(2027, 1, 1, 23, 59, 59);   // Monat 1 = Februar
const PROMO_UNTIL = '01.02.2027';
const PROMO_ON = Date.now() <= PROMO_END.getTime();

// Normale Preise merken, Aktionspreise aktiv setzen
CARS.forEach((c) => {
  if (!c.prices) return; // Preis auf Anfrage
  c.regular = { ...c.prices };
  if (PROMO_ON) Object.assign(c.prices, WINTER_PRICES[c.id] || {});
});
const onSale = (car, k) => !!car.prices && car.regular[k] !== car.prices[k];
const wasHTML = (car, k) => (onSale(car, k) ? `<s class="was">${chf(car.regular[k])}</s>` : '');

document.documentElement.classList.add('winter');

document.addEventListener('DOMContentLoaded', () => {
  const FLAKE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5M3.6 10.6l3.6-.6-1.2-3.4M20.4 13.4l-3.6.6 1.2 3.4M3.6 13.4l3.6.6-1.2 3.4M20.4 10.6l-3.6-.6 1.2-3.4"/></svg>';
  const awd = (id) => typeof SPECS !== 'undefined' && SPECS[id] && SPECS[id].drive === 'Allrad';
  const byId = (id) => CARS.find((c) => c.id === id);
  // Alle Fahrzeuge winterfit; Allrad zusätzlich erwähnen
  const wheelBadge = (id) => {
    const b = document.createElement('span');
    b.className = 'winter-awd';
    b.innerHTML = `${FLAKE}Winterfit${awd(id) ? ' · Allrad' : ''}`;
    return b;
  };
  const saleCars = PROMO_ON ? CARS.filter((c) => c.prices && WINTER_PRICES[c.id]) : [];
  // grösster Rabatt über alle Aktionspreise (für «bis zu … %»)
  const maxOff = Math.floor(Math.max(0, ...saleCars.flatMap((c) =>
    Object.keys(WINTER_PRICES[c.id]).map((k) => 1 - c.prices[k] / c.regular[k]))) * 100);

  /* ---------- Fahrzeugkarten ---------- */
  $$('.car[data-id]').forEach((el) => {
    const car = byId(el.dataset.id);
    // Winterfit links, Marke rechts — in einer Zeile, bei Platzmangel umbrechen
    const bar = document.createElement('div');
    bar.className = 'car__badges';
    bar.append(wheelBadge(car.id), $('.tag', el));
    $('.car__media', el).prepend(bar);
    if (onSale(car, '24h')) {
      const p = document.createElement('p');
      p.className = 'car__deal';
      p.innerHTML = `<span>${FLAKE}Winteraktion · 24 h</span><s class="was">${car.regular['24h'].toLocaleString('de-CH').replace(/[’\u2019]/g, "'")}</s><b>${chf(car.prices['24h'])}</b>`;
      $('.car__foot', el).before(p);
    } else if (PROMO_ON) {
      // ohne Aktionspreis: leere Zeile, damit alle Karten gleich hoch sind
      const p = document.createElement('p');
      p.className = 'car__deal car__deal--empty';
      p.setAttribute('aria-hidden', 'true');
      $('.car__foot', el).before(p);
    }
  });

  /* ---------- Flotte: Hinweis Gültigkeit ---------- */
  const fleet = $('#fleet');
  if (fleet && PROMO_ON) {
    const n = document.createElement('p');
    n.className = 'deal-note deal-note--fleet';
    n.innerHTML = `${FLAKE}<span><b>Winteraktion</b> — Aktionspreise gültig bis ${PROMO_UNTIL}</span>`;
    fleet.before(n);
  }

  /* ---------- Startseite ---------- */
  const hero = $('.hero__content');
  if (hero && PROMO_ON) {
    const badge = document.createElement('a');
    badge.href = '#winter';
    badge.className = 'winter-badge';
    badge.innerHTML = `${FLAKE}Winteraktion bis ${PROMO_UNTIL}`;
    hero.insertBefore(badge, hero.firstElementChild);

    // Laufband (beide Hälften gleich, damit es nahtlos läuft)
    const track = $('.marquee__track');
    if (track) {
      const half = track.children.length / 2;
      const extra = [`❄ Winteraktion bis ${PROMO_UNTIL}`, `Bis ${maxOff} % günstiger`, 'Alle Fahrzeuge winterfit', 'Gutscheine zu Weihnachten'];
      [half, 0].forEach((pos) => {
        extra.slice().reverse().forEach((t) => {
          const s = document.createElement('span');
          s.className = 'hl';
          s.textContent = t;
          track.insertBefore(s, track.children[pos]);
        });
      });
    }

    // Abschnitt «Winteraktion» nach dem Laufband
    const sec = document.createElement('section');
    sec.className = 'winter-special';
    sec.id = 'winter';
    sec.innerHTML = `
      <div class="shell winter-special__grid">
        <div>
          <p class="eyebrow">Winteraktion bis ${PROMO_UNTIL}</p>
          <h2 class="h2"><span class="t-light">Sportwagen zum</span> <span class="t-bold"><em>Winterpreis.</em></span></h2>
          <p class="winter-special__lead">Bis zum 1. Februar 2027 fährst du ${saleCars.length} unserer Fahrzeuge bis zu ${maxOff} % günstiger — für 3, 6, 12, 24 oder 48 Stunden. Alle Fahrzeuge sind winterfit, wie immer ohne Kaution und ohne Kilometerbegrenzung.</p>
          <div class="winter-special__ctas">
            <a href="#flotte" class="btn btn--gold">Aktionsfahrzeug wählen</a>
            <a href="#gutschein" class="btn btn--ghost">Gutschein verschenken</a>
          </div>
        </div>
        <div>
          <p class="winter-list__title">Aktionspreis 24 Stunden · gültig bis ${PROMO_UNTIL}</p>
          <ul class="winter-list">
            ${saleCars.map((c) => `
              <li><a href="${carUrl(c)}">
                <img src="${img(c.images[0], 300)}" alt="" loading="lazy">
                <div><strong>${c.name}</strong><span>${SPECS[c.id] ? `${SPECS[c.id].ps} PS${awd(c.id) ? ' · Allrad' : ''}` : c.spec.split(' · ').slice(0, 2).join(' · ')}</span></div>
                <p class="winter-list__price"><small class="winter-list__dur">24 h${wasHTML(c, '24h')}</small><em>${chf(c.prices['24h'])}</em></p>
              </a></li>`).join('')}
          </ul>
        </div>
      </div>`;
    const anchor = $('.marquee') || $('#flotte');
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);

    // Preisrechner: alten Preis durchgestrichen davor
    const out = $('#calcPrice');
    if (out) {
      const was = document.createElement('s');
      was.className = 'calc__was';
      out.before(was);
      const until = document.createElement('span');
      until.className = 'calc__until';
      until.innerHTML = `${FLAKE}Winteraktionspreis, gültig bis ${PROMO_UNTIL}`;
      out.after(until);
      const sync = () => {
        const car = byId(calcState.car);
        was.textContent = onSale(car, calcState.dur) ? chf(car.regular[calcState.dur]) : '';
        was.hidden = until.hidden = !was.textContent;
      };
      new MutationObserver(sync).observe(out, { childList: true, characterData: true, subtree: true });
      sync();
    }
  }

  /* ---------- Fahrzeugseite ---------- */
  const id = new URLSearchParams(location.search).get('auto');
  const car = byId(id);
  const list = $('#priceList');
  if (car && list) {
    const tag = $('#carTag');
    tag.after(wheelBadge(car.id));
    if (PROMO_ON && car.prices && WINTER_PRICES[car.id]) {
      $$('button[data-dur]', list).forEach((b) => {
        const k = b.dataset.dur;
        if (onSale(car, k)) $('strong', b).insertAdjacentHTML('afterbegin', wasHTML(car, k));
      });
      const note = document.createElement('p');
      note.className = 'deal-note';
      note.innerHTML = `${FLAKE}<span><b>Winteraktion</b> — Aktionspreise gültig bis ${PROMO_UNTIL}</span>`;
      list.before(note);
      // WhatsApp-Text: Winteraktion erwähnen
      const wa = $('#carWa');
      const fixWa = () => {
        const u = new URL(wa.href);
        const t = u.searchParams.get('text');
        if (t && !t.includes('Winteraktion')) { u.searchParams.set('text', t.replace(' mieten (', ' zum Winteraktionspreis mieten (')); wa.href = u.toString(); }
      };
      list.addEventListener('click', fixWa);
      fixWa();
    }
  }

  /* ---------- Schneefall ---------- */
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'snow';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0;
  const flakes = [];
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const make = (y) => ({
    x: Math.random() * W,
    y: y ?? Math.random() * H,
    r: 0.8 + Math.random() * 2.6,
    vy: 0.35 + Math.random() * 0.9,
    sway: Math.random() * Math.PI * 2,
    sw: 0.4 + Math.random() * 0.9,
    a: 0.35 + Math.random() * 0.55,
  });
  const resize = () => {
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(110, W / 12));
    while (flakes.length < n) flakes.push(make());
    flakes.length = n;
  };
  resize();
  addEventListener('resize', resize);
  let last = performance.now();
  const tick = (t) => {
    const dt = Math.min(3, (t - last) / 16.7);
    last = t;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.sway += 0.012 * dt;
      f.y += f.vy * f.r * 0.55 * dt;
      f.x += Math.sin(f.sway) * f.sw * 0.5 * dt;
      if (f.y > H + 6) Object.assign(f, make(-6));
      if (f.x > W + 6) f.x = -6; else if (f.x < -6) f.x = W + 6;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240,248,255,${f.a})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
