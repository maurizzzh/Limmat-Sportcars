/* =========================================================
   WINTER SPECIAL — vorübergehend (benötigt common.js)
   Entfernen: Zeilen mit winter.css / winter.js aus den
   HTML-Seiten löschen.
   ========================================================= */
(() => {
  document.documentElement.classList.add('winter');

  const FLAKE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5M3.6 10.6l3.6-.6-1.2-3.4M20.4 13.4l-3.6.6 1.2 3.4M3.6 13.4l3.6.6-1.2 3.4M20.4 10.6l-3.6-.6 1.2-3.4"/></svg>';
  const awd = (id) => typeof SPECS !== 'undefined' && SPECS[id] && SPECS[id].drive === 'Allrad';
  const awdBadge = () => {
    const b = document.createElement('span');
    b.className = 'winter-awd';
    b.innerHTML = `${FLAKE}Allrad · Winterfit`;
    return b;
  };

  /* ---------- Karten: Allrad-Autos markieren ---------- */
  const markCards = () => $$('.car[data-id]').forEach((c) => {
    if (awd(c.dataset.id) && !$('.winter-awd', c)) $('.car__media', c).appendChild(awdBadge());
  });
  markCards();

  /* ---------- Startseite ---------- */
  const hero = $('.hero__content');
  if (hero) {
    const badge = document.createElement('span');
    badge.className = 'winter-badge reveal is-in';
    badge.innerHTML = `${FLAKE}Winter Special 2026/27`;
    hero.insertBefore(badge, hero.firstElementChild);

    // Laufband: Winter-Hinweise ergänzen (beide Hälften gleich, damit es nahtlos läuft)
    const track = $('.marquee__track');
    if (track) {
      const half = track.children.length / 2;
      const extra = ['❄ Winter Special', 'Allrad-Flotte', 'Gutscheine zu Weihnachten'];
      [half, 0].forEach((pos) => {
        extra.slice().reverse().forEach((t) => {
          const s = document.createElement('span');
          s.className = 'hl';
          s.textContent = t;
          track.insertBefore(s, track.children[pos]);
        });
      });
    }

    // Winter-Special-Sektion nach dem Laufband
    const allrad = CARS.filter((c) => awd(c.id));
    const sec = document.createElement('section');
    sec.className = 'winter-special';
    sec.id = 'winter';
    sec.innerHTML = `
      <div class="shell winter-special__grid">
        <div>
          <p class="eyebrow reveal">Winter Special</p>
          <h2 class="h2 reveal"><span class="t-light">Schnee? Eis?</span> <span class="t-bold"><em>Kein Problem.</em></span></h2>
          <p class="winter-special__lead reveal">Unsere Allrad-Sportwagen bringen dich sicher durch den Winter — auf die Skipiste, über den Pass oder zum Weihnachtsessen. Und wer noch ein Geschenk sucht: Ein Gutschein von Limmat Sportcars passt unter jeden Baum.</p>
          <div class="winter-special__ctas reveal">
            <a href="#gutschein" class="btn btn--gold">Gutschein verschenken</a>
            <a href="#kontakt" class="btn btn--ghost">Winterfahrt anfragen</a>
          </div>
        </div>
        <div class="reveal">
          <p class="winter-list__title">${allrad.length} Fahrzeuge mit Allrad</p>
          <ul class="winter-list">
            ${allrad.map((c) => `
              <li><a href="${carUrl(c)}">
                <img src="${img(c.images[0], 300)}" alt="" loading="lazy">
                <div><strong>${c.name}</strong><span>${SPECS[c.id].ps} PS · ${SPECS[c.id].driveNote}</span></div>
                <em>ab ${chf(c.prices['3h'])}</em>
              </a></li>`).join('')}
          </ul>
        </div>
      </div>`;
    const anchor = $('.marquee') || $('#flotte');
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
    $$('.reveal', sec).forEach((el) => el.classList.add('is-in'));

  }

  /* ---------- Fahrzeugseite ---------- */
  const tag = $('#carTag');
  const id = new URLSearchParams(location.search).get('auto');
  if (tag && awd(id)) tag.insertAdjacentElement('afterend', awdBadge());

  /* ---------- Schneefall ---------- */
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'snow';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, flakes = [];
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
})();
