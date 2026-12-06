/* ================= Lé Chai — interactions & scroll story ================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Loader ---------- */
  const fill = $('#loaderFill');
  const critical = ['assets/img/cut-chai.webp', 'assets/img/cut-trio.webp', 'assets/img/cut-iced.webp', 'assets/img/logo-red.png'];
  let loaded = 0, shown = 0;
  const t0 = performance.now();
  critical.forEach(src => { const i = new Image(); i.onload = i.onerror = () => loaded++; i.src = src; });
  (function tick() {
    const target = Math.min(100, (loaded / critical.length) * 85 + Math.min(15, (performance.now() - t0) / 80));
    shown += (target - shown) * 0.12;
    fill.style.width = shown + '%';
    if (loaded >= critical.length && performance.now() - t0 > 1100 && shown > 97) {
      fill.style.width = '100%';
      setTimeout(() => { $('#loader').classList.add('done'); document.body.classList.remove('is-loading'); }, 250);
      return;
    }
    if (performance.now() - t0 > 7000) { $('#loader').classList.add('done'); document.body.classList.remove('is-loading'); return; }
    requestAnimationFrame(tick);
  })();

  /* ---------- Header + fullscreen menu ---------- */
  const hdr = $('#hdr');
  $('#burger').addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    document.body.classList.toggle('lock', open);
  });
  window.closeFsMenu = () => { document.body.classList.remove('menu-open', 'lock'); };
  $$('#fsMenu a').forEach(a => a.addEventListener('click', closeFsMenu));

  /* ---------- Scroll story ---------- */
  const story = $('#story');
  const els = { chai: $('#pChai'), trio: $('#pTrio'), iced: $('#pIced'), steam: $('#steam'), hint: $('#hint'), word: $('#bigWord'), copy: $('#introCopy'), cta: $('#storyCta') };

  // keyframes: [p, x(vw), y(vh), scale, rot, opacity]
  const KF = {
    desk: {
      chai: [[0, 0, 60, .9, -6, 1], [.25, 0, 4, 1, 0, 1], [.42, 0, 4, 1, 0, 1], [.64, -24, 18, .72, -4, 1], [1, -24, 18, .72, -4, 1]],
      trio: [[0, 0, 75, .6, 0, 0], [.42, 0, 75, .6, 0, 0], [.64, 0, 15, .95, 0, 1], [1, 0, 15, .95, 0, 1]],
      iced: [[0, 40, 30, .6, 14, 0], [.44, 40, 30, .6, 14, 0], [.66, 24, 17, .74, 4, 1], [1, 24, 17, .74, 4, 1]]
    },
    mob: {
      chai: [[0, 0, 56, .7, -6, 1], [.25, 0, 1, .74, 0, 1], [.42, 0, 1, .74, 0, 1], [.64, -25, 20, .42, -6, 1], [1, -25, 20, .42, -6, 1]],
      trio: [[0, 0, 75, .45, 0, 0], [.42, 0, 75, .45, 0, 0], [.64, 0, 27, .58, 0, 1], [1, 0, 27, .58, 0, 1]],
      iced: [[0, 45, 30, .45, 14, 0], [.44, 45, 30, .45, 14, 0], [.66, 26, 21, .43, 6, 1], [1, 26, 21, .43, 6, 1]]
    }
  };
  function interp(frames, p) {
    if (p <= frames[0][0]) return frames[0].slice(1);
    for (let i = 1; i < frames.length; i++) {
      const a = frames[i - 1], b = frames[i];
      if (p <= b[0]) {
        const t = ease((p - a[0]) / (b[0] - a[0] || 1));
        return a.slice(1).map((v, k) => v + (b[k + 1] - v) * t);
      }
    }
    return frames[frames.length - 1].slice(1);
  }
  const ramp = (p, a, b) => clamp((p - a) / (b - a), 0, 1);

  let vw = innerWidth, vh = innerHeight;
  function place(el, [x, y, s, r, o]) {
    el.style.transform = `translate(-50%,-50%) translate(${x * vw / 100}px,${y * vh / 100}px) scale(${s}) rotate(${r}deg)`;
    el.style.opacity = o;
  }

  function renderStory() {
    const total = story.offsetHeight - vh;
    const p = clamp((scrollY - story.offsetTop) / total, 0, 1);
    const set = vw < 760 ? KF.mob : KF.desk;

    const c = interp(set.chai, p);
    place(els.chai, c);
    place(els.trio, interp(set.trio, p));
    place(els.iced, interp(set.iced, p));

    // steam sits on the chai lid
    const cupH = els.chai.offsetHeight * c[2];
    const sx = c[0] * vw / 100, sy = c[1] * vh / 100 - cupH / 2 + 10;
    els.steam.style.transform = `translate(-50%,-100%) translate(${sx}px,${sy}px) scale(${c[2]})`;
    els.steam.style.opacity = (ramp(p, .16, .26) * (1 - ramp(p, .44, .56))).toFixed(3);

    els.hint.style.opacity = 1 - ramp(p, 0, .06);
    const w = ramp(p, .08, .22) * (1 - ramp(p, .4, .5));
    els.word.style.opacity = w;
    els.word.style.transform = `scale(${1.15 - .15 * ramp(p, .08, .3)})`;

    const ci = ease(ramp(p, .52, .68));
    els.copy.style.opacity = ci;
    els.copy.style.transform = `translateX(-50%) translateY(${(1 - ci) * 40}px)`;
    els.cta.classList.toggle('on', p > .7);

    document.body.classList.toggle('in-story', p < 1);
    hdr.classList.toggle('solid', scrollY > 30);
  }

  /* ---------- Franchise parallax ---------- */
  const fr = $('.fr-float'), frSec = $('#franchise');
  function renderParallax() {
    if (!fr) return;
    const r = frSec.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const t = (r.top + r.height / 2 - vh / 2) / vh;
    fr.style.transform = `translateY(${t * 80}px) rotate(${t * -8}deg)`;
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { renderStory(); renderParallax(); ticking = false; });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { vw = innerWidth; vh = innerHeight; onScroll(); });
  renderStory();

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('active'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Journey slider ---------- */
  const steps = [
    { img: 'chai-spice.webp', title: 'Premium Leaves & Whole Spices', text: 'Strong tea leaves with cardamom, cinnamon, star anise and cloves. Only what a real chai needs.', tag: ['HANDPICKED', 'Real spices, no shortcuts'] },
    { img: 'hero-chai.webp', title: 'Brewed Slow, Served Hot', text: 'Every cup is brewed fresh on order for that deep colour and rich aroma.', tag: ['FRESHLY BREWED', 'Made to order, every time'] },
    { img: 'chai-pazhampori.webp', title: 'Malabar Classics', text: 'Golden pazham pori and coastal snacks, the way chai was always meant to be enjoyed.', tag: ['AUTHENTIC', 'Traditional Malabar snacks'] },
    { img: 'chai-cutlet.webp', title: 'Perfect Pairings', text: 'Crispy bites and hot chai. Some combinations never fail.', tag: ['PAIRINGS', 'Chai + crispy bites'] },
    { img: 'drinks-trio.webp', title: 'Chilled Creations', text: 'Frappes, iced coffee and bubble tea for the days chai needs to be cold.', tag: ['COLD BAR', 'Frappes · Iced · Bubble tea'] },
    { img: 'combo.webp', title: 'Loaded Bites', text: 'Crispy zinger burgers, loaded fries and meals made for sharing.', tag: ['COMBOS', 'Burgers · Fries · Meals'] },
    { img: 'burger-tray.webp', title: 'Hygiene First', text: 'Kitchens are sanitized hourly and our staff follow strict health protocols.', tag: ['HYGIENE POLICY', 'Kitchens sanitized hourly'], pill: 'HYGIENE' },
    { img: 'chai-snack.webp', title: 'Your Lé Chai Moment', text: 'A luxury café space built for conversations, quick hangouts and memorable bites.', tag: ['THE EXPERIENCE', 'Luxury feel, everyday prices'] }
  ];
  const track = $('#jrTrack'), dots = $('#jrDots'), cap = $('#jrCaption');
  const shield = '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>';
  steps.forEach(s => {
    track.insertAdjacentHTML('beforeend', `<div class="jr-slide"><img src="assets/img/${s.img}" alt="${s.title}" loading="lazy"><div class="tag"><span class="tag-ic">${shield}</span><div><small>${s.tag[0]}</small><b>${s.tag[1]}</b></div></div></div>`);
  });
  track.insertAdjacentHTML('beforeend', `<div class="jr-slide final"><img src="assets/img/hero-chai.webp" alt=""><div class="jr-final"><img src="assets/img/logo-white.png" alt="Lé Chai"><h3>FROM LEAF. WITH LOVE. TO YOU.</h3><p>Every cup follows the same careful journey.</p><button class="btn btn-white" id="jrReplay">↻ Replay Journey</button></div></div>`);
  const total = steps.length + 1;
  for (let i = 0; i < total; i++) {
    const d = document.createElement('button');
    d.className = 'jr-dot'; d.setAttribute('aria-label', 'Step ' + (i + 1));
    if (steps[i] && steps[i].pill) d.innerHTML = `<span class="pill">${steps[i].pill}</span>`;
    d.onclick = () => go(i, true);
    dots.appendChild(d);
  }
  let cur = 0, timer = null, inView = false;
  function go(i, user) {
    cur = (i + total) % total;
    track.style.transform = `translateX(${-cur * 100}%)`;
    $$('.jr-slide', track).forEach((s, k) => s.classList.toggle('active', k === cur));
    $$('.jr-dot', dots).forEach((d, k) => { d.classList.toggle('done', k < cur); d.classList.toggle('cur', k === cur); });
    $('#jrFill').style.width = (cur / (total - 1) * 100) + '%';
    const s = steps[cur] || { title: 'From leaf. With love. To you.', text: 'A carefully crafted journey from the finest leaves to your favourite cup.' };
    cap.classList.remove('swap'); void cap.offsetWidth; cap.classList.add('swap');
    $('h4', cap).textContent = s.title; $('p', cap).textContent = s.text;
    if (user) restart();
  }
  function restart() {
    clearInterval(timer);
    if (!inView) return;
    timer = setInterval(() => { if (cur < total - 1) go(cur + 1); else clearInterval(timer); }, 4200);
  }
  $('#jrPrev').onclick = () => go(cur - 1, true);
  $('#jrNext').onclick = () => go(cur + 1, true);
  track.addEventListener('click', e => { if (e.target.closest('#jrReplay')) go(0, true); });
  // swipe
  let sx0 = null;
  track.addEventListener('touchstart', e => sx0 = e.touches[0].clientX, { passive: true });
  track.addEventListener('touchend', e => {
    if (sx0 === null) return;
    const dx = e.changedTouches[0].clientX - sx0;
    if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1), true);
    sx0 = null;
  });
  new IntersectionObserver(es => { inView = es[0].isIntersecting; inView ? restart() : clearInterval(timer); }, { threshold: .4 }).observe($('#jrSlider'));
  go(0);

  /* ---------- Menu catalog (adds to the same cart as the order modal) ---------- */
  const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=80`;
  const catalog = {
    'Cold Coffee': [['Frappe', 140, 'assets/img/iced-coffee.webp'], ['Hazelnut Frappe', 140, 'assets/img/drinks-trio.webp'], ['Brownie Shots', 160, U('1551024601-bec78aea704b')], ['Caramel Frappe', 160, U('1572490122747-3968b75cc699')]],
    'Milkshakes': [['Chikku', 90, U('1553177595-4de2bb0842b9')], ['Mango Milkshake', 100, U('1571115177098-24ec42ed204d')], ['Dry Fruits Shake', 120, U('1572490122747-3968b75cc699')], ['Oreo Bonanza', 120, U('1553177595-4de2bb0842b9')]],
    'Fried Chicken': [['Fried Chicken 1 Piece', 90, U('1626082927389-6cd097cdc6ec')], ['Snack Meal', 190, U('1626082927389-6cd097cdc6ec')], ['Dinner Meal', 360, U('1626082927389-6cd097cdc6ec')], ['Family Meal', 1080, U('1626082927389-6cd097cdc6ec')]],
    'Burgers': [['Classic Chicken Burger', 120, 'assets/img/combo.webp'], ['Zinger Burger', 160, 'assets/img/burger-tray.webp'], ['BBQ Chicken Burger', 180, U('1568901346375-23c9450c58cd')], ['Monster Burger', 380, U('1568901346375-23c9450c58cd')]],
    'Pizzas': [['BBQ Chicken Pizza (Small)', 260, U('1513104890138-7c749659a591')], ['Peri Peri Chicken Pizza (Small)', 290, U('1513104890138-7c749659a591')], ['Margherita Pizza (Small)', 300, U('1513104890138-7c749659a591')], ['Mexican Chicken Pizza (Small)', 370, U('1513104890138-7c749659a591')]]
  };
  const tabs = $('#tabs'), grid = $('#catalog');
  function showCat(name) {
    $$('.tab', tabs).forEach(t => t.classList.toggle('active', t.dataset.c === name));
    grid.innerHTML = catalog[name].map(([n, p, img], i) => `
      <article class="item" style="animation-delay:${i * 70}ms">
        <div class="item-img"><img src="${img}" alt="${n}" loading="lazy"></div>
        <h3>${n.replace(' (Small)', '')}</h3><p class="price">₹${p}${n.includes('(Small)') ? ' onwards' : ''}</p>
        <div class="item-row">
          <div class="qty"><button data-d="-1" aria-label="Less">−</button><span>1</span><button data-d="1" aria-label="More">+</button></div>
          <button class="add" data-n="${n}" data-p="${p}">ADD TO CART</button>
        </div>
      </article>`).join('');
  }
  Object.keys(catalog).forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'tab'; b.textContent = c; b.dataset.c = c;
    b.onclick = () => showCat(c);
    tabs.appendChild(b);
  });
  showCat('Cold Coffee');
  grid.addEventListener('click', e => {
    const q = e.target.closest('.qty button');
    if (q) { const sp = $('span', q.parentElement); sp.textContent = Math.max(1, +sp.textContent + +q.dataset.d); return; }
    const a = e.target.closest('.add');
    if (a) {
      const sp = $('.qty span', a.parentElement), n = +sp.textContent;
      for (let k = 0; k < n; k++) updateCart(a.dataset.n, +a.dataset.p, 1);
      sp.textContent = 1;
      showToast(`${n} × ${a.dataset.n.replace(' (Small)', '')} added to cart`);
      a.textContent = 'ADDED ✓'; setTimeout(() => a.textContent = 'ADD TO CART', 1200);
    }
  });

  /* ---------- Accordion ---------- */
  window.toggleAccordion = btn => {
    const acc = btn.parentElement, body = btn.nextElementSibling, open = acc.classList.contains('open');
    $$('.acc').forEach(a => { a.classList.remove('open'); a.querySelector('.acc-body').style.maxHeight = null; });
    if (!open) { acc.classList.add('open'); body.style.maxHeight = body.scrollHeight + 'px'; }
  };

  /* ---------- Lightbox ---------- */
  window.openLightbox = el => {
    $('#lightbox-img').src = $('img', el).src;
    $('#lightbox').classList.add('on');
    document.body.classList.add('lock');
  };
  window.closeLightbox = () => { $('#lightbox').classList.remove('on'); document.body.classList.remove('lock'); };
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeLightbox(); closeOrderModal(); closeFsMenu(); } });
  $('#orderModal').addEventListener('click', e => { if (e.target.id === 'orderModal') closeOrderModal(); });
})();
