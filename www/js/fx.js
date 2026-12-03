// Questory – lebendige Bilder (nur für Spezialbücher genutzt, buchneutral).
// Eine Ansicht/Nahszene kann fx:[…] (oder fx(f) => […]) angeben. Koordinaten = Bildpixel.
// Typen: lamp, glint, lightning, rain, drops, dust, clouds, gust, steam.
// Spart Strom: max. 30 Bilder/s (bei „weniger Bewegung“ 12), pausiert, wenn unsichtbar.
import { sfx } from './audio.js';

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let cv = null, ctx = null, list = [], raf = 0, last = 0, W = 1086, H = 1448, sceneEl = null, T0 = 0;
const fxState = { flash: 0, flashAt: -1e9 };            // aktueller Blitz (0…1) – für synchronisierte Effekte
export const fxNow = () => fxState;

const rnd = (a, b) => a + Math.random() * (b - a);
const val = v => typeof v === 'function' ? v() : v;

// Ausschnitt: clip:[x,y,w,h] | {c:[cx,cy,r]} | {poly:[x,y,x,y,…]}
function clip(c) {
  if (!c) return;
  ctx.beginPath();
  if (Array.isArray(c)) ctx.rect(...c);
  else if (c.c) ctx.arc(c.c[0], c.c[1], c.c[2], 0, Math.PI * 2);
  else if (c.poly) { ctx.moveTo(c.poly[0], c.poly[1]); for (let i = 2; i < c.poly.length; i += 2) ctx.lineTo(c.poly[i], c.poly[i + 1]); ctx.closePath(); }
  ctx.clip();
}
const box = c => !c ? [0, 0, W, H] : Array.isArray(c) ? c : c.c ? [c.c[0] - c.c[2], c.c[1] - c.c[2], c.c[2] * 2, c.c[2] * 2]
  : (() => { const xs = c.poly.filter((_, i) => !(i % 2)), ys = c.poly.filter((_, i) => i % 2); const x = Math.min(...xs), y = Math.min(...ys); return [x, y, Math.max(...xs) - x, Math.max(...ys) - y]; })();

const imgs = new Map();
function img(src) { if (!imgs.has(src)) { const i = new Image(); i.src = src; imgs.set(src, i); } const i = imgs.get(src); return i.complete && i.naturalWidth ? i : null; }

