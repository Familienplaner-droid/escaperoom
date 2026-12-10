// Questory – Spiel-Engine
// Kümmert sich um Raum, Klickflächen, Inventar, Kombinieren, Schlösser,
// Hinweise, Töne und Spielstand. Inhalte kommen komplett aus den Büchern.
import { sfx, tone, sound } from './audio.js';
import { rewardedAd } from './ads.js';
import { tr, tf, getLang } from './i18n.js';
import { setFx, stopFx, fxNow } from './fx.js';

const $ = id => document.getElementById(id);
const hs = $('hs'), msgEl = $('msg'), invEl = $('inv'), ov = $('ov'), ov2 = $('ov2'), cutsEl = $('cuts'), stage = $('stage'), sceneEl = $('scene'), fxCv = $('fx');

// Der Spielstand ist EIN Objekt, das nie ersetzt wird – Bücher halten eine Referenz darauf.
const FRESH = () => ({ room: 0, f: {}, inv: [], hints: 0, t0: 0, maxDone: 0, playing: false, seen: [], hintLv: {}, freeHint: true, view: '', zoom: [] });
const S = FRESH();
let book = null, sel = null, W = 1086, H = 1448;
let ui = { screen() {}, onWin() {} };

const key = () => 'eb:' + book.id;
export function save() { try { localStorage.setItem(key(), JSON.stringify(S)); } catch (e) {} }
export function loadState(id) { try { const v = localStorage.getItem('eb:' + id); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
function resetState(v) { for (const k of Object.keys(S)) delete S[k]; Object.assign(S, FRESH(), v || {}); }

const room = () => book.rooms[S.room];
const has = i => S.inv.includes(i);
function give(i) { if (!has(i)) { S.inv.push(i); sfx('pick'); renderInv(i); } }
function take(i) { S.inv = S.inv.filter(x => x !== i); if (sel === i) sel = null; renderInv(); }
function say(t) { msgEl.classList.add('fade'); setTimeout(() => { msgEl.innerHTML = tr(t); msgEl.classList.remove('fade'); }, 120); }
const desc = i => typeof book.items[i].d === 'function' ? book.items[i].d() : book.items[i].d;
// Aufschrift auf dem Bild (übersetzbar): lbl:{t, x, y, s, c, f} – Mitte in %, Größe in % der Breite
const lbl = i => { const l = book.items[i].lbl; return l ? `<span class="iLbl" style="left:${l.x ?? 50}%;top:${l.y ?? 50}%;font-size:${l.s ?? 8}cqw;color:${l.c || '#2b2a26'};${l.f ? 'font-family:' + l.f : ''}">${tr(l.t)}</span>` : ''; };
const icon = i => { const im = `<img src="${book.asset(book.items[i].i)}" alt="">`; return book.items[i].lbl ? `<span class="iWrap">${im}${lbl(i)}</span>` : im; };

const NOPE = [
  n => tf('Mit <b>{0}</b> kommst du hier nicht weiter.', n),
  n => tf('<b>{0}</b>? Das passt hier nicht.', n),
  n => tf('Du probierst es mit <b>{0}</b>. Nichts passiert.', n),
  n => tf('Das ergibt keinen Sinn – <b>{0}</b> hilft hier nicht.', n)
];
let nopeK = 0;
const nope = n => NOPE[nopeK++ % NOPE.length](n);
const nm = i => tr(book.items[i].n);
const pick = v => typeof v === 'function' ? v() : v;

function cutStyle(src, [x, y, w, h]) {
  return `left:${x / W * 100}%;top:${y / H * 100}%;width:${w / W * 100}%;height:${h / H * 100}%;background-image:url(${src});background-size:${W / w * 100}% ${H / h * 100}%;background-position:${x / (W - w) * 100}% ${y / (H - h) * 100}%`;
}

/* ---------- Oberflächen: Raum, Blickrichtung (views) oder Nahszene (scenes) ----------
   Ein Raum ohne views/scenes verhält sich wie bisher. Mit views ist die aktuelle Ansicht die Oberfläche,
   in einer Nahszene die Szene. Bild, Klickflächen, Overlays, Cuts und Effekte kommen von der Oberfläche,
   Zustand, Kombinationen, Hinweise und Code vom Raum. */
const views = () => room().views || null;
const viewIdx = () => { const v = views(); if (!v) return -1; const k = v.findIndex(x => x.id === S.view); return k < 0 ? Math.max(0, v.findIndex(x => x.id === room().view)) : k; };
const sceneOf = n => room().scenes && room().scenes[n];
function surf() {
  const z = S.zoom && S.zoom.length && sceneOf(S.zoom[S.zoom.length - 1]);
  if (z) return z;
  const v = views(); return v ? v[viewIdx()] : room();
}
const hotOf = s => s.hot || [];
const cutsOf = s => s.cuts || [];
const ovOf = s => s.ov ? s.ov(S.f) : ['', ''];
const fxOf = s => typeof s.fx === 'function' ? s.fx(S.f) : s.fx;
let curImg = '';
const imgOf = r => r.imgFor ? r.imgFor(S.f) : r.img;
// Spezialbücher: Bilder aller Wände und Nahszenen (im aktuellen Zustand) vorab laden und dekodieren,
// damit beim Wischen und Zoomen nichts nachlädt.
const pre = new Map();
function preload() {
  const r = room(), list = [...(r.views || []), ...Object.values(r.scenes || {})];
  for (const s of list) { const src = imgOf(s); if (!src || pre.has(src)) continue;
    const i = new Image(); i.decoding = 'async'; i.src = src; pre.set(src, i); if (i.decode) i.decode().catch(() => {}); }
}
function loadRoom() {
  const r = room(), s = surf(); curImg = imgOf(s);
  $('roomImg').src = curImg; $('roomTitle').textContent = tr(r.title);
  ov.setAttribute('viewBox', `0 0 ${W} ${H}`); ov2.setAttribute('viewBox', `0 0 ${W} ${H}`);
  $('scene').style.aspectRatio = `${W}/${H}`;
  cutsEl.innerHTML = cutsOf(s).map((c, k) => `<div class="cut ${c.kind}" data-k="${k}" style="${cutStyle(c.src || curImg, c.r)};${c.origin ? 'transform-origin:' + c.origin + ';' : ''}${c.clip ? 'clip-path:' + c.clip : ''}"></div>`).join('');
}
function render() {
  const r = surf(), src = imgOf(r), cs = cutsOf(r);
  if (src !== curImg) { curImg = src; $('roomImg').src = src; cutsEl.querySelectorAll('.cut').forEach(el => { if (!cs[el.dataset.k].src) el.style.backgroundImage = `url(${src})`; }); }
  const [a, b] = ovOf(r); ov.innerHTML = a; ov2.innerHTML = b;
  cutsEl.querySelectorAll('.cut').forEach(el => el.classList.toggle('on', !!cs[el.dataset.k].on(S.f)));
  if (book.afterRender) book.afterRender();
  setFx(fxCv, sceneEl, fxOf(r), W, H); renderNav(); if (room().views || room().scenes) setTimeout(preload, 50);
  hs.innerHTML = hotOf(r).filter(h => !h.vis || h.vis()).map(h => `<button class="h" data-id="${h.id}" aria-label="${h.id}" style="left:${h.r[0] / W * 100}%;top:${h.r[1] / H * 100}%;width:${h.r[2] / W * 100}%;height:${h.r[3] / H * 100}%"></button>`).join('');
  save();
}
function renderInv(fresh) {
  const slots = Math.max(8, S.inv.length);
  invEl.innerHTML = [...Array(slots)].map((_, k) => {
    const i = S.inv[k];
    return i ? `<button class="slot${sel === i ? ' sel' : ''}${fresh === i ? ' new' : ''}" data-i="${i}" aria-label="${nm(i)}">${icon(i)}</button>` : '<div class="slot empty"></div>';
  }).join('');
  save();
}
function flash() { setTimeout(() => { const g = $('gFlash'); if (!g) return; g.style.transition = 'none'; g.setAttribute('opacity', '1'); setTimeout(() => { g.style.transition = 'opacity 1.4s'; g.setAttribute('opacity', '0'); }, 600); }, 40); }

hs.addEventListener('click', e => {
  const b = e.target.closest('.h'); if (!b) return;
  b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap');
  const h = hotOf(surf()).find(x => x.id === b.dataset.id); let t;
  if (!S.seen.includes(h.id)) S.seen.push(h.id);
  if (sel) {
    const fn = h.use && h.use[sel];
    if (fn) t = fn();
    else { t = pick(h.no && h.no[sel]) || (room().noUse && room().noUse(sel, h.id)) || nope(nm(sel)); sfx('no'); }
    sel = null; renderInv();
  } else {
    t = h.act ? h.act() : ''; sfx('click');
    const z = pick(h.zoom); if (z && sceneOf(z)) { if (t) say(t); zoomIn(z, h.r); return; }
  }
  if (t) say(t); render();
});
invEl.addEventListener('click', e => {
  const b = e.target.closest('.slot[data-i]'); if (!b) return; const i = b.dataset.i;
  if (!sel) { sel = i; renderInv(); say(tf('<b>{0}</b> ausgewählt. Tippe auf etwas im Raum oder auf einen anderen Gegenstand. Nochmal tippen zum Ansehen.', nm(i))); sfx('click'); return; }
  if (sel === i) { sel = null; renderInv(); if (book.items[i].paper) openPaper(i); else closeUp(i); return; }
  const c = room().combos.find(c => (c.a === sel && c.b === i) || (c.b === sel && c.a === i));
  if (c) { sel = null; const t = c.t(); renderInv(); say(t); sfx('unlock'); render(); }
  else {
    const k = [sel, i].sort().join('+'), r = room();
    say(pick(r.comboNo && r.comboNo[k]) || tf('<b>{0}</b> und <b>{1}</b> lassen sich nicht kombinieren.', nm(sel), nm(i)));
    sfx('no'); sel = null; renderInv();
  }
});


/* ---------- Spezialbücher: Blickrichtungen, Hineinzoomen, Filme ---------- */
// Blickrichtungen: room.views=[{id,img,hot,ov,cuts,fx}], room.view = Start, room.viewAxis 'x' (Standard) oder 'y', room.viewLoop
let busy = false;
const nIdx = d => { const v = views(), k = viewIdx() + d; if (!v) return -1; if (room().viewLoop) return (k + v.length) % v.length; return k >= 0 && k < v.length ? k : -1; };
function viewHasNew(k) {
  const v = views() && views()[k]; if (!v) return false;
  return hotOf(v).some(h => (!h.vis || h.vis()) && !S.seen.includes(h.id));
}
function renderNav() {
  const v = views(), zoomed = S.zoom.length > 0, y = room().viewAxis === 'y';
  stage.classList.toggle('hasViews', !!v && !zoomed); stage.classList.toggle('axisY', y);
  document.querySelectorAll('.vNav').forEach(b => {
    const k = v && !zoomed ? nIdx(+b.dataset.d) : -1; b.hidden = k < 0; b.dataset.to = k;
    if (k >= 0) b.setAttribute('aria-label', tr(v[k].label || (y ? (+b.dataset.d < 0 ? 'Nach oben schauen' : 'Nach unten schauen') : (+b.dataset.d < 0 ? 'Nach links drehen' : 'Nach rechts drehen'))));
  });
  $('vDots').innerHTML = v && !zoomed ? v.map((x, k) => `<i class="${k === viewIdx() ? 'on' : ''}"></i>`).join('') : '';
  $('bZoomOut').hidden = !zoomed;
}
function showViewName() {
  const v = views(), el = $('vName'); if (!v || !v[viewIdx()].name) return;
  el.textContent = tr(v[viewIdx()].name); el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
}
function snapshot() {
  const c = sceneEl.cloneNode(true); c.removeAttribute('id'); c.classList.add('snap'); c.querySelector('#hs')?.remove();
  c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
  const f = c.querySelector('canvas'); if (f) { const g = f.getContext('2d'); f.width = fxCv.width; f.height = fxCv.height; try { g.drawImage(fxCv, 0, 0); } catch (e) {} }
  c.style.left = sceneEl.offsetLeft + 'px'; c.style.top = sceneEl.offsetTop + 'px'; c.style.width = sceneEl.offsetWidth + 'px'; c.style.height = sceneEl.offsetHeight + 'px';
  stage.appendChild(c); return c;
}
// Nachbarwand als Vorschau-Ebene (Bild + Overlays), liegt nahtlos neben der aktuellen Ansicht
function peek(k) {
  const v = views()[k], el = document.createElement('div'); el.className = 'peek';
  const [o1, o2] = ovOf(v), vb = `viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"`;
  el.innerHTML = `<img class="room" src="${imgOf(v)}" alt=""><svg class="ov" ${vb}>${o1}</svg><svg class="ov" ${vb}>${o2}</svg>`;
  Object.assign(el.style, { left: sceneEl.offsetLeft + 'px', top: sceneEl.offsetTop + 'px', width: sceneEl.offsetWidth + 'px', height: sceneEl.offsetHeight + 'px' });
  stage.appendChild(el); return el;
}
const axY = () => room().viewAxis === 'y';
const span = () => axY() ? sceneEl.offsetHeight : sceneEl.offsetWidth;
const tr8 = px => axY() ? `translateY(${px}px)` : `translateX(${px}px)`;
// Ansicht wechseln: dir +1 = die nächste Wand kommt von rechts (unten) herein. from = bereits gezogene Strecke (Wischen)
function goView(to, dir, from = 0, pk = null) {
  const v = views(); if (!v || busy) return;
  const k = typeof to === 'string' ? v.findIndex(x => x.id === to) : to; if (k < 0 || k === viewIdx()) return;
  dir = dir || (k > viewIdx() ? 1 : -1);
  const w = span(), old = snapshot(); old.style.transform = tr8(from);
  if (pk) pk.remove();
  S.view = v[k].id; loadRoom(); render(); sfx('swish');
  if (v[k].enter) { const t = v[k].enter(); if (t) say(t); }
  showViewName();
  busy = true; stage.classList.add('panning');
  const rest = Math.abs(dir * w + from) / w, o = { duration: Math.max(180, 480 * rest), easing: from ? 'cubic-bezier(.2,.7,.3,1)' : 'cubic-bezier(.45,.05,.25,1)', fill: 'forwards' };
  old.animate([{ transform: tr8(from) }, { transform: tr8(-dir * w) }], o);
  const a = sceneEl.animate([{ transform: tr8(from + dir * w) }, { transform: 'none' }], o);
  a.finished.then(() => { old.remove(); a.cancel(); busy = false; stage.classList.remove('panning'); });
}
document.querySelectorAll('.vNav').forEach(b => b.onclick = e => { e.stopPropagation(); const k = +b.dataset.to; if (k >= 0) goView(k, +b.dataset.d); });
// Wischen: die Wände folgen dem Finger; loslassen nach gut einem Fünftel (oder schnellem Wisch) dreht weiter
let sw = null, swiped = 0;
stage.addEventListener('pointerdown', e => { sw = views() && !S.zoom.length && !busy ? { x: e.clientX, y: e.clientY, t: Date.now(), drag: false, id: e.pointerId } : null; });
stage.addEventListener('pointermove', e => {
  if (!sw || sw.id !== e.pointerId) return;
  const y = axY(), a = y ? e.clientY - sw.y : e.clientX - sw.x, b = y ? e.clientX - sw.x : e.clientY - sw.y;
  if (!sw.drag) {
    if (Math.abs(a) < 10 || Math.abs(a) < Math.abs(b) * 1.2) return;
    sw.drag = true; try { stage.setPointerCapture(e.pointerId); } catch (x) {}
    stage.classList.add('dragging'); sw.w = span();
    sw.kn = nIdx(1); sw.kp = nIdx(-1);
    sw.pn = sw.kn >= 0 ? peek(sw.kn) : null; sw.pp = sw.kp >= 0 ? peek(sw.kp) : null;
  }
  let d = a; if ((d < 0 && !sw.pn) || (d > 0 && !sw.pp)) d *= .25;      // am Ende: nur leicht nachgeben
  sw.d = d; sw.lt = Date.now(); sw.v = (d - (sw.ld || 0)) / Math.max(1, sw.lt - (sw.lt0 || sw.t)); sw.ld = d; sw.lt0 = sw.lt;
  sceneEl.style.transform = tr8(d);
  if (sw.pn) sw.pn.style.transform = tr8(d + sw.w);
  if (sw.pp) sw.pp.style.transform = tr8(d - sw.w);
});
function endDrag(e, cancel) {
  if (!sw) return; const s = sw; sw = null;
  if (!s.drag) {     // kurzer Wisch ohne Ziehen (z. B. Maus): wie bisher
    if (cancel) return; const y = axY(), a = y ? e.clientY - s.y : e.clientX - s.x, b = y ? e.clientX - s.x : e.clientY - s.y;
    if (Math.abs(a) > 45 && Math.abs(a) > Math.abs(b) * 1.4) { swiped = Date.now(); const d = a < 0 ? 1 : -1, k = nIdx(d); if (k >= 0) goView(k, d); }
    return;
  }
  swiped = Date.now(); stage.classList.remove('dragging');
  const d = s.d || 0, dir = d < 0 ? 1 : -1, k = dir > 0 ? s.kn : s.kp, pk = dir > 0 ? s.pn : s.pp, other = dir > 0 ? s.pp : s.pn;
  if (other) other.remove();
  sceneEl.style.transform = '';
  if (!cancel && k >= 0 && (Math.abs(d) > s.w * .22 || (Math.abs(s.v || 0) > .45 && Math.sign(s.v) === Math.sign(d)))) return goView(k, dir, d, pk);
  // zurückschnappen
  busy = true;
  const o = { duration: 220, easing: 'ease-out' };
  if (pk) pk.animate([{ transform: tr8(d + dir * s.w) }, { transform: tr8(dir * s.w) }], o).finished.then(() => pk.remove());
  sceneEl.animate([{ transform: tr8(d) }, { transform: 'none' }], o).finished.then(() => { busy = false; });
}
stage.addEventListener('pointerup', e => endDrag(e, false));
stage.addEventListener('pointercancel', e => endDrag(e, true));
stage.addEventListener('click', e => { if (Date.now() - swiped < 400) { e.stopPropagation(); e.preventDefault(); } }, true);

// Hineinzoomen: Klickfläche {zoom:'name'} → room.scenes[name] = {img, from:[x,y,w,h], hot, ov, cuts, fx}
function zoomXf(r) {
  const [x, y, w, h] = r, s = Math.min(W / w, H / h);
  return `translate(${(W / 2 - (x + w / 2) * s) / W * 100}%,${(H / 2 - (y + h / 2) * s) / H * 100}%) scale(${s})`;
}
function cover(src) {
  const i = document.createElement('img'); i.className = 'zoomCover'; i.src = src;
  Object.assign(i.style, { left: sceneEl.offsetLeft + 'px', top: sceneEl.offsetTop + 'px', width: sceneEl.offsetWidth + 'px', height: sceneEl.offsetHeight + 'px' });
  stage.appendChild(i); return i;
}
// Weicher Übergang: Die Kamera fährt in den Ausschnitt (das alte Bild wird dabei leicht unscharf), die Nahansicht
// blendet schon während der Fahrt ein und fährt selbst noch ein Stück nach vorn. Start erst, wenn das Bild bereit ist.
const ready = (img, ms = 500) => Promise.race([img.decode ? img.decode().catch(() => {}) : Promise.resolve(), new Promise(r => setTimeout(r, ms))]);
const ZD = 720;
function zoomIn(name, rect) {
  const sc = sceneOf(name); if (!sc || busy) return; busy = true; stage.classList.add('panning');
  const from = sc.from || rect || [0, 0, W, H], xf = zoomXf(from);
  const c = cover(imgOf(sc)); c.style.opacity = 0;
  ready(c).then(() => {
    sfx('zoom'); sceneEl.style.transformOrigin = '0 0';
    const a = sceneEl.animate([{ transform: 'none', filter: 'none' }, { transform: xf, filter: 'blur(2px) brightness(.85)' }], { duration: ZD, easing: 'cubic-bezier(.55,0,.35,1)', fill: 'forwards' });
    c.animate([{ opacity: 0, transform: 'scale(1.16)' }, { opacity: 0, transform: 'scale(1.16)', offset: .28 }, { opacity: 1, transform: 'scale(1)' }], { duration: ZD + 120, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'forwards' });
    setTimeout(() => {
      S.zoom.push(name); loadRoom(); render(); a.cancel(); sceneEl.style.transformOrigin = '';
      if (sc.enter) { const t = sc.enter(); if (t) say(t); }
      ready($('roomImg'), 300).then(() => requestAnimationFrame(() => { c.remove(); busy = false; stage.classList.remove('panning'); }));
    }, ZD + 140);
  });
}
function zoomOut() {
  if (!S.zoom.length || busy) return false; busy = true; stage.classList.add('panning');
  const name = S.zoom[S.zoom.length - 1], sc = sceneOf(name), c = cover(imgOf(sc));
  S.zoom.pop(); loadRoom(); render();
  const from = sc.from || [0, 0, W, H], xf = zoomXf(from);
  sceneEl.style.transformOrigin = '0 0'; const hold = sceneEl.animate([{ transform: xf }, { transform: xf }], { duration: 1, fill: 'forwards' });
  ready($('roomImg'), 300).then(() => {
    sfx('zoom'); hold.cancel();
    sceneEl.animate([{ transform: xf, filter: 'blur(2px) brightness(.85)' }, { transform: 'none', filter: 'none' }], { duration: ZD - 80, easing: 'cubic-bezier(.3,0,.25,1)' })
      .finished.then(() => { sceneEl.style.transformOrigin = ''; busy = false; stage.classList.remove('panning'); });
    c.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.16)' }], { duration: 420, easing: 'ease-in' }).finished.then(() => c.remove());
  });
  return true;
}
$('bZoomOut').onclick = e => { e.stopPropagation(); zoomOut(); };
// Android-Zurück: erst Film, dann Nahszene schließen
export function zoomBack() { if (filmOn) { endFilm(); return true; } return $('sGame').classList.contains('on') && zoomOut(); }

// Filme: {src:'….mp4', subs:[[von,bis,'Text']], fit:'cover'} oder Kamerafahrt {pan:{layers:[{src,depth}], from:[x%,y%,zoom], to:[…], dur}, subs}
let filmOn = null;
const filmKey = f => f.src || (f.pan && f.pan.layers[0].src);
const seenFilms = () => { try { return JSON.parse(localStorage.getItem('eb:films:' + book.id) || '[]'); } catch (e) { return []; } };
function playFilm(f, done) {
  const box = $('film'), v = $('filmV'), pan = $('filmPan'), sub = $('filmSub');
  closeFilm(); filmOn = { done, raf: 0 };
  box.classList.add('on'); box.classList.toggle('cover', f.fit === 'cover'); sub.textContent = ''; sub.hidden = true;
  const subs = (f.subs || []).map(([a, b, t]) => [a, b, tr(t)]);
  const showSub = t => { const s = subs.find(([a, b]) => t >= a && t < b); sub.hidden = !s; if (s && sub.textContent !== s[2]) sub.textContent = s[2]; };
  try { const l = seenFilms(); const k = filmKey(f); if (!l.includes(k)) { l.push(k); localStorage.setItem('eb:films:' + book.id, JSON.stringify(l)); } } catch (e) {}
  if (f.src) {
    pan.hidden = true; v.hidden = false; v.src = f.src; if (f.poster) v.poster = f.poster;
    v.onended = endFilm; v.onerror = endFilm; v.ontimeupdate = () => showSub(v.currentTime);
    const p = v.play(); if (p && p.catch) p.catch(() => { v.muted = true; v.play().catch(endFilm); });
  } else {
    v.hidden = true; pan.hidden = false; const P = f.pan, dur = (P.dur || 8) * 1000;
    pan.innerHTML = P.layers.map(l => `<img src="${l.src}" alt="">`).join('');
    const xf = (p, d) => `scale(${1 + (p[2] - 1) * d}) translate(${(50 - p[0]) * d}%,${(50 - p[1]) * d}%)`;
    [...pan.children].forEach((im, k) => { const d = P.layers[k].depth ?? 1; im.animate([{ transform: xf(P.from, d) }, { transform: xf(P.to, d) }], { duration: dur, easing: 'ease-in-out', fill: 'forwards' }); });
    const t0 = performance.now(); const tick = () => { const t = (performance.now() - t0) / 1000; showSub(t); if (t * 1000 >= dur + 600) return endFilm(); filmOn.raf = requestAnimationFrame(tick); };
    filmOn.raf = requestAnimationFrame(tick);
  }
}
function closeFilm() {
  const v = $('filmV'); if (filmOn) cancelAnimationFrame(filmOn.raf);
  v.onended = v.onerror = v.ontimeupdate = null; v.pause(); v.removeAttribute('src'); v.load();
  $('filmPan').innerHTML = ''; $('film').classList.remove('on'); const f = filmOn; filmOn = null; return f;
}
function endFilm() { const f = closeFilm(); if (f && f.done) f.done(); }
$('film').onclick = endFilm;
// Kapitelmenü: bereits gesehene Filme eines Kapitels erneut abspielen
export function chapterFilms(k) { const r = book.rooms[k], l = seenFilms(); return [r.introVideo, ...(r.films || []), r.endVideo].filter(f => f && l.includes(filmKey(f))); }
export function replayFilms(k, done) { const l = chapterFilms(k); const next = i => i < l.length ? playFilm(l[i], () => next(i + 1)) : done && done(); next(0); }

/* ---------- Dialoge ---------- */
export function closeModals() { let any = false; document.querySelectorAll('.modal.on').forEach(m => { m.classList.remove('on'); any = true; }); return any; }
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('.modal').classList.remove('on'));
function openPaperHTML(t, h) { $('pTitle').textContent = tr(t); $('pText').innerHTML = tr(h); $('mPaper').classList.add('on'); sfx('slide'); }
function openPaper(i) { openPaperHTML(book.items[i].paper[0], book.items[i].paper[1]); }
function closeUp(i) {
  const it = book.items[i], big = book.asset('big/' + it.i.replace(/\.\w+$/, '.webp'));
  dialog(nm(i), `<div class="closeUp"><span class="iWrap"><img src="${big}" alt="" onerror="this.onerror=null;this.src='${book.asset(it.i)}'">${lbl(i)}</span></div><p>${desc(i)}</p>`);
  sfx('slide');
}
function dialog(title, html, closeLabel = 'Schließen') { $('dTitle').textContent = tr(title); $('dBody').innerHTML = tr(html); $('dClose').textContent = tr(closeLabel); $('mDlg').classList.add('on'); return $('dBody'); }
function closeDialog() { $('mDlg').classList.remove('on'); }

