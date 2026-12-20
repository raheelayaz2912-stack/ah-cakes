/* A&H Cakes — shared script. Content is already in the HTML; this adds the interactive parts. */
{
const WA = 'https://wa.me/923034870517';
const wa = t => WA + '?text=' + encodeURIComponent(t);
const $ = id => document.getElementById(id);

/* Photo and video viewer */
const lb = $('lb');
let list = [], cur = 0, mode = 'img';
const show = i => {
  cur = (i + list.length) % list.length;
  const it = list[cur];
  $('lbCap').textContent = it.cap;
  if (mode === 'img') { $('lbImg').src = it.src; $('lbImg').alt = it.cap; }
  else { const v = $('lbVid'); v.poster = it.poster; v.src = it.src; v.play().catch(() => {}); }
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
  masonry.addEventListener('click', e => {
    const b = e.target.closest('.shot'); if (!b) return;
    const vis = [...masonry.querySelectorAll('.shot:not([hidden])')];
    open(vis.map(x => { const im = x.querySelector('img'); return {src: im.getAttribute('src'), cap: im.alt}; }), vis.indexOf(b), 'img');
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
  const tiles = [...rg.querySelectorAll('.reel-tile')];
  const items = tiles.map(t => ({src: t.dataset.src, poster: t.querySelector('img').getAttribute('src'), cap: t.querySelector('.cap').textContent}));
  rg.addEventListener('click', e => { const b = e.target.closest('.reel-tile'); if (b) open(items, tiles.indexOf(b), 'vid'); });
}

/* Order form */
const form = $('orderForm');
if (form) {
  const pre = new URLSearchParams(location.search).get('item');
  if (pre && [...$('fItem').options].some(o => o.text === pre)) $('fItem').value = pre;
  const f = id => $(id).value.trim();
  const minD = new Date(); minD.setDate(minD.getDate() + 7);
  $('fDate').min = minD.getFullYear() + '-' + String(minD.getMonth() + 1).padStart(2, '0') + '-' + String(minD.getDate()).padStart(2, '0');
  const build = () => {
    const lines = ["Hi A&H Cakes! I'd like to place an order.", '', 'Name: ' + f('fName'), 'Phone: ' + f('fPhone'), 'Contact by: ' + f('fReach'), 'Occasion: ' + f('fOcc'), 'Item: ' + f('fItem')];
    if (f('fDate')) lines.push('Delivery date: ' + f('fDate'));
    if (f('fSize')) lines.push('Size: ' + f('fSize'));
    if (f('fFlav')) lines.push('Flavour: ' + f('fFlav'));
    const opts = ['fEgg', 'fSugar'].filter(id => $(id).checked).map(id => $(id).value);
    if (opts.length) lines.push('Special options: ' + opts.join(', '));
    if (f('fArea')) lines.push('Delivery area: ' + f('fArea'));
    if (f('fNotes')) lines.push('Design / message: ' + f('fNotes'));
    $('sendBtn').href = wa(lines.join('\n'));
  };
  const ok = () => f('fName') && f('fPhone').replace(/\D/g, '').length >= 10;
  form.addEventListener('input', () => { build(); if (ok()) $('err').hidden = true; });
  form.addEventListener('change', build);
  form.addEventListener('submit', e => e.preventDefault());
  $('sendBtn').addEventListener('click', e => { if (!ok()) { e.preventDefault(); $('err').hidden = false; (f('fName') ? $('fPhone') : $('fName')).focus(); } else build(); });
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

/* Reveal on scroll (content stays visible if this script does not run) */
document.documentElement.classList.add('js');
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), {threshold: .1});
document.querySelectorAll('.rv').forEach(el => io.observe(el));
if ($('yr')) $('yr').textContent = new Date().getFullYear();
}
