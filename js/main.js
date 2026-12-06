/* ================= Lé Chai — interactions & scroll story ================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Loader ---------- */
  const fill = $('#loaderFill');
  const critical = [(innerWidth > 820 ? 'assets/img/hero-desktop.webp' : 'assets/img/hero-main.webp'), 'assets/img/cut-chai.webp', 'assets/img/cut-frappe.webp', 'assets/img/logo-label.png'];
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

  /* ---------- Scroll story: glass to glass ---------- */
  const story = $('#story');
  const prods = $$('.sp'), texts = $$('.st'), railBtns = $$('#rail button');
  const hero = $('#hero'), heroBg = $('#heroBg'), hint = $('#hint'), glow = $('#glow'), bignum = $('#bignum'), steam = $('#steam'), rail = $('#rail'), shadow = $('#shadow');
  const N = prods.length, SPAN = N + .55, C0 = 1.05;           // scene i is centred at s = C0 + i
  const COLORS = [[181, 18, 27], [150, 82, 38], [128, 70, 170], [214, 44, 34]];
  const ramp = (v, a, b) => clamp((v - a) / (b - a), 0, 1);
  const smooth = t => t * t * (3 - 2 * t);
  let vw = innerWidth, vh = innerHeight;

  function storyTotal() { return story.offsetHeight - vh; }
  function renderStory() {
    const total = storyTotal();
    const p = clamp((scrollY - story.offsetTop) / total, 0, 1);
    const s = p * SPAN;
    const mob = vw <= 820;

    // hero
    const ho = 1 - ramp(s, .02, .4);
    hero.style.opacity = ho;
    hero.style.transform = `translateY(${-s * 12}vh) scale(${1 - .08 * ramp(s, 0, .6)})`;
    hero.style.visibility = ho <= 0 ? 'hidden' : 'visible';
    const hb = 1 - ramp(s, .08, .62);
    heroBg.style.opacity = hb;
    heroBg.style.transform = `scale(${1 + .12 * ramp(s, 0, .8)})`;
    heroBg.style.visibility = hb <= 0 ? 'hidden' : 'visible';
    hint.style.opacity = 1 - ramp(s, 0, .15);

    // glow colour follows the scene
    const f = clamp(s - C0, 0, N - 1), k = Math.floor(f), t = f - k;
    const c1 = COLORS[k], c2 = COLORS[Math.min(k + 1, N - 1)];
    const col = c1.map((v, i) => Math.round(v + (c2[i] - v) * smooth(t)));
    const gx = mob ? 50 : 58, gy = mob ? 42 : 54;
    const intensity = .18 + .3 * ramp(s, .2, .9);
    glow.style.background = `radial-gradient(38% 48% at ${gx}% ${gy}%, rgba(${col},${intensity}) 0%, rgba(${col},${intensity * .35}) 45%, transparent 75%), radial-gradient(60% 40% at 50% 110%, rgba(${col},.18), transparent 70%)`;

    let active = 0, best = 9, activeRect = null;
    prods.forEach((el, i) => {
      let d = s - (C0 + i);
      if (i === N - 1 && d > 0) d = 0;
      const a = Math.min(Math.abs(d), 1.2);
      const o = 1 - smooth(clamp((a - .22) / .56, 0, 1));
      const m = Math.max(0, a - .22);
      let y, sc, r, bl;
      if (d < 0) { y = m * 34; sc = 1 - .3 * Math.min(m, 1); r = 10 * m; bl = 18 * m; }      // next glass rises into place
      else { y = -m * 16; sc = 1 + .1 * Math.min(m, 1); r = -6 * m; bl = 20 * m; }           // current glass dissolves upward
      el.style.transform = `translate(-50%,-50%) translateY(${y}vh) scale(${sc}) rotate(${r}deg)`;
      el.style.opacity = o;
      el.style.filter = mob ? 'drop-shadow(0 30px 30px rgba(0,0,0,.6))' : `blur(${bl.toFixed(1)}px) drop-shadow(0 50px 50px rgba(0,0,0,.65))`;
      if (Math.abs(d) < best) { best = Math.abs(d); active = i; }

      const tx = texts[i];
      const to = 1 - smooth(clamp((a - .2) / .3, 0, 1));
      tx.style.opacity = to;
      tx.style.transform = (mob ? '' : 'translateY(-50%) ') + `translateY(${-d * (mob ? 50 : 90)}px)`;
      tx.classList.toggle('on', to > .5);
      $('.st-idx i', tx).style.setProperty('--k', to);

      if (i === 0) {
        const so = o * (1 - ramp(Math.abs(d), .12, .35));
        steam.style.opacity = so.toFixed(3);
        if (so > 0) {
          const rc = el.getBoundingClientRect();
          steam.style.transform = `translate(${rc.left + rc.width * .5 - 70}px,${rc.top - 150}px) scale(${rc.width / 300})`;
        }
      }
    });

    // floor shadow under the active product
    const ap = prods[active], arc = ap.getBoundingClientRect();
    shadow.style.transform = `translate(-50%,-50%) translateY(${arc.bottom - vh * (mob ? .42 : .52) - 8}px) scaleX(${Math.max(.3, arc.width / (vw * (mob ? .7 : .34)))})`;
    shadow.style.opacity = (parseFloat(ap.style.opacity) * .9).toFixed(2);

    bignum.textContent = '0' + (active + 1);
    bignum.style.opacity = ramp(s, .45, .9);
    rail.classList.toggle('on', s > .5);
    railBtns.forEach((b, i) => b.classList.toggle('active', i === active && s > .5));

    document.body.classList.toggle('in-story', p < 1);
    hdr.classList.toggle('solid', scrollY > 30);
  }
  railBtns.forEach((b, i) => b.addEventListener('click', () => {
    scrollTo({ top: story.offsetTop + (C0 + i) / SPAN * storyTotal(), behavior: 'smooth' });
  }));

  /* ---------- Franchise parallax ---------- */
  const fr = $('.fr-store'), frSec = $('#franchise');
  function renderParallax() {
    if (!fr) return;
    const r = frSec.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const t = (r.top + r.height / 2 - vh / 2) / vh;
    fr.style.transform = (innerWidth > 820 ? 'translateY(-50%) ' : '') + `translateY(${t * 50}px) rotate(${2 - t * 4}deg)`;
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

  /* ---------- Journey slider ---------- */
  const steps = [
    { img: 'j1-spices.webp', title: 'Premium Leaves & Whole Spices', text: 'Strong tea leaves with cardamom, cinnamon and star anise. Only what a real chai needs.', tag: ['HANDPICKED', 'Real spices, no shortcuts'] },
    { img: 'j2-brewing.webp', title: 'Brewed Slow, Poured Hot', text: 'Every cup is brewed fresh on order for that deep colour and rich aroma.', tag: ['FRESHLY BREWED', 'Made to order, every time'] },
    { img: 'j3-pazhampori.webp', title: 'Malabar Classics', text: 'Golden pazham pori with hot chai, the way it was always meant to be enjoyed.', tag: ['AUTHENTIC', 'Traditional Malabar snacks'] },
    { img: 'j4-snacks.webp', title: 'Perfect Pairings', text: 'Crispy samosas, cutlets and hot chai. Some combinations never fail.', tag: ['PAIRINGS', 'Chai + crispy bites'] },
    { img: 'j5-cold-bar.webp', title: 'Chilled Creations', text: 'Chocolate, caramel and taro bubble tea for the days chai needs to be cold.', tag: ['COLD BAR', 'Frappes · Bubble tea'] },
    { img: 'j6-combo.webp', title: 'Loaded Bites', text: 'Crispy zinger burgers, golden fries and meals made for sharing.', tag: ['COMBOS', 'Burgers · Fries · Meals'] },
    { img: 'j7-kitchen.webp', title: 'Hygiene First', text: 'Kitchens are sanitized hourly and our staff follow strict health protocols.', tag: ['HYGIENE POLICY', 'Kitchens sanitized hourly'], pill: 'HYGIENE' },
    { img: 'j8-cafe.webp', title: 'Your Lé Chai Moment', text: 'A luxury café space built for conversations, quick hangouts and memorable bites.', tag: ['THE EXPERIENCE', 'Luxury feel, everyday prices'] }
  ];
  const track = $('#jrTrack'), dots = $('#jrDots'), cap = $('#jrCaption');
  const shield = '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>';
  steps.forEach(s => {
    track.insertAdjacentHTML('beforeend', `<div class="jr-slide"><img src="assets/img/${s.img}" alt="${s.title}" loading="lazy"><div class="tag"><span class="tag-ic">${shield}</span><div><small>${s.tag[0]}</small><b>${s.tag[1]}</b></div></div></div>`);
  });
  track.insertAdjacentHTML('beforeend', `<div class="jr-slide final"><img src="assets/img/hero-main.webp" alt=""><div class="jr-final"><img src="assets/img/logo-label.png" alt="Lé Chai"><h3>From leaf. With love. <em>To you.</em></h3><button class="btn btn-red" id="jrReplay">↻ Replay Journey</button></div></div>`);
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
    const s = steps[cur] || { title: 'Love in every sip', text: 'A carefully crafted journey from the finest leaves to your favourite cup.' };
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

  /* ---------- Signature picks (branded photos only — adds to the same cart as the order modal) ---------- */
  const picks = [
    ['Hazelnut Chocolate Frappe', 170, 'm-choc-frappe.webp', 'Cold Coffee'],
    ['Caramel Frappe', 160, 'm-caramel-frappe.webp', 'Cold Coffee'],
    ['Zinger Burger', 160, 'm-zinger.webp', 'Burgers'],
    ['Classic Chicken Burger', 120, 'm-classic-burger.webp', 'Burgers'],
    ['French Fries', 100, 'm-fries.webp', 'Starters']
  ];

  const grid = $('#catalog');
  grid.innerHTML = picks.map(([n, p, img, tag], i) => `
    <article class="item reveal" style="transition-delay:${i * 90}ms">
      <div class="item-img"><span class="item-tag">${tag}</span><img src="assets/img/${img}" alt="${n}" loading="lazy"></div>
      <div class="item-body">
        <h3>${n}</h3><p class="price"><b>₹${p}</b></p>
        <div class="item-row">
          <div class="qty"><button data-d="-1" aria-label="Less">−</button><span>1</span><button data-d="1" aria-label="More">+</button></div>
          <button class="add" data-n="${n}" data-p="${p}">ADD TO CART</button>
        </div>
      </div>
    </article>`).join('');
  grid.addEventListener('click', e => {
    const q = e.target.closest('.qty button');
    if (q) { const sp = $('span', q.parentElement); sp.textContent = Math.max(1, +sp.textContent + +q.dataset.d); return; }
    const a = e.target.closest('.add');
    if (a) {
      const sp = $('.qty span', a.parentElement), n = +sp.textContent;
      for (let k = 0; k < n; k++) updateCart(a.dataset.n, +a.dataset.p, 1);
      sp.textContent = 1;
      showToast(`${n} × ${a.dataset.n} added to cart`);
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
  /* ---------- Embers (floating particles in the story) ---------- */
  const emb = $('#embers');
  if (emb) for (let i = 0; i < 22; i++) {
    const e = document.createElement('i');
    const sz = 2 + Math.random() * 4;
    e.style.cssText = `left:${Math.random() * 100}%;width:${sz}px;height:${sz}px;animation-duration:${7 + Math.random() * 9}s;animation-delay:${-Math.random() * 14}s;opacity:${.25 + Math.random() * .6}`;
    emb.appendChild(e);
  }

  /* ---------- Cursor glow + card tilt (desktop only) ---------- */
  const fine = matchMedia('(pointer:fine)').matches;
  const cg = $('#cursorGlow');
  if (fine && cg) {
    addEventListener('pointermove', e => { cg.style.transform = `translate(${e.clientX - 300}px,${e.clientY - 300}px)`; cg.style.opacity = 1; }, { passive: true });
    document.addEventListener('pointerleave', () => cg.style.opacity = 0);
  }
  if (fine) $$('.item, .f-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)`;
      card.style.setProperty('--mx', (x + .5) * 100 + '%'); card.style.setProperty('--my', (y + .5) * 100 + '%');
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { const t = e.target; t.classList.add('active'); io.unobserve(t); setTimeout(() => t.style.transitionDelay = '0ms', 1600); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

})();