// Zahlen-Tastenfeld (Tresor): nutzt room().code und room().onCode()
let code = '';
$('pad').innerHTML = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', 'OK'].map(k => `<button data-k="${k}">${k}</button>`).join('');
const drawCode = () => [...$('code').children].forEach((s, k) => s.textContent = code[k] || '');
function openSafe() { code = ''; drawCode(); $('mSafe').classList.add('on'); }
$('pad').addEventListener('click', e => {
  const k = e.target.dataset.k; if (!k) return;
  if (k === '⌫') code = code.slice(0, -1);
  else if (k === 'OK') {
    if (code === room().code) { $('mSafe').classList.remove('on'); const t = room().onCode(); sfx('unlock'); say(t); render(); return; }
    sfx('no'); const c = $('safeCard'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); code = '';
  } else if (code.length < 4) { code += k; sfx('click'); }
  drawCode();
});

// Drehring-Schloss: openLock({title, vals, show, code, start, ok})
let ring = [], LK = null;
const drawRings = () => {
  // Mit skin: gemaltes Schloss, Symbole in den Fenstern, Pfeile darüber/darunter
  if (LK.skin) {
    $('rings').innerHTML = `<div class="lockSkin"><img src="${LK.skin.img}" alt="" style="transform:${LK.skin.zoom || 'none'}">${ring.map((v, k) => { const [x, y, w, h] = LK.skin.slots[k];
      return `<div class="lsSym" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">${LK.show(LK.vals[v])}</div><button class="lsBtn" data-r="${k}" data-d="-1" aria-label="hoch" style="left:${x + w / 2}%;top:${y - 9}%">▲</button><button class="lsBtn" data-r="${k}" data-d="1" aria-label="runter" style="left:${x + w / 2}%;top:${y + h + 9}%">▼</button>`; }).join('')}</div>`;
    return;
  }
  $('rings').innerHTML = ring.map((v, k) => `<div class="ring"><button data-r="${k}" data-d="-1" aria-label="hoch">▲</button><div class="sy">${LK.show(LK.vals[v])}</div><button data-r="${k}" data-d="1" aria-label="runter">▼</button></div>`).join('');
};
function openLock(cfg) { LK = cfg; ring = cfg.start.slice(); $('lockTitle').textContent = tr(cfg.title); drawRings(); $('mLock').classList.add('on'); }
$('rings').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = +b.dataset.r, n = LK.vals.length; ring[k] = (ring[k] + (+b.dataset.d) + n) % n; sfx('click'); drawRings(); });
$('bLockOpen').onclick = () => {
  if (ring.map(v => LK.vals[v]).join() === LK.code.join()) { $('mLock').classList.remove('on'); sfx('unlock'); LK.ok(); }
  else { sfx('no'); const c = $('lockCard'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); say(tr('Du ruckelst am Schloss. Es bleibt zu.')); }
};

