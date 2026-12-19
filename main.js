/* A&H Cakes — shared script. Each part runs only if its section is on the page. */
{
const WA = 'https://wa.me/923034870517';
const wa = t => WA + '?text=' + encodeURIComponent(t);
const $ = id => document.getElementById(id);

const ico = {
  cake:'<path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 5 0M12 12V8M12 5.5c-.8 0-1.3-.7-1-1.5L12 2l1 2c.3.8-.2 1.5-1 1.5"/>',
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  cupcake:'<path d="M6 12h12l-1.5 9h-9L6 12ZM5 12a3 3 0 0 1 1-5.5A4 4 0 0 1 12 4a4 4 0 0 1 6 2.5A3 3 0 0 1 19 12M10 12l.5 9M14 12l-.5 9"/>',
  brownie:'<path d="M3 10l9-4 9 4-9 4-9-4ZM3 10v5l9 4 9-4v-5M12 14v5"/>',
  cup:'<path d="M6 9h12l-1.2 11a1 1 0 0 1-1 1H8.2a1 1 0 0 1-1-1L6 9ZM5 9h14M9 9a3 3 0 0 1 6 0M12 3v3"/>',
  gift:'<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-1-3-5-4-5-1.5S10 7 12 7Zm0 0c1-3 5-4 5-1.5S14 7 12 7Z"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>',
  leaf:'<path d="M5 19c0-9 6-14 14-14 0 8-5 14-14 14ZM5 19l7-7"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.5 2.3 2 4 2s3-.5 4-2M9 9.5h.01M15 9.5h.01"/>',
  chat:'<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 10h8"/>',
  pen:'<path d="M4 20l4-1 11-11-3-3L5 16l-1 4ZM14 7l3 3"/>'
};
const svg = (k, s = 26) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ico[k]}</svg>`;

const menu = [
  {n:'Customized Cakes', d:'Your theme, colours, characters and message, designed just for you. Single or multi-tier.', big:'cake-17.jpg', alt:'Blue two-tier fourth birthday cake with a teddy bear topper'},
  {n:'Birthday & Anniversary Cakes', d:'Classic buttercream cakes with roses, rosettes and hand-piped names.', i:'heart'},
  {n:'Cupcakes', d:'Soft, swirled cupcakes for parties, gifts and dessert tables.', i:'cupcake'},
  {n:'Brownies', d:'Rich, fudgy brownies, perfect by the box.', i:'brownie'},
  {n:'Cream Puffs', d:'Light pastry shells filled with smooth fresh cream, plain or chocolate-dipped.', photo:'reel-04.jpg', alt:'Tray of cream puffs, some dipped in chocolate'},
  {n:'Delicious Desserts', d:'Dessert cups and sweet treats to finish any meal, made fresh for parties and dinners.', i:'cup', w:1},
  {n:'Special Occasion Treats', d:'Treat boxes for Eid, baby showers, engagements, office celebrations and surprise gifts.', i:'gift', w:1}
];
const orderLink = n => wa(`Hi A&H Cakes! I'd like to order: ${n}.`);
const card = m => m.big || m.photo
  ? `<article class="item ${m.big ? 'big' : 'photo'} rv"><img src="${m.big || m.photo}" alt="${m.alt}" loading="lazy"><div class="tx"><h3>${m.n}</h3><p>${m.d}</p><a href="${orderLink(m.n)}" target="_blank" rel="noopener">Order on WhatsApp →</a></div></article>`
  : `<article class="item rv${m.w ? ' wide' : ''}"><div class="ic">${svg(m.i)}</div><h3>${m.n}</h3><p>${m.d}</p><a href="${orderLink(m.n)}" target="_blank" rel="noopener">Order this →</a></article>`;
if ($('bento')) $('bento').innerHTML = menu.slice(0, +($('bento').dataset.limit || menu.length)).map(card).join('');
if ($('tick')) $('tick').innerHTML = [0, 1].map(() => menu.map(m => `<span>${m.n}</span>`).join('')).join('');

/* Photos: file, caption, tag, width (height is 1200) */
const pics = [
  ['cake-17.jpg','Blue teddy bear two-tier cake','kids',900],
  ['cake-16.jpg','Pink rose swirl cake','floral',900],
  ['cake-15.jpg','Chocolate birthday cake','message',900],
  ['cake-07.jpg','Anniversary cake with buttercream roses','anniversary',900],
  ['cake-01.jpg','Superhero birthday cake','kids',900],
  ['cake-10.jpg','Blue rosette cake, boxed and ready','floral',900],
  ['cake-14.jpg','Lilac bows birthday cake','message',900],
  ['cake-05.jpg','Pink two-tier first birthday','kids',900],
  ['cake-03.jpg','Pink rosette crown cake','floral',900],
  ['cake-13.jpg','Lilac rosette message cake','message',1019],
  ['cake-06.jpg','Two-tier theme cake','kids',900],
  ['cake-12.jpg','White rosette cake with pearls','floral',900],
  ['cake-04.jpg','Rectangular birthday cake','message',900],
  ['cake-11.jpg','Pink and white rosette cake','floral',900],
  ['cake-02.jpg','White rosette birthday cake','floral',675],
  ['cake-08.jpg','Lilac script birthday cake','message',675],
  ['cake-09.jpg','Pink cake with yellow rosettes','floral',675]
];
const reels = [
  ['reel-01','Lilac bows birthday cake'],['reel-13','Blue teddy bear cake'],['reel-04','Chocolate-dipped cream puffs'],
  ['reel-02','Blue rosette cake with ribbon'],['reel-12','Two-tier theme cake'],['reel-05','Fresh cream puffs'],
  ['reel-09','Pink butterfly message cake'],['reel-06','Pink first birthday cake'],['reel-10','Anniversary roses'],
  ['reel-08','Pink cake with yellow rosettes'],['reel-07','Birthday cake for the boss'],['reel-11','Anniversary cake close-up'],
  ['reel-03','Cream puff platter']
];