/* ---------- Effekte ---------- */
const MAKE = {
  // Schwingende Lampe: Lichtfleck pendelt, Rest des Bildes etwas dunkler. Optional Lampen-Grafik (sprite).
  // {x,y: Aufhängung, len, amp(Grad), period(s), r: Lichtradius, dark: 0…1, color, sprite, sw, sh}
  lamp(o) {
    const per = o.period || 4.2, amp = (o.amp || 9) * Math.PI / 180, len = o.len || 300;
    return t => {
      const a = Math.sin(t / per * Math.PI * 2) * amp, lx = o.x + Math.sin(a) * len, ly = o.y + Math.cos(a) * len;
      const tx = lx + Math.sin(a) * (o.throw || 600), ty = ly + (o.drop || 500);          // wohin das Licht fällt
      const r = o.r || 700, g = ctx.createRadialGradient(tx, ty, r * .08, tx, ty, r);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.55, `rgba(0,0,0,${(o.dark ?? .35) * .35})`); g.addColorStop(1, `rgba(8,6,12,${o.dark ?? .35})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      const w = ctx.createRadialGradient(lx, ly, 4, lx, ly, (o.r || 700) * .45);
      w.addColorStop(0, o.color || 'rgba(255,200,120,.32)'); w.addColorStop(1, 'rgba(255,200,120,0)');
      ctx.fillStyle = w; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
      const sp = o.sprite && img(o.sprite);
      if (sp) { ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(-a); ctx.drawImage(sp, -(o.sw || 120) / 2, o.spriteY ?? len - (o.sh || 160) * .8, o.sw || 120, o.sh || 160); ctx.restore(); }
      else if (o.cord !== false && o.sprite !== undefined) { ctx.strokeStyle = '#1a1512'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(lx, ly); ctx.stroke(); }
      fxState.lampPhase = Math.sin(t / per * Math.PI * 2);          // −1 … 1
    };
  },
  // Funkeln an einer Stelle. sync:'lamp' (nur am äußersten Ausschlag, side:±1) | 'lightning' (nur im Blitz) | sonst pulsierend.
  glint(o) {
    return t => {
      if (o.vis && !o.vis()) return;
      let a = o.sync === 'lamp' ? Math.max(0, ((fxState.lampPhase || 0) * (o.side || 1) - .82) / .18)
        : o.sync === 'lightning' ? fxState.flash : .35 + .65 * Math.max(0, Math.sin(t * 2.2 + (o.phase || 0)));
      if (a <= .01) return;
      const r = o.r || 14; ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, r * 3); g.addColorStop(0, `rgba(255,246,210,${a})`); g.addColorStop(.25, `rgba(255,230,170,${a * .5})`); g.addColorStop(1, 'rgba(255,230,170,0)');
      ctx.fillStyle = g; ctx.fillRect(o.x - r * 3, o.y - r * 3, r * 6, r * 6);
      ctx.strokeStyle = `rgba(255,250,230,${a})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(o.x - r * 1.6, o.y); ctx.lineTo(o.x + r * 1.6, o.y); ctx.moveTo(o.x, o.y - r * 1.6); ctx.lineTo(o.x, o.y + r * 1.6); ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    };
  },
  // Blitz: Himmel im Ausschnitt (clip) grell, ganzer Raum hellt kurz auf, Donner. every:[min,max] Sekunden.
  lightning(o) {
    let next = null, bolt = null, until = 0;
    const [ev0, ev1] = o.every || [6, 12];
    const mkBolt = () => { const [bx, by, bw, bh] = box(o.clip); let x = bx + rnd(.2, .8) * bw, y = by; const p = [[x, y]];
      while (y < by + bh) { x += rnd(-.08, .08) * bw; y += rnd(.06, .14) * bh; p.push([x, y]); } return p; };
    return t => {
      if (next === null) next = t + rnd(1.5, 4);
      if (t > next) { next = t + rnd(ev0, ev1); until = t + .55; bolt = mkBolt(); fxState.flashAt = t; if (o.sound !== false) setTimeout(() => sfx('thunder'), rnd(300, 1400)); }
      const k = t < until ? (t - fxState.flashAt < .08 ? 1 : t - fxState.flashAt < .16 ? .3 : t - fxState.flashAt < .24 ? .9 : Math.max(0, (until - t) / .3)) : 0;
      fxState.flash = RM ? k * .5 : k;
      if (k <= 0) return;
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = `rgba(150,170,220,${k * (o.room ?? .18) * (RM ? .5 : 1)})`; ctx.fillRect(0, 0, W, H);
      ctx.save(); clip(o.clip); ctx.fillStyle = `rgba(200,215,255,${k * (o.sky ?? .75)})`; ctx.fillRect(0, 0, W, H);
      if (bolt && o.bolt !== false) { ctx.strokeStyle = `rgba(255,255,255,${k})`; ctx.lineWidth = o.width || 5; ctx.shadowColor = '#b8c8ff'; ctx.shadowBlur = 18;
        ctx.beginPath(); bolt.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
      ctx.restore(); ctx.globalCompositeOperation = 'source-over';
    };
  },
  // Regen: schräge Striche im Ausschnitt. {clip, n, angle, speed, color}
  rain(o) {
    const [bx, by, bw, bh] = box(o.clip), n = RM ? 20 : o.n || 70, ang = (o.angle ?? 12) * Math.PI / 180, sp = o.speed || 1400;
    const d = [...Array(n)].map(() => [rnd(bx - bw * .3, bx + bw), rnd(by, by + bh), rnd(.6, 1)]);
    let lt = 0;
    return t => {
      const dt = Math.min(.1, t - lt); lt = t; ctx.save(); clip(o.clip); ctx.strokeStyle = o.color || 'rgba(200,215,235,.35)'; ctx.lineWidth = 1.6; ctx.beginPath();
      for (const p of d) { p[1] += sp * p[2] * dt; p[0] += sp * p[2] * dt * Math.tan(ang); if (p[1] > by + bh) { p[1] = by - 20; p[0] = rnd(bx - bw * .3, bx + bw); }
        ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] - 22 * p[2] * Math.tan(ang), p[1] - 22 * p[2]); }
      ctx.stroke(); ctx.restore();
    };
  },
  // Tropfen auf Glas: sitzen, wachsen, rinnen ab. {clip, n}
  drops(o) {
    const [bx, by, bw, bh] = box(o.clip), n = o.n || 26;
    const mk = () => ({ x: rnd(bx, bx + bw), y: rnd(by, by + bh), r: rnd(2, 6), v: 0 });
    const d = [...Array(n)].map(mk); let lt = 0;
    return t => {
      const dt = Math.min(.1, t - lt); lt = t; ctx.save(); clip(o.clip);
      for (const p of d) {
        if (!RM) { p.r += dt * .4; if (p.r > 6.5) p.v = Math.min(p.v + dt * 260, 220); p.y += p.v * dt; }
        if (p.y > by + bh + 10) Object.assign(p, mk(), { y: by + rnd(0, bh * .3) });
        ctx.fillStyle = 'rgba(20,30,45,.35)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(220,235,255,.45)'; ctx.beginPath(); ctx.arc(p.x - p.r * .3, p.y - p.r * .35, p.r * .35, 0, 7); ctx.fill();
        if (p.v > 0) { ctx.strokeStyle = 'rgba(200,220,240,.18)'; ctx.lineWidth = p.r * .8; ctx.beginPath(); ctx.moveTo(p.x, p.y - p.r); ctx.lineTo(p.x, p.y - p.r - p.v * .25); ctx.stroke(); }
      }
      ctx.restore();
    };
  },
  // Staub im Licht. {clip, n, color}
  dust(o) {
    const [bx, by, bw, bh] = box(o.clip), n = RM ? 12 : o.n || 40;
    const d = [...Array(n)].map(() => [rnd(bx, bx + bw), rnd(by, by + bh), rnd(1, 2.6), rnd(0, 6.3)]); let lt = 0;
    return t => {
      const dt = Math.min(.1, t - lt); lt = t; ctx.save(); clip(o.clip); ctx.fillStyle = o.color || 'rgba(255,230,180,.55)';
      for (const p of d) { p[0] += Math.sin(t * .3 + p[3]) * 8 * dt; p[1] += (Math.cos(t * .23 + p[3]) * 6 + 3) * dt; if (p[1] > by + bh) p[1] = by;
        ctx.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * .7 + p[3])); ctx.beginPath(); ctx.arc(p[0], p[1], p[2], 0, 7); ctx.fill(); }
      ctx.restore();
    };
  },
  // Ziehende Wolken (weiche Ballen in 2–3 Ebenen) im Ausschnitt. {clip, layers, speed, color, dir}
  clouds(o) {
    const [bx, by, bw, bh] = box(o.clip), L = o.layers || 3, dir = o.dir || -1;
    const c = [...Array(L * 5)].map((_, i) => ({ l: i % L, x: rnd(bx - bw * .3, bx + bw * 1.3), y: rnd(by, by + bh), r: rnd(.15, .35) * bw }));
    let lt = 0;
    return t => {
      const dt = Math.min(.1, t - lt); lt = t; ctx.save(); clip(o.clip);
      for (const p of c) { p.x += dir * (o.speed || 40) * (1 + p.l * .9) * dt * (RM ? .3 : 1);
        if (dir < 0 && p.x < bx - p.r * 2) p.x = bx + bw + p.r * 2; if (dir > 0 && p.x > bx + bw + p.r * 2) p.x = bx - p.r * 2;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); const a = (o.alpha || .22) * (1 - p.l * .2);
        const col = o.color || '190,200,220'; g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = g; ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
      ctx.restore();
    };
  },
  // Dampf/Ölnebel: aufsteigende, wachsende Schwaden ab Punkt. {x,y,spread,n,color}
  steam(o) {
    const n = RM ? 6 : o.n || 18, mk = t => ({ t0: t + rnd(0, 3), x: o.x + rnd(-1, 1) * (o.spread || 20) });
    let d = null;
    return t => {
      if (!d) d = [...Array(n)].map(() => mk(t));
      for (const p of d) { const a = t - p.t0; if (a < 0) continue; if (a > 3) { Object.assign(p, mk(t)); continue; }
        const r = 10 + a * 40, y = o.y - a * (o.rise || 70), x = p.x + Math.sin(a * 1.5 + p.x) * 14 + a * (o.drift || 15);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${o.color || '220,220,225'},${.28 * (1 - a / 3)})`); g.addColorStop(1, `rgba(${o.color || '220,220,225'},0)`);
        ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
    };
  },
  // Böe: Bild ruckt leicht, Gläser klirren. {every:[min,max], sound}
  gust(o) {
    let next = null; const [a, b] = o.every || [14, 24];
    return t => {
      if (next === null) next = t + rnd(4, 8);
      if (t < next) return; next = t + rnd(a, b);
      if (o.sound !== false) sfx(o.sound || 'gust');
      if (!RM && sceneEl) sceneEl.animate([{ transform: 'none' }, { transform: 'translate(-4px,2px) rotate(-.4deg)' }, { transform: 'translate(3px,-1px) rotate(.3deg)' }, { transform: 'none' }], { duration: 700, easing: 'ease-out' });
      if (o.on) o.on();
    };
  }
};

/* ---------- Ablauf ---------- */
function frame(now) {
  raf = requestAnimationFrame(frame);
  if (document.hidden || !cv.isConnected || !cv.offsetParent) return;
  if (now - last < (RM ? 1000 / 12 : 1000 / 30)) return;
  last = now;
  const t = (now - T0) / 1000, r = cv.getBoundingClientRect(), dpr = Math.min(1.5, devicePixelRatio || 1);
  const pw = Math.round(r.width * dpr), ph = Math.round(r.height * dpr);
  if (!pw || !ph) return;
  if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
  ctx.setTransform(pw / W, 0, 0, ph / H, 0, 0); ctx.clearRect(0, 0, W, H);
  fxState.flash = 0;
  for (const f of list) { ctx.save(); try { f(t); } catch (e) { } ctx.restore(); }
}

// list = [{type, …}] – neue Liste startet frisch, gleiche Liste (gleiches Objekt) läuft weiter.
// Gleiche Konfiguration (inhaltlich) läuft weiter; die Zeit läuft über Ansichtswechsel hinweg weiter,
// damit z. B. die Lampe nicht springt.
let cur = null;
export function setFx(canvas, scene, cfg, w, h) {
  cv = canvas; sceneEl = scene; W = w; H = h;
  const key = cfg && cfg.length ? JSON.stringify(cfg) : '';
  if (key === cur) return; cur = key;
  list = (cfg || []).map(o => MAKE[o.type] ? MAKE[o.type](o) : null).filter(Boolean);
  ctx = ctx || cv.getContext('2d');
  if (!list.length) { cancelAnimationFrame(raf); raf = 0; wipe(); return; }
  if (!T0) T0 = performance.now();
  if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
}
function wipe() { if (ctx && cv) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); } }
export function stopFx() { cur = null; list = []; cancelAnimationFrame(raf); raf = 0; wipe(); }