// Hinweise: room().hint() liefert einen Text ODER eine Liste [Schubs, Tipp, Lösung].
// Bereits gelesene Stufen bleiben gratis sichtbar. Pro Kapitel ist ein Hinweis gratis.
function hintSteps() { const h = room().hint(); return Array.isArray(h) ? h : [h]; }
function showHints() {
  const steps = hintSteps(), id = steps[0], lv = S.hintLv[id] || 0, more = lv < steps.length;
  const read = steps.slice(0, lv).map((t, k) => `<p class="paper" style="margin:0 0 8px"><small style="display:block;font-style:normal;opacity:.7">${tf('Hinweis {0} von {1}', k + 1, steps.length)}</small>${tr(t)}</p>`).join('');
  const btn = !more ? '' : S.freeHint
    ? `<button class="btn pri" id="bHintGo">${tf('{0} (gratis)', tr(lv ? 'Nächster Hinweis' : 'Hinweis ansehen'))}</button><p class="small">${tr('Ein Hinweis pro Kapitel ist kostenlos.')}</p>`
    : `<button class="btn pri" id="bHintGo">${tf('{0}: kurze Werbung ansehen', tr(lv ? 'Nächster Hinweis' : 'Hinweis'))}</button>`;
  $('hintBody').innerHTML = (read || '<p>' + tr('Steckst du fest? Hinweise kommen in Stufen: erst ein kleiner Schubs, am Ende die Lösung.') + '</p>') + btn + '<br><button class="btn" id="bNo">' + tr(read ? 'Schließen' : 'Nein danke') + '</button>';
  $('bNo').onclick = () => $('mHint').classList.remove('on');
  const go = $('bHintGo'); if (!go) return;
  go.onclick = async () => {
    if (S.freeHint) S.freeHint = false;
    else if (!(await rewardedAd($('hintBody')))) { $('mHint').classList.remove('on'); return; }
    S.hintLv[id] = lv + 1; S.hints++; save(); showHints();
  };
}
$('bHint').onclick = () => { showHints(); $('mHint').classList.add('on'); };
// Lupe: zeigt nur Stellen, die noch nicht untersucht wurden
$('bLook').onclick = () => {
  const fresh = [...hs.querySelectorAll('.h')].filter(h => !S.seen.includes(h.dataset.id));
  // Spezialbücher: auch Blickrichtungen mit Unentdecktem anzeigen
  const navs = S.zoom.length ? [] : [...document.querySelectorAll('.vNav:not([hidden])')].filter(b => viewHasNew(+b.dataset.to));
  navs.forEach(b => { b.classList.add('show'); setTimeout(() => b.classList.remove('show'), 1400); });
  if (!fresh.length && navs.length) { say(tr('Hier hast du alles untersucht – aber in einer anderen Richtung gibt es noch etwas.')); return; }
  if (!fresh.length) { say(tr('Du hast hier schon alles untersucht. Vielleicht hilft einer deiner Gegenstände weiter?')); return; }
  fresh.forEach(h => h.classList.add('show')); setTimeout(() => fresh.forEach(h => h.classList.remove('show')), 1400);
};
$('bSnd').onclick = () => { sound.on = !sound.on; $('sndW').style.display = sound.on ? '' : 'none'; };