const lb = $('lb');
let list = [], cur = 0, mode = 'img';
const show = i => {
  cur = (i + list.length) % list.length;
  const it = list[cur];
  $('lbCap').textContent = it[1];
  if (mode === 'img') { $('lbImg').src = it[0]; $('lbImg').alt = it[1]; }
  else { const v = $('lbVid'); v.poster = it[0] + '.jpg'; v.src = it[0] + '.mp4'; v.play().catch(() => {}); }
};
const open = (arr, i, m) => {
  list = arr; mode = m;
  $('lbImg').hidden = m !== 'img'; $('lbVid').hidden = m === 'img';
  show(i); lb.showModal();
};
if (lb) {
  $('lbPrev').onclick = () => show(cur - 1);
  $('lbNext').onclick = () => show(cur + 1);
  $('lbClose').onclick = () => lb.close();
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  lb.addEventListener('close', () => { const v = $('lbVid'); v.pause(); v.removeAttribute('src'); v.load(); });
}

const masonry = $('masonry');
if (masonry) {
  const limit = +(masonry.dataset.limit || pics.length);
  const shown = pics.slice(0, limit);
  masonry.innerHTML = shown.map((p, i) => `<button class="shot rv" data-i="${i}" data-tag="${p[2]}" aria-label="View ${p[1]}"><img src="${p[0]}" alt="${p[1]}" width="${p[3]}" height="1200" loading="lazy"><span>${p[1]}</span></button>`).join('');
  masonry.addEventListener('click', e => {
    const b = e.target.closest('.shot'); if (!b) return;
    const vis = [...masonry.querySelectorAll('.shot:not([hidden])')];
    open(vis.map(x => shown[+x.dataset.i]), vis.indexOf(b), 'img');
  });
  const chips = $('chips');
  if (chips) chips.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    chips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
    masonry.querySelectorAll('.shot').forEach(s => { s.hidden = c.dataset.f !== 'all' && s.dataset.tag !== c.dataset.f; s.classList.add('in'); });
  });
}

const rg = $('reels');
if (rg) {
  rg.innerHTML = reels.map((r, i) => `<button class="reel-tile rv" data-i="${i}" aria-label="Play video: ${r[1]}"><img src="${r[0]}.jpg" alt="" loading="lazy"><span class="play"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span><span class="cap">${r[1]}</span></button>`).join('');
  rg.addEventListener('click', e => { const b = e.target.closest('.reel-tile'); if (b) open(reels, +b.dataset.i, 'vid'); });
}

if ($('vals')) $('vals').innerHTML = [['leaf','Quality'],['star','Freshness'],['eye','Beautiful presentation'],['smile','Great taste']].map(v => `<div>${svg(v[0], 24)}${v[1]}</div>`).join('');

if ($('steps')) $('steps').innerHTML = [
  ['chat','Share your idea','Send us your occasion, theme, colours or a reference picture on WhatsApp.'],
  ['pen','Confirm the details','We agree on the design, size, flavour and the date you need it.'],
  ['cake','Enjoy your cake','Your order is freshly prepared for your day, ready to make it sweet.']
].map(s => `<div class="step rv"><div class="ic">${svg(s[0], 30)}</div><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');

/* Order form */
const form = $('orderForm');
if (form) {
  $('fItem').innerHTML = menu.map(m => `<option>${m.n}</option>`).join('');
  const pre = new URLSearchParams(location.search).get('item');
  if (pre && menu.some(m => m.n === pre)) $('fItem').value = pre;
  const f = id => $(id).value.trim();
  const build = () => {
    const lines = ["Hi A&H Cakes! I'd like to place an order.", '', 'Name: ' + f('fName'), 'Occasion: ' + f('fOcc'), 'Item: ' + f('fItem')];
    if (f('fDate')) lines.push('Date needed: ' + f('fDate'));
    if (f('fSize')) lines.push('Size / servings: ' + f('fSize'));
    if (f('fFlav')) lines.push('Flavour: ' + f('fFlav'));
    if (f('fNotes')) lines.push('Design / message: ' + f('fNotes'));
    $('sendBtn').href = wa(lines.join('\n'));
  };
  form.addEventListener('input', () => { build(); if (f('fName')) $('err').hidden = true; });
  form.addEventListener('change', build);
  form.addEventListener('submit', e => e.preventDefault());
  $('sendBtn').addEventListener('click', e => { if (!f('fName')) { e.preventDefault(); $('err').hidden = false; $('fName').focus(); } else build(); });
  build();
}

/* Mobile menu */
const btn = $('menuBtn'), links = $('links');
if (btn) {
  btn.onclick = () => { const o = links.classList.toggle('open'); btn.setAttribute('aria-expanded', o); };
  links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
}

/* Sprinkles in the hero */
const sp = $('sprinkles');
if (sp && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cols = ['#c8203c','#ff9fb0','#fff','#f4b860','#a58bd6','#7fc8a9'];
  sp.innerHTML = Array.from({length: 22}, () => `<i class="sprinkle" style="left:${Math.random() * 100}%;top:-20px;background:${cols[Math.floor(Math.random() * cols.length)]};animation-duration:${9 + Math.random() * 10}s;animation-delay:-${Math.random() * 18}s"></i>`).join('');
}

/* Reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), {threshold: .1});
document.querySelectorAll('.rv').forEach(el => io.observe(el));
if ($('yr')) $('yr').textContent = new Date().getFullYear();
}