/* ---------- Einführung (einmalig) ---------- */
const TUT = [
  ['#scene', 'Tippe auf Dinge im Raum, um sie zu untersuchen. Manches kannst du mitnehmen.'],
  ['#inv', 'Gefundenes landet hier. Tippe einen Gegenstand an und danach auf eine Stelle im Raum, um ihn dort zu benutzen.'],
  ['#inv', 'Zwei Gegenstände kombinieren: ersten antippen, dann den zweiten. Denselben zweimal antippen zeigt ihn dir aus der Nähe.'],
  ['#bLook', 'Die Lupe zeigt dir Stellen, die du noch nicht untersucht hast.'],
  ['#bHint', 'Kommst du nicht weiter? Hier gibt es Hinweise – erst einen kleinen Schubs, ganz am Ende die Lösung.']
];
function tutorial(force) {
  let done = false; try { done = localStorage.getItem('eb:tutorial') === '1'; } catch (e) {}
  if (done && !force) return;
  let k = 0; const box = $('tut'), hole = $('tutHole'), txt = $('tutText');
  const step = () => {
    if (k >= TUT.length) { box.classList.remove('on'); try { localStorage.setItem('eb:tutorial', '1'); } catch (e) {} return; }
    const [sel, t] = TUT[k], r = document.querySelector(sel).getBoundingClientRect(), pad = 6;
    Object.assign(hole.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
    $('tutMsg').innerHTML = `<b>${k + 1} / ${TUT.length}</b> ${tr(t)}`;
    const below = r.top + r.height / 2 < innerHeight / 2;
    txt.style.top = below ? Math.min(r.bottom + 18, innerHeight - 170) + 'px' : ''; txt.style.bottom = below ? '' : Math.max(innerHeight - r.top + 18, 16) + 'px';
    $('tutNext').textContent = tr(k === TUT.length - 1 ? 'Los geht’s' : 'Weiter');
  };
  $('tutNext').onclick = () => { k++; step(); };
  box.classList.add('on'); requestAnimationFrame(step);
}
export const showTutorial = () => tutorial(true);

/* ---------- Ablauf ---------- */
let ty = null, introFilmDone = false;
function intro() {
  const r = room();
  if (r.introVideo && !introFilmDone) { introFilmDone = true; return playFilm(r.introVideo, intro); }
  introFilmDone = false;
  const el = $('introText'); $('introTitle').textContent = `${tr(r.chapter)}: ${tr(r.title)}`;
  const lines = r.intro.map(tr);
  const ii = $('introImg'); ii.hidden = !r.introImg; if (r.introImg) ii.src = r.introImg; el.innerHTML = ''; let p = 0, c = 0; clearInterval(ty);
  ui.screen('sIntro');
  ty = setInterval(() => { if (p >= lines.length) { clearInterval(ty); return; } if (c === 0) el.insertAdjacentHTML('beforeend', '<p></p>'); el.lastElementChild.textContent = lines[p].slice(0, ++c); $('sIntro').scrollTop = 1e6; if (c >= lines[p].length) { p++; c = 0; } }, 26);
}
$('bIntro').onclick = () => { clearInterval(ty); enterRoom(room().firstMsg || book.firstMsg); };
function enterRoom(m) { sel = null; S.playing = true; if (!S.zoom) S.zoom = []; loadRoom(); render(); renderInv(); ui.screen('sGame'); say(m); if (book.onEnter) book.onEnter(); tutorial(); if (!S.zoom.length) showViewName(); }

// Kapitel gelöst: Fortschritt sofort speichern, aber im Raum bleiben, bis die letzte Meldung gelesen
// und „Weiter“ angetippt wurde. Erst dann kommt der Kapitelabschluss.
let winWait = null;
function win() {
  if (winWait) return;
  S.maxDone = Math.max(S.maxDone || 0, S.room + 1); save();
  const scr = $('sGame');
  if (!scr.classList.contains('on')) return showEnd();
  scr.classList.add('winWait');
  winWait = setTimeout(() => {
    const b = document.createElement('button');
    b.className = 'btn pri msgNext'; b.textContent = tr('Weiter');
    b.onclick = e => { e.stopPropagation(); showEnd(); };
    invEl.after(b); msgEl.scrollTop = 0;
  }, 900);
}
function showEnd(filmDone) {
  clearTimeout(winWait); winWait = null; $('sGame').classList.remove('winWait');
  document.querySelectorAll('.msgNext').forEach(b => b.remove());
  if (!filmDone && room().endVideo) { stopFx(); return playFilm(room().endVideo, () => showEnd(true)); }
  stopFx();
  const r = room(), s = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
  $('endTitle').textContent = tr(r.end[0]);
  const ei = $('endImg'); ei.hidden = !r.endImg; if (r.endImg) ei.src = r.endImg;
  $('endText').innerHTML = tr(r.end[1]);
  $('endStats').textContent = tf('Zeit: ca. {0} Min · Hinweise: {1}', s, S.hints);
  const next = book.rooms[S.room + 1];
  $('bNext').hidden = !next; $('bNext').textContent = next ? tf('Weiter zu {0}', tr(next.chapter)) : '';
  $('endSoon').textContent = next ? '' : tr(r.soon || '');
  S.maxDone = Math.max(S.maxDone || 0, S.room + 1); S.playing = false; S.f.done = 1; save();
  ui.screen('sEnd'); ui.onWin();
}
$('bNext').onclick = () => startChapter(S.room + 1);

// Kapitel n frisch starten. Gegenstände aus "keep" werden mitgenommen bzw. ergänzt.
export function startChapter(n) {
  const r = book.rooms[n]; S.room = n; S.f = {}; S.zoom = []; S.view = r.view || (r.views ? r.views[0].id : '');
  if (r.keep) { S.inv = S.inv.filter(i => r.keep.includes(i)); r.keep.forEach(i => { if (!has(i)) S.inv.push(i); }); } else S.inv = [];
  if (r.onStart) r.onStart();
  S.t0 = Date.now(); S.hints = 0; S.seen = []; S.hintLv = {}; S.freeHint = true; S.playing = false; save(); intro();
}
export function resume() { if (S.playing) enterRoom('Willkommen zurück.'); else startChapter(Math.min(S.maxDone || 0, book.rooms.length - 1)); }
export function restartBook() { resetState({}); save(); startChapter(0); }
export function leaveToBook() { clearInterval(ty); stopFx(); closeFilm(); if (winWait) { clearTimeout(winWait); winWait = null; $('sGame').classList.remove('winWait'); document.querySelectorAll('.msgNext').forEach(b => b.remove()); S.playing = false; S.f.done = 1; } save(); }

// Buch laden: die Buch-Funktion bekommt die Engine-Schnittstelle
const api = { tr, tf, lang: getLang, S, give, take, has, say, sfx, tone, render, win, openLock, openSafe, openPaper, openPaperHTML, flash, cutStyle, room, dialog, closeDialog,
  // Spezialbücher
  surf, goView, zoomIn: n => zoomIn(n), zoomOut, playFilm, fxNow };
const cache = new Map();
export function useBook(factory, hooks) {
  if (!cache.has(factory)) cache.set(factory, factory(api));
  ui = hooks; book = cache.get(factory); [W, H] = book.size;
  resetState(loadState(book.id)); return book;
}
export const state = S;
