import { CONFIG } from './config.js';

/* ---------- helpers & lifecycle ---------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const frameGain = (alpha, dt60) => 1 - Math.pow(1 - alpha, dt60);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;
const saveData = Boolean(navigator.connection && navigator.connection.saveData);
let _perfLite = saveData;
if (_perfLite) document.documentElement.classList.add('perf-lite');

let SCROLL_Y = 0;
let VW = innerWidth;
let VH = innerHeight;
const mouse = { x: VW / 2, y: VH / 2, nx: 0, ny: 0 };

const _timers = new Set();
const addTimer = (fn, ms) => {
  const id = setTimeout(() => { _timers.delete(id); fn(); }, ms);
  _timers.add(id);
  return id;
};
const _cleanups = [];
const onCleanup = fn => _cleanups.push(fn);

/* ---------- frame driver ----------
   Single rAF scheduling layout-dependent reads before style/attribute writes. */
const _reads = [];
const _tasks = [];
const addFrameRead = f => _reads.push(f);
const addFrameTask = f => _tasks.push(f);
let _mainRaf = 0;
let _mainRunning = false;
let _perfLast = 0;
let _perfSlow = 0;
let _dprTick = 0;
const _perfWarm = performance.now() + 2000;

function _frame(t) {
  const modalOpen = document.body.classList.contains('modal-open');
  if ((++_dprTick & 31) === 0 && typeof _ldpr === 'number' && Math.abs((window.devicePixelRatio || 1) - _ldpr) > 0.01) {
    watchDpr();
    handleViewportChange();
  }
  if (!_perfLite && t > _perfWarm && !document.hidden && !modalOpen) {
    if (_perfLast) {
      const fdt = t - _perfLast;
      if (fdt > 36 && fdt < 250) _perfSlow++;
      else if (fdt < 24 && _perfSlow > 0) _perfSlow = Math.max(0, _perfSlow - 0.5);
      if (_perfSlow >= 14) {
        _perfLite = true;
        document.documentElement.classList.add('perf-lite');
      }
    }
    _perfLast = t;
  } else {
    _perfLast = 0;
  }
  if (!modalOpen) {
    for (let i = 0; i < _reads.length; i++) _reads[i](t);
  }
  for (let i = 0; i < _tasks.length; i++) _tasks[i](t);
  if (_mainRunning) _mainRaf = requestAnimationFrame(_frame);
}

function startFrameDriver() {
  if (_mainRunning || document.hidden) return;
  _mainRunning = true;
  _mainRaf = requestAnimationFrame(_frame);
}

function stopFrameDriver() {
  _mainRunning = false;
  cancelAnimationFrame(_mainRaf);
  _mainRaf = 0;
}

/* Under reduced-motion, avoid burning a permanent 60 FPS loop at rest; flush on scroll/resize instead. */
let _reduceDirty = false;
function kickFrame() {
  if (!reduce) return;
  if (_reduceDirty) return;
  _reduceDirty = true;
  requestAnimationFrame(t => {
    _reduceDirty = false;
    SCROLL_Y = window.scrollY;
    for (let i = 0; i < _reads.length; i++) _reads[i](t);
    for (let i = 0; i < _tasks.length; i++) _tasks[i](t);
  });
}

if (!reduce) startFrameDriver();
document.addEventListener('visibilitychange', () => {
  if (reduce) return;
  if (document.hidden) stopFrameDriver();
  else startFrameDriver();
});
onCleanup(stopFrameDriver);

addEventListener('scroll', () => {
  SCROLL_Y = window.scrollY;
  kickFrame();
}, { passive: true });

/* write-once cache to prevent redundant DOM style/attribute churn */
function sStyle(el, prop, val) {
  const c = el.__sc || (el.__sc = {});
  if (c[prop] !== val) { c[prop] = val; el.style[prop] = val; }
}
function sAttr(el, name, val) {
  const c = el.__ac || (el.__ac = {});
  if (c[name] !== val) { c[name] = val; el.setAttribute(name, val); }
}

/* ---------- resize plumbing ---------- */
const _heavy = [];
const _measure = [];
const onRealResize = f => _heavy.push(f);
const onMeasure = f => _measure.push(f);
function runMeasure() { for (const f of _measure) f(); }

let _lw = innerWidth;
let _lh = innerHeight;
let _ldpr = window.devicePixelRatio || 1;
let _lvs = window.visualViewport ? window.visualViewport.scale : 1;
let _rzTimer = 0;
const handleViewportChange = () => {
  SCROLL_Y = window.scrollY;
  VW = innerWidth;
  VH = innerHeight;
  const dpr = window.devicePixelRatio || 1;
  const vs = window.visualViewport ? window.visualViewport.scale : 1;
  const heightChanged = finePointer ? VW !== _lw || VH !== _lh : VW !== _lw || Math.abs(VH - _lh) > 140;
  const real = heightChanged || Math.abs(dpr - _ldpr) > 0.01 || Math.abs(vs - _lvs) > 0.01;
  if (!real) { kickFrame(); return; }
  _lw = VW;
  _lh = VH;
  _ldpr = dpr;
  _lvs = vs;
  for (const f of _heavy) f();
  runMeasure();
  kickFrame();
  clearTimeout(_rzTimer);
  _rzTimer = addTimer(() => {
    SCROLL_Y = window.scrollY;
    VW = innerWidth;
    VH = innerHeight;
    for (const f of _heavy) f();
    runMeasure();
    kickFrame();
  }, 120);
};
addEventListener('resize', handleViewportChange, { passive: true });
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', handleViewportChange, { passive: true });
}
let _dprMql = null;
const _onDprChange = () => { watchDpr(); handleViewportChange(); };
function watchDpr() {
  if (_dprMql && _dprMql.removeEventListener) _dprMql.removeEventListener('change', _onDprChange);
  if (typeof matchMedia !== 'function') return;
  const dpr = window.devicePixelRatio || 1;
  _dprMql = matchMedia(`(min-resolution: ${Math.max(0.5, dpr - 0.02).toFixed(2)}dppx) and (max-resolution: ${(dpr + 0.02).toFixed(2)}dppx)`);
  if (_dprMql && _dprMql.addEventListener) _dprMql.addEventListener('change', _onDprChange);
}
watchDpr();
onCleanup(() => {
  if (_dprMql && _dprMql.removeEventListener) _dprMql.removeEventListener('change', _onDprChange);
});
addEventListener('focus', handleViewportChange, { passive: true });
addEventListener('load', () => { SCROLL_Y = window.scrollY; VW = _lw = innerWidth; VH = _lh = innerHeight; _ldpr = window.devicePixelRatio || 1; _lvs = window.visualViewport ? window.visualViewport.scale : 1; runMeasure(); kickFrame(); });

/* ---------- fill hero, nav & stats content from single CONFIG source (skip redundant DOM writes) ---------- */
const formatStat = (val, pad) => (pad > 1 ? String(val).padStart(pad, '0') : String(val));
const sText = (el, val) => { if (el && el.textContent !== val) el.textContent = val; };

(function fill() {
  const n = CONFIG.name.trim();
  $$('[data-name-full]').forEach(e => sText(e, n));
  const parts = n.split(/\s+/);
  const firstWord = parts[0];
  $$('[data-name-first]').forEach(e => sText(e, firstWord[0]));
  const restText = firstWord.slice(1) + (parts.length > 1 ? ' .' + parts.slice(1).join('') : '.');
  $$('[data-name-rest]').forEach(e => sText(e, restText));
  $$('[data-eyebrow]').forEach(e => sText(e, CONFIG.eyebrow));
  $$('[data-role]').forEach(e => {
    const existing = [...e.querySelectorAll('span')].map(s => s.textContent);
    if (existing.length === CONFIG.roles.length && existing.every((t, i) => t === CONFIG.roles[i])) return;
    e.innerHTML = '';
    CONFIG.roles.forEach((role, idx) => {
      if (idx > 0) {
        const sep = document.createElement('b');
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = '/';
        e.appendChild(sep);
      }
      const sp = document.createElement('span');
      sp.textContent = role;
      e.appendChild(sp);
    });
  });
  $$('[data-tagline]').forEach(e => sText(e, CONFIG.tagline));
  $$('[data-primary-cta]').forEach(e => sText(e, CONFIG.primaryCta));
  $$('[data-secondary-cta]').forEach(e => sText(e, CONFIG.secondaryCta));

  if (CONFIG.stats) {
    $$('[data-stats-title]').forEach(e => sText(e, CONFIG.stats.title));
    const panels = $$('[data-stats-list] .stat-panel');
    CONFIG.stats.items.forEach((item, idx) => {
      const panel = panels[idx];
      if (!panel) return;
      const fig = panel.querySelector('[data-count]');
      const lbl = panel.querySelector('.stat-label');
      if (fig) {
        fig.dataset.count = String(item.value);
        fig.dataset.pad = String(item.pad || 0);
        sText(fig, reduce ? formatStat(item.value, item.pad || 0) : formatStat(0, item.pad || 0));
      }
      sText(lbl, item.label);
    });
  }

  if (CONFIG.projectsSection) {
    $$('[data-proj-eyebrow]').forEach(e => sText(e, CONFIG.projectsSection.eyebrow));
    $$('[data-proj-title]').forEach(e => sText(e, CONFIG.projectsSection.title));
    $$('[data-proj-cta]').forEach(e => sText(e, CONFIG.projectsSection.ctaLabel));
    const dl = $('#driveLink');
    if (dl && CONFIG.projectsSection.ctaHref && dl.getAttribute('href') !== CONFIG.projectsSection.ctaHref) {
      dl.setAttribute('href', CONFIG.projectsSection.ctaHref);
    }
  }
})();

/* ---------- progressive hero startup & below-the-fold scroll reveals ---------- */
let shardIntro = -Infinity;

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => {
  for (const e of es) {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }
}, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
$$('[data-reveal]:not([data-hero])').forEach(el => io.observe(el));
onCleanup(() => io.disconnect());

/* ---------- pointer tracking + zero-alloc spark & lightning cursor ---------- */
addEventListener('pointermove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.nx = e.clientX / (VW || 1) * 2 - 1;
  mouse.ny = e.clientY / (VH || 1) * 2 - 1;
}, { passive: true });

if (finePointer && !reduce) {
  const cv = $('#spark-cursor');
  const cx = cv.getContext('2d');
  const NP = 160;
  const NB = 24;
  const TRAIL = 14;
  const WHITE = '243,245,247';
  const SAPPHIRE = '139,184,250';
  const DEEP = '45,109,246';
  const rnd = Math.random;

  const parts = Array.from({ length: NP }, () => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 1, size: 1, hot: false }));
  const bolts = Array.from({ length: NB }, () => ({ pts: [], life: 0, max: 1, width: 1, bright: false }));
  // Pre-allocated circular ring buffer for trail vertices (zero heap allocations during movement)
  const trail = Array.from({ length: TRAIL }, () => ({ x: 0, y: 0, t: -1 }));
  let trailHead = 0, trailCount = 0;

  let pi = 0, bi = 0, mx = -9999, my = -9999, lx = -9999, ly = -9999;
  let energy = 0, glow = 0, running = false, last = 0, dpr = 1, sparkRaf = 0;

  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(VW * dpr);
    cv.height = Math.round(VH * dpr);
  };
  size();
  onRealResize(size);

  function pushTrail(x, y, t) {
    trail[trailHead].x = x;
    trail[trailHead].y = y;
    trail[trailHead].t = t;
    trailHead = (trailHead + 1) % TRAIL;
    if (trailCount < TRAIL) trailCount++;
  }

  function zigzag(x, y, ang, len, out) {
    out.length = 0;
    const n = 4 + Math.floor(rnd() * 4);
    let px = x, py = y;
    out.push(px, py);
    for (let i = 1; i <= n; i++) {
      const a = ang + (rnd() - 0.5) * 1.1;
      const stp = len / n;
      px += Math.cos(a) * stp;
      py += Math.sin(a) * stp;
      out.push(px, py);
    }
  }

  function spark(x, y, dx, dy, e) {
    const p = parts[pi];
    pi = (pi + 1) % NP;
    const a = Math.atan2(dy, dx) + Math.PI + (rnd() - 0.5) * 2.6;
    const v = 0.05 + rnd() * 0.25 * (0.5 + e);
    p.x = x; p.y = y;
    p.vx = Math.cos(a) * v + dx * 0.02;
    p.vy = Math.sin(a) * v + dy * 0.02;
    p.max = p.life = 250 + rnd() * 400;
    p.size = 0.6 + rnd() * 1.6;
    p.hot = rnd() < 0.15;
  }

  function bolt(x, y, e, big) {
    const b = bolts[bi];
    bi = (bi + 1) % NB;
    zigzag(x, y, rnd() * 6.2832, (10 + rnd() * 28) * (big ? 1.8 : 1) * (0.6 + e * 0.6), b.pts);
    b.max = b.life = big ? 160 : 70 + rnd() * 80;
    b.width = big ? 1.6 : 0.6 + rnd() * 0.8;
    b.bright = big;
  }

  function frame(now) {
    const dt = Math.min(48, Math.max(0, now - last));
    last = now;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, VW, VH);
    cx.globalCompositeOperation = 'lighter';
    let live = false;

    glow *= Math.pow(0.992, dt);
    if (glow > 0.02) {
      live = true;
      const g = cx.createRadialGradient(mx, my, 0, mx, my, 70);
      g.addColorStop(0, `rgba(88,182,255,${0.14 * glow})`);
      g.addColorStop(1, 'rgba(88,182,255,0)');
      cx.fillStyle = g;
      cx.fillRect(mx - 70, my - 70, 140, 140);
    }

    /* Expire vertices > 220ms and draw polyline */
    const startIdx = (trailHead - trailCount + TRAIL) % TRAIL;
    while (trailCount > 0) {
      const oldest = trail[(trailHead - trailCount + TRAIL) % TRAIL];
      if (now - oldest.t > 220) trailCount--;
      else break;
    }
    if (trailCount > 1) {
      live = true;
      cx.lineCap = 'round';
      const firstIdx = (trailHead - trailCount + TRAIL) % TRAIL;
      for (let i = 1; i < trailCount; i++) {
        const p0 = trail[(firstIdx + i - 1) % TRAIL];
        const p1 = trail[(firstIdx + i) % TRAIL];
        const r = 1 - (now - p1.t) / 220;
        cx.strokeStyle = `rgba(${DEEP},${r * 0.6})`;
        cx.lineWidth = 3 * r;
        cx.beginPath();
        cx.moveTo(p0.x, p0.y);
        cx.lineTo(p1.x, p1.y);
        cx.stroke();
        cx.strokeStyle = `rgba(${SAPPHIRE},${r * 0.52})`;
        cx.lineWidth = 0.8 * r;
        cx.stroke();
      }
    } else {
      void startIdx;
    }

    for (const b of bolts) {
      if (b.life <= 0) continue;
      b.life -= dt;
      live = true;
      const r = Math.max(0, b.life / b.max) * (rnd() < 0.25 ? 0.4 : 1);
      cx.beginPath();
      cx.moveTo(b.pts[0], b.pts[1]);
      for (let i = 2; i < b.pts.length; i += 2) cx.lineTo(b.pts[i], b.pts[i + 1]);
      cx.shadowBlur = b.bright ? 14 : 8;
      cx.shadowColor = 'rgba(88,182,255,0.42)';
      cx.strokeStyle = `rgba(${SAPPHIRE},${r * 0.85})`;
      cx.lineWidth = b.width * 2;
      cx.stroke();
      cx.shadowBlur = 0;
      cx.strokeStyle = `rgba(${WHITE},${r * (b.bright ? 0.8 : 0.45)})`;
      cx.lineWidth = b.width * 0.5;
      cx.stroke();
    }

    const damp = Math.pow(0.985, dt / 16.7);
    for (const p of parts) {
      if (p.life <= 0) continue;
      p.life -= dt;
      live = true;
      const r = Math.max(0, p.life / p.max);
      const ox = p.x, oy = p.y;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= damp;
      p.vy *= damp;
      cx.strokeStyle = `rgba(${p.hot ? WHITE : SAPPHIRE},${r * 0.88})`;
      cx.lineWidth = p.size * r;
      cx.beginPath();
      cx.moveTo(ox - p.vx * 18, oy - p.vy * 18);
      cx.lineTo(p.x, p.y);
      cx.stroke();
    }

    energy *= Math.pow(0.95, dt / 16);
    if (live) sparkRaf = requestAnimationFrame(frame);
    else { running = false; cx.clearRect(0, 0, VW, VH); }
  }

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX;
    my = e.clientY;
    if (lx < -999) { lx = mx; ly = my; }
    const dx = mx - lx;
    const dy = my - ly;
    const d = Math.hypot(dx, dy);
    energy = Math.min(1.5, energy * 0.6 + d / 40);
    const now = performance.now();
    pushTrail(mx, my, now);
    const n = Math.min(8, Math.floor(d / 6) + (rnd() < 0.4 ? 1 : 0));
    for (let i = 0; i < n; i++) spark(lx + dx * rnd(), ly + dy * rnd(), dx, dy, energy);
    if (rnd() < 0.15 + energy * 0.4) bolt(mx, my, energy, false);
    if (d > 45 && rnd() < 0.25) bolt(mx, my, energy, true);
    glow = Math.min(1, glow + d / 120);
    lx = mx;
    ly = my;
    if (!running) { running = true; last = now; sparkRaf = requestAnimationFrame(frame); }
  }, { passive: true });

  onCleanup(() => cancelAnimationFrame(sparkRaf));
}

/* ---------- background particles (#bokeh OffscreenCanvas Worker + pre-baked sprites) ---------- */
function bokehEngine(canvas) {
  const bx = canvas.getContext('2d');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let bokeh = [], W = 1, H = 1, lastT = 0, lastSY = 0;
  const sprites = [null, null, null];

  function makeSprite(sz, buildGrad) {
    const c = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(sz, sz) : document.createElement('canvas');
    c.width = sz;
    c.height = sz;
    const g = c.getContext('2d');
    const r = sz / 2;
    g.fillStyle = buildGrad(g, r);
    g.beginPath();
    g.arc(r, r, r, 0, 6.2832);
    g.fill();
    return c;
  }

  function ensureSprites() {
    if (sprites[0]) return;
    sprites[0] = makeSprite(48, (g, r) => {
      const grad = g.createRadialGradient(r, r, 0, r, r, r);
      grad.addColorStop(0, 'rgba(243,245,247,0.98)');
      grad.addColorStop(0.2, 'rgba(88,182,255,0.58)');
      grad.addColorStop(0.55, 'rgba(139,184,250,0.14)');
      grad.addColorStop(1, 'rgba(10,30,58,0)');
      return grad;
    });
    sprites[1] = makeSprite(80, (g, r) => {
      const grad = g.createRadialGradient(r, r, 0, r, r, r);
      grad.addColorStop(0, 'rgba(230,239,250,0.82)');
      grad.addColorStop(0.24, 'rgba(88,182,255,0.42)');
      grad.addColorStop(1, 'rgba(22,49,82,0)');
      return grad;
    });
    sprites[2] = makeSprite(128, (g, r) => {
      const grad = g.createRadialGradient(r, r, r * 0.1, r, r, r);
      grad.addColorStop(0, 'rgba(22,49,82,0.26)');
      grad.addColorStop(0.68, 'rgba(88,182,255,0.28)');
      grad.addColorStop(1, 'rgba(10,30,58,0)');
      return grad;
    });
  }

  function spawn(p, far) {
    p.X = Math.random() * 2 - 1;
    p.Y = Math.random() * 2 - 1;
    p.Z = far ? 0.92 + Math.random() * 0.2 : 0.08 + Math.random() * 0.95;
  }
  function size(w, h, dpr) {
    ensureSprites();
    W = w; H = h;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    bx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const N = Math.round(clamp(w * h / 21000, 22, 54));
    bokeh = Array.from({ length: N }, () => {
      const k = Math.random();
      const tier = k < 0.72 ? 0 : k < 0.94 ? 1 : 2;
      const p = {
        tier,
        r: tier === 0 ? 0.65 + Math.random() * 0.75 : tier === 1 ? 1.45 + Math.random() * 1.65 : 4.8 + Math.random() * 5.2,
        sp: 0.00045 + Math.random() * 0.00085,
        tw: Math.random() * 6.28,
        ts: 0.008 + Math.random() * 0.015,
        a: tier === 2 ? 0.04 + Math.random() * 0.05 : tier === 1 ? 0.18 + Math.random() * 0.22 : 0.32 + Math.random() * 0.28,
      };
      spawn(p, false);
      return p;
    });
  }
  function frame(now, nx, ny, sy) {
    const dt = lastT ? Math.min((now - lastT) / 16.7, 3) : 1;
    lastT = now || lastT;
    const dsy = Math.abs(sy - lastSY);
    lastSY = sy;
    const cx = W / 2 + nx * -24;
    const cy = H / 2 + ny * -16;
    const F = Math.max(W, H) * 0.52;
    bx.clearRect(0, 0, W, H);
    bx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < bokeh.length; i++) {
      const p = bokeh[i];
      p.Z -= p.sp * dt + dsy * 0.0003;
      p.tw += p.ts * dt;
      if (p.Z < 0.07) spawn(p, true);
      const sc = 1 / p.Z;
      const x = cx + p.X * F * sc * 0.55;
      const y = cy + p.Y * F * sc * 0.55;
      if (x < -80 || x > W + 80 || y < -80 || y > H + 80) { spawn(p, true); continue; }
      const fade = clamp((1.05 - p.Z) / 0.25, 0, 1) * clamp((p.Z - 0.07) / 0.12, 0, 1);
      const edgeBias = clamp(Math.hypot((x - W * 0.5) / (W * 0.48), (y - H * 0.48) / (H * 0.44)), 0.12, 1);
      const a = p.a * fade * edgeBias * (0.72 + 0.28 * Math.sin(p.tw));
      if (a < 0.005) continue;
      const R = Math.min(p.r * Math.pow(sc, 0.95), p.tier === 2 ? 90 : 42);
      const RR = p.tier === 2 ? R : R * (p.tier ? 3.2 : 2.8);
      bx.globalAlpha = a;
      bx.drawImage(sprites[p.tier], x - RR, y - RR, RR * 2, RR * 2);
    }
    bx.globalAlpha = 1;
  }
  return { size, frame };
}

const bc = $('#bokeh');
let bokehTick = null;
function initBokeh() {
  const dpr = () => Math.min(devicePixelRatio || 1, 1.5);
  let worker = null;
  let workerUrl = null;
  let eng = null;
  try {
    if (bc.transferControlToOffscreen && typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined') {
      const src = 'const make=' + bokehEngine.toString() + ';let e=null;self.onmessage=ev=>{const d=ev.data;'
        + 'if(d.k===99){e=make(d.canvas)}else if(d.k===1){e&&e.size(d.w,d.h,d.dpr)}else{e&&e.frame(d.t,d.nx,d.ny,d.sy)}};';
      workerUrl = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      worker = new Worker(workerUrl);
      const off = bc.transferControlToOffscreen();
      worker.postMessage({ k: 99, canvas: off }, [off]);
      URL.revokeObjectURL(workerUrl);
      workerUrl = null;
      worker.onerror = () => {
        if (worker) { worker.terminate(); worker = null; }
      };
    }
  } catch {
    if (workerUrl) { URL.revokeObjectURL(workerUrl); workerUrl = null; }
    worker = null;
  }
  if (!worker) eng = bokehEngine(bc);

  const resize = () => {
    const d = dpr();
    if (worker) worker.postMessage({ k: 1, w: VW, h: VH, dpr: d });
    else if (eng) eng.size(VW, VH, d);
  };
  resize();
  onRealResize(resize);
  let lastPost = 0;
  let bokehDone = false;
  bokehTick = t => {
    if (document.body.classList.contains('modal-open')) return;
    if (_perfLite && bokehDone) return;
    if (!reduce && t - lastPost < 28) return;
    lastPost = t;
    bokehDone = true;
    if (worker) worker.postMessage({ k: 2, t, nx: mouse.nx, ny: mouse.ny, sy: SCROLL_Y });
    else if (eng) eng.frame(t, mouse.nx, mouse.ny, SCROLL_Y);
  };

  onCleanup(() => {
    if (workerUrl) URL.revokeObjectURL(workerUrl);
    if (worker) { worker.terminate(); worker = null; }
  });
}

if (reduce) { initBokeh(); bokehTick(performance.now()); }
else requestAnimationFrame(() => addTimer(() => { initBokeh(); if (bokehTick) addFrameTask(bokehTick); }, 0));

/* ---------- hero: five interactive cached-bitmap glass banner shards ---------- */
const SHARD_POLYS_DESKTOP = [
  [[0, 0], [20.82, 0], [44.70, 61.0], [32.60, 100], [0, 100]],
  [[21.18, 0], [51.62, 0], [68.48, 46.15], [45.06, 60.58]],
  [[51.98, 0], [80.82, 0], [68.88, 45.75]],
  [[81.18, 0], [100, 0], [100, 100], [84.60, 100], [69.34, 47.45]],
  [[45.42, 61.22], [68.90, 48.20], [84.22, 100], [32.98, 100]],
];

const banner = $('#banner');
const SHARDS = [];
const srPortrait = banner ? banner.querySelector('img') : null;
const portraitImg = srPortrait || new Image();
portraitImg.decoding = 'async';
let portraitReady = Boolean(portraitImg.complete && portraitImg.naturalWidth > 0);
if (!portraitReady) {
  portraitImg.addEventListener('load', () => {
    portraitReady = portraitImg.naturalWidth > 0;
    if (portraitReady) {
      if (typeof portraitImg.decode === 'function') portraitImg.decode().then(buildShards, buildShards);
      else requestAnimationFrame(() => addTimer(() => {
  SCROLL_Y = window.scrollY;
  buildShards();
  runMeasure();
  kickFrame();
}, 0));
    }
  }, { once: true });
}
if (!srPortrait) portraitImg.src = CONFIG.portrait.src;

let heroBuilt = false;

function shardCornerData(pts, r, maxPull) {
  const n = pts.length;
  const out = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const v1 = [p0[0] - p1[0], p0[1] - p1[1]];
    const v2 = [p2[0] - p1[0], p2[1] - p1[1]];
    const l1 = Math.hypot(v1[0], v1[1]) || 1;
    const l2 = Math.hypot(v2[0], v2[1]) || 1;
    const dot = clamp((v1[0] * v2[0] + v1[1] * v2[1]) / (l1 * l2), -0.98, 0.98);
    const sinHalf = Math.sqrt(Math.max(0.08, (1 - dot) * 0.5));
    const cosHalf = Math.sqrt(Math.max(0, (1 + dot) * 0.5));
    const desired = cosHalf > 0.01 ? (r * sinHalf / cosHalf > 0 ? Math.min(r * cosHalf / sinHalf, maxPull) : r) : r;
    const dist = clamp(Math.min(desired, l1 * 0.36, l2 * 0.36), 1.5, Math.min(l1 / 2.2, l2 / 2.2));
    out.push({
      p1,
      a: [p1[0] + v1[0] / l1 * dist, p1[1] + v1[1] / l1 * dist],
      b: [p1[0] + v2[0] / l2 * dist, p1[1] + v2[1] / l2 * dist],
    });
  }
  return out;
}

function roundedPath(pts, r, maxPull = 14, ox = 0, oy = 0) {
  const segs = shardCornerData(pts, r, maxPull);
  let d = '';
  for (let i = 0; i < segs.length; i++) {
    const { p1, a, b } = segs[i];
    d += (i ? 'L' : 'M') + (a[0] - ox).toFixed(1) + ' ' + (a[1] - oy).toFixed(1)
      + 'Q' + (p1[0] - ox).toFixed(1) + ' ' + (p1[1] - oy).toFixed(1)
      + ' ' + (b[0] - ox).toFixed(1) + ' ' + (b[1] - oy).toFixed(1);
  }
  return d + 'Z';
}

function traceRoundedPoly(ctx, pts, r, maxPull = 14) {
  const segs = shardCornerData(pts, r, maxPull);
  ctx.beginPath();
  for (let i = 0; i < segs.length; i++) {
    const { p1, a, b } = segs[i];
    if (i === 0) ctx.moveTo(a[0], a[1]);
    else ctx.lineTo(a[0], a[1]);
    ctx.quadraticCurveTo(p1[0], p1[1], b[0], b[1]);
  }
  ctx.closePath();
}

function insetPoly(pts, g) {
  const n = pts.length;
  let area = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    area += a[0] * b[1] - b[0] * a[1];
  }
  const sg = area > 0 ? 1 : -1;
  const lines = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
    const nx = -dy / l * sg, ny = dx / l * sg;
    lines.push([[a[0] + nx * g, a[1] + ny * g], [b[0] + nx * g, b[1] + ny * g]]);
  }
  const out = [];
  for (let i = 0; i < n; i++) {
    const L1 = lines[(i - 1 + n) % n], L2 = lines[i];
    const [p, q] = L1, [r, s2] = L2;
    const d1 = [q[0] - p[0], q[1] - p[1]], d2 = [s2[0] - r[0], s2[1] - r[1]];
    const den = d1[0] * d2[1] - d1[1] * d2[0];
    if (Math.abs(den) < 1e-6) { out.push(L2[0]); continue; }
    const t = ((r[0] - p[0]) * d2[1] - (r[1] - p[1]) * d2[0]) / den;
    out.push([p[0] + d1[0] * t, p[1] + d1[1] * t]);
  }
  return out;
}

function computePortraitBox(W, H) {
  const pCfg = CONFIG.portrait;
  const aspect = pCfg.naturalWidth / pCfg.naturalHeight;
  const mobile = VW < 768;
  const imgH = H * (mobile ? 1.08 : (pCfg.heightScale || 1));
  const imgY = H * (mobile ? -0.015 : (pCfg.offsetYFraction || 0));
  const imgW = imgH * aspect;
  const centerX = mobile ? 0.655 : pCfg.bannerCenterX;
  const imgX = W * centerX - imgW * pCfg.faceAnchorX;
  return { src: pCfg.src, imgX, imgY, imgW, imgH, cxP: W * centerX, cyP: H * 0.42 };
}

/**
 * Renders the shared Obsidian + Frosted Sapphire Hero portrait scene onto a single
 * offscreen canvas once per resize/portrait-load, ensuring zero seam drift and GPU-only runtime transforms.
 */
function renderHeroBaseCanvas(W, H, dpr, pBox) {
  const base = document.createElement('canvas');
  base.width = Math.max(1, Math.round(W * dpr));
  base.height = Math.max(1, Math.round(H * dpr));
  const ctx = base.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  /* Deep Obsidian Hero base backdrop (high contrast, zero gray-blue flat wash) */
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#04070D');
  bg.addColorStop(0.55, '#070C14');
  bg.addColorStop(1, '#05080F');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  /* Localized bottom-left obsidian-navy anchor */
  const bl = ctx.createRadialGradient(W * 0.18, H * 0.88, 0, W * 0.18, H * 0.88, W * 0.32);
  bl.addColorStop(0, 'rgba(16,44,86,0.34)');
  bl.addColorStop(0.58, 'rgba(8,18,34,0.14)');
  bl.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = bl;
  ctx.fillRect(0, 0, W, H);

  /* Behind-portrait localized luminous sapphire volume */
  const cg = ctx.createRadialGradient(pBox.cxP, pBox.cyP, 0, pBox.cxP, pBox.cyP, W * 0.46);
  cg.addColorStop(0, 'rgba(88,182,255,0.42)');
  cg.addColorStop(0.32, 'rgba(45,109,246,0.28)');
  cg.addColorStop(0.62, 'rgba(16,49,82,0.22)');
  cg.addColorStop(1, 'rgba(8,12,18,0)');
  ctx.fillStyle = cg;
  ctx.fillRect(0, 0, W, H);

  /* Delicate metallic silver / sapphire geometric rings & crosshairs */
  ctx.strokeStyle = 'rgba(230,239,250,0.13)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(pBox.cxP, pBox.cyP, W * 0.25, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = 'rgba(88,182,255,0.14)';
  ctx.beginPath(); ctx.arc(pBox.cxP, pBox.cyP, W * 0.35, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = 'rgba(230,239,250,0.08)';
  ctx.beginPath(); ctx.moveTo(0, H * 0.44); ctx.lineTo(W, H * 0.44); ctx.stroke();
  ctx.strokeStyle = 'rgba(139,184,250,0.07)';
  ctx.beginPath(); ctx.moveTo(W * 0.45, 0); ctx.lineTo(W * 0.45, H); ctx.stroke();

  /* Horizontally feathered real portrait */
  if (portraitReady) {
    const pc = document.createElement('canvas');
    pc.width = Math.max(1, Math.round(pBox.imgW * dpr));
    pc.height = Math.max(1, Math.round(pBox.imgH * dpr));
    const px = pc.getContext('2d');
    px.setTransform(dpr, 0, 0, dpr, 0, 0);
    px.imageSmoothingEnabled = true;
    px.imageSmoothingQuality = 'high';
    px.drawImage(portraitImg, 0, 0, pBox.imgW, pBox.imgH);
    px.globalCompositeOperation = 'destination-in';
    const maskG = px.createLinearGradient(0, 0, pBox.imgW, 0);
    maskG.addColorStop(0, 'rgba(0,0,0,0)');
    maskG.addColorStop(0.16, 'rgba(0,0,0,1)');
    maskG.addColorStop(0.86, 'rgba(0,0,0,1)');
    maskG.addColorStop(1, 'rgba(0,0,0,0)');
    px.fillStyle = maskG;
    px.fillRect(0, 0, pBox.imgW, pBox.imgH);
    const botMask = px.createLinearGradient(0, 0, 0, pBox.imgH);
    botMask.addColorStop(0, 'rgba(0,0,0,1)');
    botMask.addColorStop(0.86, 'rgba(0,0,0,1)');
    botMask.addColorStop(1, 'rgba(0,0,0,0)');
    px.fillStyle = botMask;
    px.fillRect(0, 0, pBox.imgW, pBox.imgH);
    ctx.drawImage(pc, pBox.imgX, pBox.imgY, pBox.imgW, pBox.imgH);
  }

  /* Directional sapphire mist & crisp diagonal glass light beams */
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const drawMist = (mx, my, rx, ry, al) => {
    ctx.save();
    ctx.translate(mx, my);
    ctx.scale(1, ry / rx);
    const mg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    mg.addColorStop(0, `rgba(88,182,255,${al})`);
    mg.addColorStop(0.5, `rgba(22,49,82,${(al * 0.56).toFixed(3)})`);
    mg.addColorStop(1, 'rgba(8,12,18,0)');
    ctx.fillStyle = mg;
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill();
    ctx.restore();
  };
  drawMist(W * 0.56, H * 0.14, W * 0.12, H * 0.22, 0.22);
  drawMist(W * 0.79, H * 0.15, W * 0.14, H * 0.24, 0.26);
  drawMist(W * 0.54, H * 0.45, W * 0.15, H * 0.28, 0.18);

  const lwMain = Math.max(1.2, W * 0.0014);
  const lwGlow1 = Math.max(6, W * 0.007);
  const lwGlow2 = Math.max(16, W * 0.018);
  const beam = (x1, y1, x2, y2, col, w) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  };
  beam(W * 0.878, -4, W * 0.706, H * 0.468, 'rgba(45,109,246,0.28)', lwGlow2);
  beam(W * 0.878, -4, W * 0.706, H * 0.468, 'rgba(88,182,255,0.78)', lwGlow1);
  beam(W * 0.878, -4, W * 0.706, H * 0.468, 'rgba(230,239,250,0.98)', lwMain);
  beam(W * 0.448, H * 0.618, W * 0.165, H + 4, 'rgba(22,49,82,0.28)', lwGlow1 * 1.35);
  beam(W * 0.448, H * 0.618, W * 0.165, H + 4, 'rgba(140,184,250,0.68)', lwMain * 1.45);
  beam(W * 0.25, -4, W * 0.475, H * 0.62, 'rgba(230,239,250,0.22)', lwMain * 1.05);
  beam(W * 0.71, H * 0.51, W * 0.855, H + 4, 'rgba(88,182,255,0.28)', lwMain * 1.05);
  ctx.restore();

  /* Left copy readability dark gradient vignette */
  const lv = ctx.createLinearGradient(0, 0, W * 0.48, 0);
  lv.addColorStop(0, 'rgba(8,12,18,0.68)');
  lv.addColorStop(0.68, 'rgba(8,12,18,0.36)');
  lv.addColorStop(1, 'rgba(8,12,18,0)');
  ctx.fillStyle = lv;
  ctx.fillRect(0, 0, W * 0.48, H);
  return base;
}

function buildShards() {
  if (!portraitReady) return;
  SHARDS.forEach(s => s.el.remove());
  SHARDS.length = 0;
  const W = banner.offsetWidth;
  const H = banner.offsetHeight;
  if (!W || !H) return;
  heroBuilt = true;
  banner.classList.add('has-shards');
  const mobile = VW < 768;
  const dpr = clamp(window.devicePixelRatio || 1, 1, 2);
  const NS = 'http://www.w3.org/2000/svg';
  const pBox = computePortraitBox(W, H);
  const baseCanvas = renderHeroBaseCanvas(W, H, dpr, pBox);
  const maxPull = mobile ? 9.5 : 13.5;

  SHARD_POLYS_DESKTOP.forEach((poly, i) => {
    const pts = insetPoly(poly.map(([x, y]) => [x / 100 * W, y / 100 * H]), 0);
    const ip = insetPoly(pts, mobile ? 1.5 : 1.75);
    const ip2 = insetPoly(ip, mobile ? 2 : 2.5);
    const cx = ip.reduce((a, p) => a + p[0], 0) / ip.length;
    const cy = ip.reduce((a, p) => a + p[1], 0) / ip.length;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const pt of ip) {
      if (pt[0] < minX) minX = pt[0];
      if (pt[1] < minY) minY = pt[1];
      if (pt[0] > maxX) maxX = pt[0];
      if (pt[1] > maxY) maxY = pt[1];
    }
    const bx = Math.max(0, Math.floor(minX - 6));
    const by = Math.max(0, Math.floor(minY - 6));
    const right = Math.min(W, Math.ceil(maxX + 6));
    const bottom = Math.min(H + 14, Math.ceil(maxY + 14));
    const bw = Math.max(2, right - bx);
    const bh = Math.max(2, bottom - by);

    const wrap = document.createElement('div');
    wrap.className = 'shard';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.style.left = bx + 'px';
    wrap.style.top = by + 'px';
    wrap.style.width = bw + 'px';
    wrap.style.height = bh + 'px';
    wrap.style.transformOrigin = `${(cx - bx).toFixed(1)}px ${(cy - by).toFixed(1)}px`;

    const bmp = document.createElement('canvas');
    bmp.className = 'shard-bmp';
    bmp.width = Math.round(bw * dpr);
    bmp.height = Math.round(bh * dpr);
    const ctx = bmp.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.translate(-bx, -by);

    /* Lightweight drop-shadow backing path (zero SVG filter raster cost) */
    ctx.save();
    ctx.translate(0, 8);
    traceRoundedPoly(ctx, ip, mobile ? 9 : 13, maxPull);
    ctx.fillStyle = 'rgba(2,4,8,0.58)';
    ctx.fill();
    ctx.restore();

    ctx.save();
    traceRoundedPoly(ctx, ip, mobile ? 9 : 13, maxPull);
    ctx.clip();
    ctx.drawImage(baseCanvas, 0, 0, W, H);

    /* Directional resting glass sheen inside each pane */
    const sheenAlpha = i === 0 ? 0.15 : i === 1 ? 0.21 : i === 2 ? 0.24 : 0.10;
    const sg = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    sg.addColorStop(0, `rgba(230,239,250,${sheenAlpha})`);
    sg.addColorStop(0.28, 'rgba(140,184,250,0.045)');
    sg.addColorStop(0.80, 'rgba(243,245,247,0)');
    sg.addColorStop(1, 'rgba(88,182,255,0.10)');
    ctx.fillStyle = sg;
    ctx.fillRect(bx, by, bw, bh);

    /* Subtle interior corner highlight bezel */
    if (i === 0 || i === 2) {
      traceRoundedPoly(ctx, ip2, mobile ? 7 : 10, maxPull);
      ctx.strokeStyle = 'rgba(230,239,250,0.11)';
      ctx.lineWidth = 0.85;
      ctx.stroke();
    }
    ctx.restore();

    /* Outer directional metallic silver -> luminous sapphire edge hierarchy */
    const edgeHi = i === 0 ? 0.78 : i === 1 ? 0.56 : i === 2 ? 0.74 : 0.62;
    const edgeAccent = (i === 2 || i === 3) ? 0.52 : 0.24;
    const eg = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    eg.addColorStop(0, `rgba(230,239,250,${edgeHi})`);
    eg.addColorStop(0.32, 'rgba(140,184,250,0.16)');
    eg.addColorStop(0.68, `rgba(88,182,255,${edgeAccent})`);
    eg.addColorStop(1, 'rgba(217,224,232,0.46)');
    traceRoundedPoly(ctx, ip, mobile ? 9 : 13, maxPull);
    ctx.strokeStyle = eg;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    const localD = roundedPath(ip, mobile ? 9 : 13, maxPull, bx, by);
    const fx = document.createElement('div');
    fx.className = 'shard-fx';
    fx.style.clipPath = `path('${localD}')`;

    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'shard-rim');
    svg.setAttribute('width', bw);
    svg.setAttribute('height', bh);
    svg.setAttribute('viewBox', `${bx} ${by} ${bw} ${bh}`);
    const globalD = roundedPath(ip, mobile ? 9 : 13, maxPull, 0, 0);
    svg.innerHTML = `<path class="rim" d="${globalD}" fill="none" stroke="${i === 2 || i === 3 ? '#58B6FF' : '#E6EFFA'}" stroke-width="2" stroke-linejoin="round" opacity="0"/>`
      + `<path class="hit" d="${globalD}" fill="transparent"/>`;

    wrap.append(bmp, fx, svg);
    banner.insertBefore(wrap, banner.firstChild);

    const seed = (i * 0.37 + 0.21) % 1;
    const st = {
      el: wrap,
      fx,
      rim: svg.querySelector('.rim'),
      i,
      cx: cx / W - 0.5,
      cy: cy / H - 0.5,
      px: cx,
      py: cy,
      pts: ip,
      W,
      H,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      drag: false,
      pointerId: null,
      ox: 0,
      oy: 0,
      hv: 0,
      hover: false,
      hotClass: false,
      gx: W / 2,
      gy: H / 2,
      ux: -0.6,
      uy: -0.8,
      lastLX: NaN,
      lastLY: NaN,
      fly: {
        x: (cx / W - 0.5) * 900 + (seed - 0.5) * 200,
        y: (cy / H - 0.5) * 500 + (seed - 0.5) * 120,
        rz: (seed - 0.5) * 40,
        ry: (cx / W - 0.5) * -50,
        rx: (cy / H - 0.5) * 40,
        z: 150 + seed * 350,
      },
    };
    SHARDS.push(st);

    const hit = svg.querySelector('.hit');
    const releaseDrag = e => {
      if (!st.drag) return;
      st.drag = false;
      wrap.classList.remove('dragging');
      if (e && e.pointerId != null && hit.hasPointerCapture && hit.hasPointerCapture(e.pointerId)) {
        try { hit.releasePointerCapture(e.pointerId); } catch {}
      }
      st.pointerId = null;
    };

    hit.addEventListener('pointerenter', () => { st.hover = true; });
    hit.addEventListener('pointerleave', () => { st.hover = false; });
    hit.addEventListener('pointerdown', e => {
      if (reduce) return;
      st.drag = true;
      st.pointerId = e.pointerId;
      st.ox = e.clientX - st.dx;
      st.oy = e.clientY - st.dy;
      try { hit.setPointerCapture(e.pointerId); } catch {}
      wrap.classList.add('dragging');
    });
    hit.addEventListener('pointermove', e => {
      if (!st.drag) return;
      const nx = e.clientX - st.ox;
      const ny = e.clientY - st.oy;
      st.vx = nx - st.dx;
      st.vy = ny - st.dy;
      st.dx = nx;
      st.dy = ny;
    });
    hit.addEventListener('pointerup', releaseDrag);
    hit.addEventListener('pointercancel', releaseDrag);
    hit.addEventListener('lostpointercapture', releaseDrag);
  });
}

requestAnimationFrame(() => addTimer(() => {
  SCROLL_Y = window.scrollY;
  buildShards();
  runMeasure();
  kickFrame();
}, 0));
let rsT = 0;
onRealResize(() => {
  clearTimeout(rsT);
  rsT = addTimer(buildShards, 150);
});
onCleanup(() => clearTimeout(rsT));

function resetShardStates() {
  for (const s of SHARDS) {
    s.hover = false;
    s.hotClass = false;
    s.el.classList.remove('is-hot');
    if (s.drag) {
      s.drag = false;
      s.pointerId = null;
      s.el.classList.remove('dragging');
    }
  }
}
addEventListener('blur', resetShardStates);

const heroCopy = $('#heroCopy');
const heroEl = $('#hero');
const bannerWrap = $('.banner-wrap');
onMeasure(() => {
  if (!banner || !heroCopy) return;
  banner.style.marginBottom = VW < 768 ? Math.ceil(heroCopy.offsetHeight + 16) + 'px' : '';
});
const tilt = { x: 0, y: 0 };
let spP = 0;
let lastHT = 0;
let heroVis = true;

document.addEventListener('visibilitychange', () => {
  if (document.hidden) resetShardStates();
  else lastHT = performance.now();
});

const heroObserver = new IntersectionObserver(es => {
  heroVis = es[0].isIntersecting;
  sStyle(bannerWrap, 'visibility', heroVis ? '' : 'hidden');
}, { rootMargin: '120px 0px' });
heroObserver.observe(heroEl);
onCleanup(() => heroObserver.disconnect());

let HERO_H = VH || 900;
let DOC_BR_L = 0;
let DOC_BR_T = 0;
let BR_L = 0;
let BR_T = 0;
const measureHeroBox = () => {
  HERO_H = heroEl.offsetHeight || 1;
  const r = banner.getBoundingClientRect();
  DOC_BR_L = r.left;
  DOC_BR_T = r.top + SCROLL_Y;
  BR_L = DOC_BR_L;
  BR_T = DOC_BR_T - SCROLL_Y;
};
onMeasure(measureHeroBox);
addFrameRead(() => {
  BR_L = DOC_BR_L;
  BR_T = DOC_BR_T - SCROLL_Y;
});

function heroLoop(t) {
  if (!heroVis || document.body.classList.contains('modal-open')) { lastHT = t; return; }
  const H = HERO_H;
  const dtH = lastHT ? Math.min(Math.max((t - lastHT) / 1000, 0), 0.05) : (1 / 60);
  lastHT = t;
  const dt60 = Math.min(Math.max(dtH * 60, 0.1), 2.5);

  const tgt = clamp(SCROLL_Y / H, 0, 1.2);
  if (reduce) {
    spP = tgt;
    const cp = clamp(spP * 1.4, 0, 1);
    sStyle(heroCopy, 'transform', 'none');
    sStyle(heroCopy, 'opacity', (1 - cp).toFixed(4));
    for (const s of SHARDS) {
      const ps = Math.max(spP - s.i * 0.035, 0);
      sStyle(s.el, 'opacity', clamp(1.1 - ps * 0.9, 0, 1).toFixed(4));
    }
    return;
  }

  spP += (tgt - spP) * (1 - Math.exp(-dtH * 5.5));
  if (Math.abs(tgt - spP) < 0.0004) spP = tgt;
  const p = spP;

  const tAlpha = frameGain(0.05, dt60);
  tilt.x = lerp(tilt.x, mouse.nx, tAlpha);
  tilt.y = lerp(tilt.y, mouse.ny, tAlpha);
  if (Math.abs(mouse.nx - tilt.x) < 0.0005) tilt.x = mouse.nx;
  if (Math.abs(mouse.ny - tilt.y) < 0.0005) tilt.y = mouse.ny;

  const intro = clamp((t - shardIntro) / 1500, 0, 1);
  const ie = 1 - Math.pow(1 - intro, 3);
  const enter = 1 - ie;

  sStyle(banner, 'transform', `rotateY(${(tilt.x * 6).toFixed(3)}deg) rotateX(${(-tilt.y * 5).toFixed(3)}deg)`);

  for (const s of SHARDS) {
    const ps = Math.max(p - s.i * 0.035, 0);
    const k = 1.8 * (ps < 1 ? ps * ps * (3 - 2 * ps) : 1 + (ps - 1) * 0.6);

    if (!s.drag && (s.dx !== 0 || s.dy !== 0 || s.vx !== 0 || s.vy !== 0)) {
      let rem = dt60;
      while (rem > 0) {
        const stp = Math.min(rem, 1);
        s.vx += -s.dx * 0.07 * stp;
        s.vy += -s.dy * 0.07 * stp;
        const dmp = Math.pow(0.82, stp);
        s.vx *= dmp;
        s.vy *= dmp;
        s.dx += s.vx * stp;
        s.dy += s.vy * stp;
        rem -= stp;
      }
      if (Math.abs(s.dx) < 0.01 && Math.abs(s.dy) < 0.01 && Math.abs(s.vx) < 0.01 && Math.abs(s.vy) < 0.01) {
        s.dx = 0; s.dy = 0; s.vx = 0; s.vy = 0;
      }
    }

    const f = s.fly;
    const bob = _perfLite ? 0 : Math.sin(t / 1000 * 1.1 + s.i * 1.7) * 3;
    const sep = 6 + Math.abs(s.vx) * 0.4;
    const tx = s.dx + f.x * k + s.cx * enter * 700 + tilt.x * s.cx * 14;
    const ty = s.dy + f.y * k + bob + s.cy * enter * 300 + tilt.y * s.cy * 10;
    const tz = s.i * sep + f.z * k - enter * 500;
    const rz = f.rz * (k + enter * 0.6) + s.vx * 0.12;
    const ry = f.ry * (k + enter * 0.4) + s.vx * 0.25;
    const rx = f.rx * (k + enter * 0.4) - s.vy * 0.25;

    sStyle(
      s.el,
      'transform',
      `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,${tz.toFixed(2)}px) rotateZ(${rz.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateX(${rx.toFixed(3)}deg)`
    );
    sStyle(s.el, 'opacity', clamp(ie * 1.2 * (1.1 - ps * 0.9), 0, 1).toFixed(4));

    const hot = Boolean(s.hover || s.drag);
    if (hot !== s.hotClass) {
      s.hotClass = hot;
      s.el.classList.toggle('is-hot', hot);
    }
    if (hot && s.fx) {
      const gx = ((mouse.x - BR_L - s.px) * 0.14).toFixed(1);
      const gy = ((mouse.y - BR_T - s.py) * 0.14).toFixed(1);
      if (s.lastLX !== gx) { s.lastLX = gx; s.fx.style.setProperty('--gx', gx + 'px'); }
      if (s.lastLY !== gy) { s.lastLY = gy; s.fx.style.setProperty('--gy', gy + 'px'); }
    }
  }

  const cp = clamp(p * 1.4, 0, 1);
  sStyle(heroCopy, 'transform', `translate3d(${(-cp * 120).toFixed(2)}px,${(-cp * 40).toFixed(2)}px,${(40 + cp * 90).toFixed(2)}px)`);
  sStyle(heroCopy, 'opacity', (1 - cp).toFixed(4));
}
addFrameTask(heroLoop);

/* ---------- nav: hide on scroll down (>300px), track active section & temporary inquiry mailto fallback ---------- */
(function nav() {
  const navEl = $('#nav');
  const links = $$('.links a');
  const mobLinks = $$('#mobileNav a.mob-link');
  const toggleBtn = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (!document.getElementById('contact') && CONFIG.contactEmail) {
    const mailHref = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent('Project Inquiry — Santosh Barkade')}&body=${encodeURIComponent('Hi Santosh,\n\nI visited your portfolio and would like to discuss a project.')}`;
    $$('a[href="#contact"]').forEach(a => {
      a.setAttribute('href', mailHref);
      a.dataset.tempContact = 'mailto';
      if (!a.getAttribute('title')) a.setAttribute('title', `Email ${CONFIG.contactEmail}`);
    });
  }
  const secs = ['hero', 'stats', 'projects', 'about', 'services', 'skills', 'contact']
    .map(id => ({ id, el: document.getElementById(id), top: 0 }))
    .filter(s => s.el);

  let menuOpen = false;
  function setMenu(open, restoreFocus) {
    if (!toggleBtn || !mobileNav || open === menuOpen) return;
    menuOpen = open;
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (open) {
      navEl.classList.remove('hide');
      mobileNav.hidden = false;
      requestAnimationFrame(() => mobileNav.classList.add('is-open'));
    } else {
      mobileNav.classList.remove('is-open');
      addTimer(() => { if (!menuOpen) mobileNav.hidden = true; }, reduce ? 0 : 210);
      if (restoreFocus) toggleBtn.focus();
    }
  }

  if (toggleBtn && mobileNav) {
    toggleBtn.addEventListener('click', e => {
      e.stopPropagation();
      setMenu(!menuOpen, false);
    });
    document.addEventListener('click', e => {
      if (menuOpen && !navEl.contains(e.target)) setMenu(false, false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menuOpen) setMenu(false, true);
    });
    mobileNav.addEventListener('click', e => {
      if (e.target.closest('a')) setMenu(false, false);
    });
    onRealResize(() => { if (VW >= 768 && menuOpen) setMenu(false, false); });
  }

  function measure() {
    for (const s of secs) s.top = s.el.getBoundingClientRect().top + SCROLL_Y;
  }
  onMeasure(measure);

  let ly = SCROLL_Y;
  let hidden = false;
  let curId = null;

  addFrameTask(() => {
    const y = SCROLL_Y;
    if (y === ly) return;
    const h = !menuOpen && y > ly && y > 300;
    ly = y;
    if (h !== hidden) { hidden = h; navEl.classList.toggle('hide', h); }
    let cur = '';
    for (const s of secs) if (s.top - y < VH * 0.4) cur = s.id;
    if (cur !== curId) {
      curId = cur;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
      mobLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
    }
  });

  [...links, ...mobLinks].forEach(a => {
    const href = a.getAttribute('href');
    if (href !== '#about' && href !== '#projects') return;
    a.addEventListener('click', e => {
      if (href === '#about') {
        const abEl = document.getElementById('about');
        if (!abEl || VW < 1121 || reduce) return;
        e.preventDefault();
        const top = abEl.getBoundingClientRect().top + SCROLL_Y + Math.max(0, Math.round((abEl.offsetHeight - VH) * 0.90));
        window.scrollTo({ top, behavior: 'smooth' });
      } else if (href === '#projects') {
        const prEl = document.getElementById('projects');
        if (!prEl || reduce) return;
        e.preventDefault();
        const frac = VW >= 641 ? 0.24 : 0.16;
        const top = prEl.getBoundingClientRect().top + SCROLL_Y + Math.max(0, Math.round((prEl.offsetHeight - VH) * frac));
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();

/* ---------- stats: quartic count-up + pointer spotlight follow ---------- */
const _countRafs = new Set();
const countIO = new IntersectionObserver(es => {
  for (const e of es) {
    if (!e.isIntersecting) continue;
    countIO.unobserve(e.target);
    const el = e.target;
    const to = +el.dataset.count;
    const pad = +(el.dataset.pad || 0);
    if (reduce) {
      el.textContent = formatStat(to, pad);
      continue;
    }
    const t0 = performance.now();
    const dur = 1800;
    let rafId = 0;
    const stepCount = t => {
      _countRafs.delete(rafId);
      const p = clamp((t - t0) / dur, 0, 1);
      const val = Math.round(to * (1 - Math.pow(1 - p, 4)));
      el.textContent = formatStat(val, pad);
      if (p < 1) {
        rafId = requestAnimationFrame(stepCount);
        _countRafs.add(rafId);
      }
    };
    rafId = requestAnimationFrame(stepCount);
    _countRafs.add(rafId);
  }
}, { threshold: 0.6 });
$$('[data-count]').forEach(el => countIO.observe(el));
onCleanup(() => {
  countIO.disconnect();
  for (const id of _countRafs) cancelAnimationFrame(id);
  _countRafs.clear();
});

if (finePointer && !reduce) {
  const spotTargets = [];
  addFrameTask(() => {
    for (let i = 0; i < spotTargets.length; i++) {
      const st = spotTargets[i];
      if (!st.dirty) continue;
      st.dirty = false;
      st.el.style.setProperty('--mx', st.x + 'px');
      st.el.style.setProperty('--my', st.y + 'px');
    }
  });
  function initSpotlight(p) {
    const st = { el: p, l: 0, td: 0, x: 0, y: 0, dirty: false };
    const rect = () => {
      const r = p.getBoundingClientRect();
      st.l = r.left;
      st.td = r.top + SCROLL_Y;
    };
    spotTargets.push(st);
    p.addEventListener('pointerenter', rect, { passive: true });
    p.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const nx = Math.round(e.clientX - st.l);
      const ny = Math.round(e.clientY - (st.td - SCROLL_Y));
      if (nx !== st.x || ny !== st.y) { st.x = nx; st.y = ny; st.dirty = true; }
    }, { passive: true });
    onMeasure(rect);
  }
  $$('.stat-panel').forEach(initSpotlight);
}

/* ---------- projects (section 03): 3D spline rail -> Bezier flyout -> 2x2 grid + detail view ---------- */
function initProjects() {
  const sec = $('#projects');
  const world = $('#pWorld');
  const scene = $('#pScene');
  const prog = $('#pProg');
  const items = CONFIG.projects || [];
  if (!sec || !world || !scene || !items.length) return;

  const detail = $('#pDetail');
  const backdrop = $('#pdBackdrop');
  const closeBtn = $('#pdClose');
  const pdIndex = $('#pdIndex');
  const pdCat = $('#pdCat');
  const pdPos = $('#pdPos');
  const pdTitle = $('#pdTitle');
  const pdSummary = $('#pdSummary');
  const pdStage = $('#pdStage');
  const pdImg = $('#pdImg');
  const pdDemo = $('#pdDemo');
  const pdGallery = $('#pdGallery');
  const pdMain = $('#pdMain');
  const pdSide = $('#pdSide');
  const pdScroll = $('.pd-scroll');
  const headEl = sec.querySelector('.p-head');
  const progWrap = sec.querySelector('.p-progress');
  const navEl = $('#nav');
  const mainEl = $('#main');
  const modalSavedTab = [];
  const onDetailFocusIn = e => {
    if (!detailOpen || !detail || detail.hidden) return;
    if (!detail.contains(e.target)) {
      e.stopPropagation();
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
  };
  const lockBackgroundModal = () => {
    modalSavedTab.length = 0;
    document.querySelectorAll('#nav a, #nav button, #nav [tabindex], #main a, #main button, #main [tabindex]').forEach(el => {
      modalSavedTab.push([el, el.getAttribute('tabindex')]);
      el.setAttribute('tabindex', '-1');
    });
    if (navEl) navEl.setAttribute('aria-hidden', 'true');
    if (mainEl) mainEl.setAttribute('aria-hidden', 'true');
    document.addEventListener('focusin', onDetailFocusIn, true);
  };
  const restoreBackgroundModal = () => {
    document.removeEventListener('focusin', onDetailFocusIn, true);
    for (let i = 0; i < modalSavedTab.length; i++) {
      const [el, prevTab] = modalSavedTab[i];
      if (prevTab === null) el.removeAttribute('tabindex');
      else el.setAttribute('tabindex', prevTab);
    }
    modalSavedTab.length = 0;
    if (navEl) navEl.removeAttribute('aria-hidden');
    if (mainEl) mainEl.removeAttribute('aria-hidden');
  };

  const FOV = 42;
  const CAM_Z = 9;
  const CARD_W = 3.25;
  const SPACING = 0.19;
  const RAIL_SPAN = 1.65;
  const FLY_SPAN = 0.42;
  const HOLD = 0.16;
  const AR = 16 / 9;
  let activeCardW = CARD_W;
  let railYShift = 0;
  const RAIL = [
    [0, 3, -60], [-10, 2, -34], [-12, 0.5, -14], [-7, -0.4, -1],
    [0, -0.8, 3.2], [7, -0.4, -1], [12, 0.6, -12], [9, 1.6, -26], [2, 2.2, -34],
  ];
  const RAIL_M = [
    [0, 3, -50], [-4, 1.5, -26], [-3.5, 0, -8], [0, -0.6, 2.5],
    [3.5, 0, -8], [4, 1.5, -24], [1, 2.4, -32],
  ];
  const N = items.length;
  const DX = RAIL_SPAN + FLY_SPAN + (N - 1) * SPACING + HOLD;
  const sat = x => Math.max(0, Math.min(1, x));
  const ease = e => {
    const u = sat(e);
    const c = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    return c + 0.042 * Math.sin(Math.PI * u) * u * u * u;
  };

  /* centripetal Catmull-Rom through the rail points, resampled uniformly by arc length */
  function crPoint(P, t) {
    const L = P.length;
    const p = (L - 1) * t;
    let i = Math.floor(p);
    let w = p - i;
    if (w === 0 && i === L - 1) { i = L - 2; w = 1; }
    const p0 = i === 0 ? P[0].map((v, k) => 2 * v - P[1][k]) : P[i - 1];
    const p1 = P[i];
    const p2 = P[i + 1];
    const p3 = i + 2 < L ? P[i + 2] : P[L - 1].map((v, k) => 2 * v - P[L - 2][k]);
    const d = (a, b) => Math.pow(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), 0.5);
    let d0 = d(p0, p1);
    let d1 = d(p1, p2);
    let d2 = d(p2, p3);
    if (d1 < 1e-4) d1 = 1;
    if (d0 < 1e-4) d0 = d1;
    if (d2 < 1e-4) d2 = d1;
    return p1.map((_, k) => {
      const x0 = p0[k], x1 = p1[k], x2 = p2[k], x3 = p3[k];
      const t1 = ((x1 - x0) / d0 - (x2 - x0) / (d0 + d1) + (x2 - x1) / d1) * d1;
      const t2 = ((x2 - x1) / d1 - (x3 - x1) / (d1 + d2) + (x3 - x2) / d2) * d1;
      return x1 + t1 * w + (-3 * x1 + 3 * x2 - 2 * t1 - t2) * w * w + (2 * x1 - 2 * x2 + t1 + t2) * w * w * w;
    });
  }

  let pts = [];
  let tans = [];
  function buildRail() {
    const R = (VW <= 768 ? RAIL_M : RAIL).map(pt => [pt[0], pt[1] + railYShift, pt[2]]);
    const S = 1200;
    const raw = [];
    const cum = [0];
    for (let i = 0; i <= S; i++) raw.push(crPoint(R, i / S));
    for (let i = 1; i <= S; i++) {
      cum[i] = cum[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1], raw[i][2] - raw[i - 1][2]);
    }
    const tot = cum[S];
    pts = [];
    tans = [];
    let j = 0;
    for (let i = 0; i <= 400; i++) {
      const target = tot * i / 400;
      while (j < S - 1 && cum[j + 1] < target) j++;
      const f = (target - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
      pts.push(raw[j].map((v, k) => v + (raw[j + 1][k] - v) * f));
    }
    for (let i = 0; i <= 400; i++) {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(400, i + 1)];
      const vx = b[0] - a[0], vy = b[1] - a[1], vz = b[2] - a[2];
      const l = Math.hypot(vx, vy, vz) || 1;
      tans.push([vx / l, vy / l, vz / l]);
    }
  }

  function railAt(u) {
    const r = sat(u) * 400;
    const i = Math.min(Math.floor(r), 399);
    const f = r - i;
    const A = pts[i], B = pts[i + 1], T = tans[i], U = tans[i + 1];
    const tx = T[0] + (U[0] - T[0]) * f;
    const ty = T[1] + (U[1] - T[1]) * f;
    const tz = T[2] + (U[2] - T[2]) * f;
    const l = Math.hypot(tx, ty, tz) || 1;
    return {
      p: [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, A[2] + (B[2] - A[2]) * f],
      t: [tx / l, ty / l, tz / l],
    };
  }

  const qFromBasis = (X, Y, Z) => {
    const m00 = X[0], m01 = Y[0], m02 = Z[0];
    const m10 = X[1], m11 = Y[1], m12 = Z[1];
    const m20 = X[2], m21 = Y[2], m22 = Z[2];
    const tr = m00 + m11 + m22;
    let x, y, z, w;
    if (tr > 0) {
      const s = Math.sqrt(tr + 1) * 2;
      w = s / 4; x = (m21 - m12) / s; y = (m02 - m20) / s; z = (m10 - m01) / s;
    } else if (m00 > m11 && m00 > m22) {
      const s = Math.sqrt(1 + m00 - m11 - m22) * 2;
      w = (m21 - m12) / s; x = s / 4; y = (m01 + m10) / s; z = (m02 + m20) / s;
    } else if (m11 > m22) {
      const s = Math.sqrt(1 + m11 - m00 - m22) * 2;
      w = (m02 - m20) / s; x = (m01 + m10) / s; y = s / 4; z = (m12 + m21) / s;
    } else {
      const s = Math.sqrt(1 + m22 - m00 - m11) * 2;
      w = (m10 - m01) / s; x = (m02 + m20) / s; y = (m12 + m21) / s; z = s / 4;
    }
    return [x, y, z, w];
  };
  const qSlerpI = (q, t) => {
    let [x, y, z, w] = q;
    if (w < 0) { x = -x; y = -y; z = -z; w = -w; }
    const th = Math.acos(Math.min(1, w));
    const s = Math.sin(th);
    if (s < 1e-5) return [x, y, z, w];
    const a = Math.sin((1 - t) * th) / s;
    const b = Math.sin(t * th) / s;
    return [x * a, y * a, z * a, w * a + b];
  };
  const qMul = (a, b) => [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
    a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
    a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
  ];
  const qCols = q => {
    const [x, y, z, w] = q;
    const x2 = x + x, y2 = y + y, z2 = z + z;
    return [
      [1 - (y * y2 + z * z2), x * y2 + w * z2, x * z2 - w * y2],
      [x * y2 - w * z2, 1 - (x * x2 + z * z2), y * z2 + w * x2],
      [x * z2 + w * y2, y * z2 - w * x2, 1 - (x * x2 + y * y2)],
    ];
  };

  let detailOpen = false;
  let closeTimer = 0;
  let lastFocus = null;
  let activeGalBtns = [];
  let demoTimerId = 0;
  let demoSession = null;

  function clearDemoTimer() {
    if (demoTimerId) {
      clearInterval(demoTimerId);
      demoTimerId = 0;
    }
  }

  function makeEl(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderDemoHeader(parent, cfg) {
    const top = makeEl('div', 'qd-top');
    const brand = makeEl('div', 'qd-brand');
    brand.append(
      makeEl('span', 'qd-mark', 'QUBIT'),
      makeEl('span', 'qd-badge', cfg.badge || 'Interactive Demo')
    );
    const tag = makeEl('span', 'qd-tag', 'Sample preview • Local only');
    top.append(brand, tag);
    parent.appendChild(top);
  }

  function renderDemoIntro(cfg, autoFocusBtn) {
    if (!pdDemo) return;
    clearDemoTimer();
    const qs = cfg.questions || [];
    const roundSeconds = cfg.roundSeconds || 15;
    demoSession = { mode: 'intro', qIdx: 0, score: 0, secsLeft: roundSeconds, answered: false, outcomes: [] };
    pdDemo.innerHTML = '';
    renderDemoHeader(pdDemo, cfg);

    const body = makeEl('div', 'qd-intro-body');
    body.append(
      makeEl('h4', 'qd-intro-h', cfg.title || 'Sample Live Quiz Preview'),
      makeEl('p', 'qd-intro-p', cfg.instruction || '')
    );
    const specs = makeEl('div', 'qd-specs');
    specs.append(
      makeEl('span', 'qd-spec', `${qs.length} Sample Questions`),
      makeEl('span', 'qd-spec', `${roundSeconds}s Round Timer`),
      makeEl('span', 'qd-spec', 'Instant Feedback')
    );
    body.appendChild(specs);

    const foot = makeEl('div', 'qd-foot');
    const startBtn = makeEl('button', 'qd-btn glass-sapphire', 'Start Demo');
    startBtn.type = 'button';
    startBtn.id = 'qdStart';
    startBtn.addEventListener('click', () => startDemoRound(cfg, 0, true));
    foot.appendChild(startBtn);

    pdDemo.append(body, foot);
    if (autoFocusBtn) startBtn.focus();
  }

  function startDemoRound(cfg, qIdx, moveFocus) {
    if (!pdDemo) return;
    clearDemoTimer();
    const qs = cfg.questions || [];
    const q = qs[qIdx];
    if (!q) {
      renderDemoResults(cfg, moveFocus);
      return;
    }
    const roundSeconds = cfg.roundSeconds || 15;
    if (!demoSession || demoSession.mode === 'intro' || demoSession.mode === 'result') {
      demoSession = { mode: 'round', qIdx, score: 0, secsLeft: roundSeconds, answered: false, outcomes: [] };
    } else {
      demoSession.mode = 'round';
      demoSession.qIdx = qIdx;
      demoSession.secsLeft = roundSeconds;
      demoSession.answered = false;
    }

    pdDemo.innerHTML = '';
    renderDemoHeader(pdDemo, cfg);

    const meta = makeEl('div', 'qd-meta-bar');
    const progWrapEl = makeEl('div', 'qd-prog-wrap');
    progWrapEl.appendChild(makeEl('span', 'qd-qcount', `Question ${qIdx + 1} of ${qs.length}`));
    const segs = makeEl('div', 'qd-segs');
    qs.forEach((_, idx) => {
      const seg = makeEl('span', 'qd-seg' + (idx < qIdx ? ' done' : idx === qIdx ? ' cur' : ''));
      segs.appendChild(seg);
    });
    progWrapEl.appendChild(segs);

    const statsWrap = makeEl('div', 'qd-stats');
    const scorePill = makeEl('span', 'qd-score-pill', `Score: ${demoSession.score} / ${qs.length}`);
    const timerEl = makeEl('span', 'qd-timer', `${roundSeconds}s`);
    timerEl.setAttribute('aria-label', `${roundSeconds} seconds remaining`);
    statsWrap.append(scorePill, timerEl);
    meta.append(progWrapEl, statsWrap);

    const tbar = makeEl('div', 'qd-tbar');
    const tfill = document.createElement('i');
    tbar.appendChild(tfill);

    const roundEl = makeEl('div', 'qd-round' + (reduce ? '' : ' is-entering'));
    roundEl.append(
      makeEl('span', 'qd-topic', q.topic),
      makeEl('h4', 'qd-q', q.prompt)
    );

    const optsWrap = makeEl('div', 'qd-opts');
    const optBtns = [];
    const letters = ['A', 'B', 'C', 'D'];
    const fbSlot = document.createElement('div');

    const resolveChoice = (pickIdx, timedOut) => {
      if (!demoSession || demoSession.answered || demoSession.mode !== 'round') return;
      demoSession.answered = true;
      clearDemoTimer();

      const ok = !timedOut && pickIdx === q.correctIndex;
      if (ok) demoSession.score += 1;
      demoSession.outcomes.push({ topic: q.topic, ok });
      scorePill.textContent = `Score: ${demoSession.score} / ${qs.length}`;

      optBtns.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correctIndex) btn.classList.add('is-correct');
        else if (idx === pickIdx) btn.classList.add('is-wrong');
        else btn.classList.add('is-dim');
      });

      const fb = makeEl('div', 'qd-fb ' + (ok ? 'ok' : 'no'));
      const fbText = makeEl('div', 'qd-fb-text');
      const stateTxt = ok ? 'Correct answer' : timedOut ? 'Time expired' : 'Incorrect selection';
      fbText.append(
        makeEl('span', 'qd-fb-state', stateTxt),
        makeEl('span', 'qd-fb-note', q.note)
      );

      const hasMore = qIdx + 1 < qs.length;
      const nextBtn = makeEl('button', 'qd-btn glass-sapphire', hasMore ? 'Next Question →' : 'View Results →');
      nextBtn.type = 'button';
      nextBtn.id = 'qdNext';
      nextBtn.addEventListener('click', () => {
        if (hasMore) startDemoRound(cfg, qIdx + 1, true);
        else renderDemoResults(cfg, true);
      });
      fb.append(fbText, nextBtn);
      fbSlot.replaceChildren(fb);
      nextBtn.focus();
    };

    (q.options || []).forEach((label, idx) => {
      const btn = makeEl('button', 'qd-opt');
      btn.type = 'button';
      btn.append(makeEl('span', 'qd-opt-key', letters[idx] || String(idx + 1)), makeEl('span', '', label));
      btn.addEventListener('click', () => resolveChoice(idx, false));
      optsWrap.appendChild(btn);
      optBtns.push(btn);
    });

    roundEl.append(optsWrap, fbSlot);
    pdDemo.append(meta, tbar, roundEl);

    if (!reduce) {
      requestAnimationFrame(() => roundEl.classList.remove('is-entering'));
    }

    const tStart = performance.now();
    demoTimerId = setInterval(() => {
      if (!detailOpen || !demoSession || demoSession.answered) {
        clearDemoTimer();
        return;
      }
      const elapsed = (performance.now() - tStart) / 1000;
      const rem = Math.max(0, roundSeconds - elapsed);
      const secs = Math.ceil(rem);
      demoSession.secsLeft = secs;
      timerEl.textContent = `${secs}s`;
      timerEl.classList.toggle('warn', secs <= 5);
      tfill.style.width = `${((rem / roundSeconds) * 100).toFixed(1)}%`;
      if (rem <= 0) resolveChoice(-1, true);
    }, 200);

    if (moveFocus && optBtns[0]) optBtns[0].focus();
  }

  function renderDemoResults(cfg, moveFocus) {
    if (!pdDemo) return;
    clearDemoTimer();
    const qs = cfg.questions || [];
    const total = qs.length;
    const score = demoSession ? demoSession.score : 0;
    const outcomes = demoSession ? demoSession.outcomes : [];
    demoSession = { mode: 'result', qIdx: total, score, secsLeft: 0, answered: true, outcomes };

    pdDemo.innerHTML = '';
    renderDemoHeader(pdDemo, cfg);

    const res = makeEl('div', 'qd-res');
    res.appendChild(makeEl('span', 'qd-topic', 'Sample Demo Complete'));

    const row = makeEl('div', 'qd-res-row');
    const numEl = makeEl('div', 'qd-res-num');
    const boldScore = document.createElement('b');
    boldScore.textContent = String(score);
    numEl.append(boldScore, document.createTextNode(` / ${total}`));

    const summaryMsg =
      score === total
        ? 'Perfect score across all sample prompts.'
        : score >= Math.ceil(total / 2)
          ? 'Solid round — most sample answers matched cleanly.'
          : 'Sample round finished — replay anytime to test another run.';
    row.append(numEl, makeEl('p', 'qd-res-msg', summaryMsg));
    res.appendChild(row);

    const chips = makeEl('div', 'qd-res-chips');
    outcomes.forEach((o, i) => {
      chips.appendChild(makeEl('span', 'qd-res-chip ' + (o.ok ? 'ok' : 'no'), `Q${i + 1} · ${o.topic} ${o.ok ? '✓' : '×'}`));
    });
    res.appendChild(chips);

    const foot = makeEl('div', 'qd-foot');
    const replayBtn = makeEl('button', 'qd-btn glass-sapphire', 'Play Again');
    replayBtn.type = 'button';
    replayBtn.id = 'qdReplay';
    replayBtn.addEventListener('click', () => {
      demoSession = null;
      startDemoRound(cfg, 0, true);
    });
    const resetIntroBtn = makeEl('button', 'pd-gal-btn', 'Demo Overview');
    resetIntroBtn.type = 'button';
    resetIntroBtn.addEventListener('click', () => renderDemoIntro(cfg, true));
    foot.append(replayBtn, resetIntroBtn);
    res.appendChild(foot);

    pdDemo.appendChild(res);
    if (moveFocus) replayBtn.focus();
  }

  function setGalleryIndex(project, idx) {
    const entry = project.gallery[idx] || project.gallery[0];
    if (!entry) return;
    activeGalBtns.forEach((b, i) => b.setAttribute('aria-selected', i === idx ? 'true' : 'false'));
    if (entry.type === 'quiz-demo' && project.interactiveDemo && pdDemo && pdStage) {
      pdStage.classList.add('pd-stage--demo');
      pdImg.hidden = true;
      pdImg.removeAttribute('src');
      pdImg.alt = '';
      pdDemo.hidden = false;
      renderDemoIntro(project.interactiveDemo, false);
      return;
    }
    clearDemoTimer();
    demoSession = null;
    if (pdStage) pdStage.classList.remove('pd-stage--demo');
    if (pdDemo) {
      pdDemo.hidden = true;
      pdDemo.innerHTML = '';
    }
    pdImg.hidden = false;
    pdImg.src = entry.src;
    pdImg.alt = entry.alt || project.coverAlt;
    pdImg.style.objectPosition = entry.objectPosition || project.objectPosition || '50% 50%';
  }

  function openDetail(project, triggerEl) {
    if (!detail || detailOpen) return;
    clearTimeout(closeTimer);
    detailOpen = true;
    lastFocus = triggerEl || document.activeElement;
    cards.forEach(c => {
      c.hv = 0; c.trx = 0; c.try = 0; c.tpx = 0; c.tpy = 0; c.rect = null; c.lxDirty = false;
    });
    dirtyCards = true;

    /* Batch geometric reads before DOM mutations to avoid forced synchronous reflow */
    const trRect = triggerEl && !reduce ? triggerEl.getBoundingClientRect() : null;
    const sbw = Math.max(0, innerWidth - document.documentElement.clientWidth);

    if (trRect) {
      const ox = clamp((trRect.left + trRect.width / 2 - VW / 2) * 0.14, -72, 72);
      const oy = clamp((trRect.top + trRect.height / 2 - VH / 2) * 0.14, -72, 72);
      detail.style.setProperty('--ox', ox.toFixed(1) + 'px');
      detail.style.setProperty('--oy', oy.toFixed(1) + 'px');
    } else {
      detail.style.setProperty('--ox', '0px');
      detail.style.setProperty('--oy', '0px');
    }

    pdIndex.textContent = project.index;
    pdCat.textContent = project.cat;
    pdPos.textContent = project.positioning;
    pdTitle.textContent = project.title;
    pdSummary.textContent = project.summary;

    pdGallery.textContent = '';
    activeGalBtns = [];
    if (project.gallery && project.gallery.length > 1) {
      pdGallery.hidden = false;
      const galFrag = document.createDocumentFragment();
      project.gallery.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pd-gal-btn';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        btn.textContent = item.label;
        btn.addEventListener('click', () => setGalleryIndex(project, idx));
        galFrag.appendChild(btn);
        activeGalBtns.push(btn);
      });
      pdGallery.appendChild(galFrag);
    } else {
      pdGallery.hidden = true;
    }
    setGalleryIndex(project, 0);

    const mainFrag = document.createDocumentFragment();
    const sideFrag = document.createDocumentFragment();
    const renderBlock = block => {
      const box = document.createElement('section');
      box.className = 'pd-card' + (block.roleHighlight ? ' pd-role' : '');
      const h = document.createElement('h3');
      h.className = 'pd-card-h';
      h.textContent = block.heading;
      box.appendChild(h);
      if (block.type === 'list' && Array.isArray(block.items)) {
        const ul = document.createElement('ul');
        ul.className = 'pd-list';
        block.items.forEach(txt => {
          const li = document.createElement('li');
          li.textContent = txt;
          ul.appendChild(li);
        });
        box.appendChild(ul);
      } else {
        const p = document.createElement('p');
        p.textContent = block.body;
        box.appendChild(p);
      }
      return box;
    };
    (project.detailBlocks || []).forEach(block => {
      (block.inSide ? sideFrag : mainFrag).appendChild(renderBlock(block));
    });

    if (Array.isArray(project.stack) && project.stack.length) {
      const stackBox = document.createElement('section');
      stackBox.className = 'pd-card';
      const sh = document.createElement('h3');
      sh.className = 'pd-card-h';
      sh.textContent = project.sideHeading || 'Technical stack';
      stackBox.appendChild(sh);
      const pills = document.createElement('div');
      pills.className = 'pd-stack';
      project.stack.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'glass-chip';
        span.textContent = tech;
        pills.appendChild(span);
      });
      stackBox.appendChild(pills);
      sideFrag.appendChild(stackBox);
    }

    const linkBox = document.createElement('section');
    linkBox.className = 'pd-card';
    const lh = document.createElement('h3');
    lh.className = 'pd-card-h';
    lh.textContent = 'Links';
    linkBox.appendChild(lh);
    const act = document.createElement('div');
    act.className = 'pd-actions';
    if (project.liveUrl) {
      const liveA = document.createElement('a');
      liveA.href = project.liveUrl;
      liveA.target = '_blank';
      liveA.rel = 'noopener noreferrer';
      liveA.className = 'glow-btn';
      liveA.innerHTML =
        '<span class="gb-txt">View Live Project</span>'
        + '<span class="gb-ar" aria-hidden="true">'
        + '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'
        + '<path d="M4 12h15M13 6l6 6-6 6"/></svg></span>';
      act.appendChild(liveA);
    }
    if (project.repoUrl) {
      const repoA = document.createElement('a');
      repoA.href = project.repoUrl;
      repoA.target = '_blank';
      repoA.rel = 'noopener noreferrer';
      repoA.className = 'btn-ghost glass';
      repoA.textContent = 'GitHub Repository ↗';
      act.appendChild(repoA);
    }
    linkBox.appendChild(act);
    sideFrag.appendChild(linkBox);
    pdMain.replaceChildren(mainFrag);
    pdSide.replaceChildren(sideFrag);

    if (sbw > 0) {
      document.body.style.paddingRight = sbw + 'px';
      if (navEl) navEl.style.paddingRight = sbw + 'px';
    }
    document.body.classList.add('modal-open');
    lockBackgroundModal();

    detail.hidden = false;
    detail.classList.remove('is-closing');
    if (reduce) {
      detail.classList.add('is-open');
      closeBtn.focus({ preventScroll: true });
    } else {
      requestAnimationFrame(() => {
        detail.classList.add('is-open');
        closeBtn.focus({ preventScroll: true });
      });
    }
  }

  function closeDetail() {
    if (!detail || !detailOpen) return;
    detailOpen = false;
    clearDemoTimer();
    demoSession = null;
    detail.classList.remove('is-open');
    detail.classList.add('is-closing');
    clearTimeout(closeTimer);
    closeTimer = addTimer(() => {
      if (pdScroll) pdScroll.scrollTop = 0;
      detail.hidden = true;
      detail.classList.remove('is-closing');
      if (pdStage) pdStage.classList.remove('pd-stage--demo');
      if (pdDemo) { pdDemo.hidden = true; pdDemo.innerHTML = ''; }
      if (pdImg) pdImg.hidden = false;
      document.body.classList.remove('modal-open');
      document.body.style.paddingRight = '';
      if (navEl) navEl.style.paddingRight = '';
      restoreBackgroundModal();
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus({ preventScroll: true });
      }
      lastFocus = null;
      kickFrame();
    }, reduce ? 16 : 240);
  }

  if (closeBtn) closeBtn.addEventListener('click', closeDetail);
  if (backdrop) backdrop.addEventListener('click', closeDetail);
  const onDetailKey = e => {
    if (!detailOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDetail();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = [...detail.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
        .filter(el => !el.closest('[hidden]'));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  document.addEventListener('keydown', onDetailKey);
  onCleanup(() => {
    clearDemoTimer();
    clearTimeout(closeTimer);
    document.removeEventListener('keydown', onDetailKey);
    document.removeEventListener('focusin', onDetailFocusIn, true);
  });

  const ensureCardMask = c => {
    if (c.maskLoaded) return;
    const m = c.face && c.face.querySelector('.mask-img');
    if (m && m.dataset.mask) {
      c.maskLoaded = true;
      m.src = m.dataset.mask;
      if (typeof m.decode === 'function') m.decode().catch(() => {});
    }
  };

  const ensureCardShot = c => {
    if (!finePointer || c.shotLoading || !c.thumb) return;
    const ds = c.thumb.dataset.src;
    if (!ds) return;
    c.shotLoading = true;
    const done = () => { c.el.classList.add('shot-ready'); };
    if (c.thumb.getAttribute('src') === ds && c.thumb.complete && c.thumb.naturalWidth > 0) {
      done();
      return;
    }
    const revealShot = () => {
      if (typeof c.thumb.decode === 'function') c.thumb.decode().then(done, done);
      else done();
    };
    c.thumb.addEventListener('load', revealShot, { once: true });
    c.thumb.src = ds;
    if (c.thumb.complete && c.thumb.naturalWidth > 0) revealShot();
  };

  const makeFace = (p, isBack) => {
    if (isBack) {
      return `<div class="face back" aria-hidden="true">`
        + `<div class="back-mark"><span class="back-idx">${p.index}</span><span class="back-ttl">${p.title}</span></div>`
        + `</div>`;
    }
    return `<div class="face">`
      + `<div class="id-mask" aria-hidden="true">`
      + `<img class="mask-img" data-mask="${p.maskImg || p.cover}" alt="" width="1024" height="576" decoding="async" style="object-position:${p.maskPos || '50% 50%'}">`
      + `<div class="mask-vignette"></div>`
      + `</div>`
      + (finePointer
        ? `<div class="shot-layer" aria-hidden="true">`
          + `<img class="thumb" data-src="${p.cover}" alt="${p.coverAlt}" width="1440" height="810" decoding="async" style="object-position:${p.objectPosition || '50% 50%'}">`
          + `<div class="shot-scrim"></div>`
          + `</div>`
        : '')
      + `<div class="shine" aria-hidden="true"></div><div class="sweep" aria-hidden="true"></div>`
      + `<span class="cat glass-chip"><i class="ci" aria-hidden="true">${p.index}</i>${p.cat}</span>`
      + `<span class="play glass-chip" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span>`
      + `<div class="card-bottom">`
      + (p.cardMeta ? `<span class="card-meta">${p.cardMeta}</span>` : '')
      + (p.cardSub ? `<span class="card-sub">${p.cardSub}</span>` : '')
      + `<div class="card-foot"><span class="lbl">${p.title}</span><span class="view-pill" aria-hidden="true">View Project<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></div>`
      + `</div>`
      + `</div>`;
  };

  let dirtyCards = true;
  const cards = items.map((p, i) => {
    const el = document.createElement('div');
    el.className = 'p-card';
    el.dataset.theme = p.theme || 'crimson';
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', reduce ? '0' : '-1');
    el.setAttribute('aria-label', `Open details for ${p.title} — ${p.positioning}`);
    el.innerHTML = makeFace(p, false) + makeFace(p, true);
    if (!reduce) el.style.opacity = '0';
    world.appendChild(el);

    const frontFace = el.querySelector('.face:not(.back)');
    const frontThumb = frontFace ? frontFace.querySelector('.thumb') : null;
    const c = {
      el, p, i, face: frontFace, thumb: frontThumb, shotLoading: false,
      hover: 0, hv: 0, rx: 0, ry: 0, trx: 0, try: 0,
      px: 0, py: 0, tpx: 0, tpy: 0, lx: 50, ly: 35, lxDirty: false,
      rect: null, tabActive: reduce,
    };
    const clearHover = () => {
      c.hv = 0; c.trx = 0; c.try = 0; c.tpx = 0; c.tpy = 0; c.rect = null;
      dirtyCards = true;
    };
    el.addEventListener('pointerenter', e => {
      if (detailOpen || !finePointer || e.pointerType !== 'mouse') return;
      ensureCardShot(c);
      c.rect = el.getBoundingClientRect();
      if (!reduce) { c.hv = 1; dirtyCards = true; }
    });
    el.addEventListener('focusin', () => { ensureCardShot(c); });
    el.addEventListener('pointerleave', clearHover);
    el.addEventListener('pointercancel', clearHover);
    el.addEventListener('pointermove', e => {
      if (detailOpen || !finePointer || e.pointerType !== 'mouse') return;
      if (!reduce && c.rect && c.rect.width > 0 && c.rect.height > 0) {
        const fx = clamp((e.clientX - c.rect.left) / c.rect.width, 0, 1);
        const fy = clamp((e.clientY - c.rect.top) / c.rect.height, 0, 1);
        const nx = fx * 2 - 1;
        const ny = fy * 2 - 1;
        c.trx = -ny * 0.078;
        c.try = nx * 0.096;
        c.tpx = -nx * 7;
        c.tpy = -ny * 5;
        c.lx = +(fx * 100).toFixed(1);
        c.ly = +(fy * 100).toFixed(1);
        c.lxDirty = true;
        dirtyCards = true;
      }
    }, { passive: true });
    el.addEventListener('click', () => {
      if (el.style.pointerEvents === 'none') return;
      openDetail(p, el);
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDetail(p, el);
      }
    });
    return c;
  });

  let K = 100;
  let cells = [];
  let cellH = 1;
  let W0 = 1;
  let H0 = 1;
  let P_TOP = 0;
  let P_H = 0;
  let reduceApplied = false;

  function relayout() {
    /* Batch all layout reads before any style writes (zero forced reflow) */
    const secRect = sec.getBoundingClientRect();
    const secH = sec.offsetHeight;
    const scRect = scene.getBoundingClientRect();
    const headRect = headEl ? headEl.getBoundingClientRect() : null;
    const progRect = progWrap ? progWrap.getBoundingClientRect() : null;

    P_TOP = secRect.top + SCROLL_Y;
    P_H = secH;

    const vw = scRect.width || scene.clientWidth || VW;
    const vh = scRect.height || scene.clientHeight || VH;
    const asp = vw / (vh || 1);
    const d = vh / 2 / Math.tan(FOV / 2 * Math.PI / 180);
    K = d / CAM_Z;
    sStyle(scene, 'perspective', d.toFixed(2) + 'px');
    sStyle(scene, 'perspectiveOrigin', '50% 50%');

    const a = 2 * CAM_Z * Math.tan(FOV / 2 * Math.PI / 180);
    const s = a * asp;
    const headBotPx = headRect ? Math.max(0, headRect.bottom - scRect.top) : vh * 0.24;
    const progTopPx = progRect ? Math.min(vh, progRect.top - scRect.top) : vh * 0.94;
    const isNarrow = vw <= 640;
    const topGapPx = clamp(vh * 0.024, 16, 26);
    const botGapPx = clamp(vh * 0.022, 14, 22);
    const uFrac = clamp((headBotPx + topGapPx) / vh, 0.19, 0.56);
    const botSafeFrac = clamp((vh - progTopPx + botGapPx) / vh, 0.05, 0.14);

    const railScale = clamp((1 - uFrac) / 0.68, 0.72, 1);
    activeCardW = CARD_W * railScale;
    railYShift = -Math.max(0, uFrac - 0.30) * a * 0.62;
    I = activeCardW / AR;
    W0 = activeCardW * K;
    H0 = W0 / AR;
    const rad = clamp(0.056 * H0, 10, 18).toFixed(2) + 'px';
    cards.forEach(c => {
      c.rect = null;
      c.el.style.width = W0.toFixed(2) + 'px';
      c.el.style.height = H0.toFixed(2) + 'px';
      c.el.style.margin = `${(-H0 / 2).toFixed(2)}px 0 0 ${(-W0 / 2).toFixed(2)}px`;
      c.el.style.setProperty('--r', rad);
    });

    /* Balanced structured 2x2 composition on >=641px; crisp centered 1-column stack on <=640px mobile */
    const u = a * uFrac;
    const dd = Math.max(a * 0.28, a - u - a * botSafeFrac);
    if (isNarrow) {
      const cols = 1;
      const rows = N;
      const fY = a * 0.022;
      const availH = Math.max(a * 0.48, dd * 0.96);
      const h = Math.max(0.45, Math.min((availH - fY * (rows - 1)) / rows, (s * 0.86) / AR));
      const m = h * AR;
      const th = rows * h + (rows - 1) * fY;
      const v = a / 2 - u - (dd - th) / 2;
      cellH = h;
      cells = cards.map((_, i) => ({
        x: 0,
        y: v - h / 2 - i * (h + fY),
        z: 0,
        side: i % 2 === 0 ? -1 : 1,
        vert: i === 0 ? 1 : i === N - 1 ? -1 : 0,
        cols,
      }));
    } else {
      const cols = 2;
      const rows = Math.ceil(N / cols);
      const gapBase = Math.min(s, a);
      const fX = gapBase * (vw >= 1200 ? 0.068 : 0.052);
      const fY = gapBase * (vw >= 1200 ? 0.036 : 0.028);
      const availW = s * (vw >= 1280 ? 0.84 : 0.88);
      const availH = Math.max(a * 0.28, dd * 0.96);
      let m = Math.min((availW - fX * (cols - 1)) / cols, ((availH - fY * (rows - 1)) / rows) * AR);
      m = Math.max(m, 0.5) / 1.015;
      const h = m / AR;
      const tw = cols * m + (cols - 1) * fX;
      const th = rows * h + (rows - 1) * fY;
      const v = a / 2 - u - (dd - th) / 2;
      cellH = h;
      cells = cards.map((_, i) => {
        const n = i % cols;
        const r = Math.floor(i / cols);
        return {
          x: -tw / 2 + m / 2 + n * (m + fX),
          y: v - h / 2 - r * (h + fY),
          z: 0,
          side: n === 0 ? -1 : 1,
          vert: r === 0 ? 1 : r === rows - 1 ? -1 : 0,
          cols,
        };
      });
    }
    buildRail();
    dirtyCards = true;
    reduceApplied = false;
    if (reduce) projectsLoop(performance.now());
  }

  function measureSec() {
    P_TOP = sec.getBoundingClientRect().top + SCROLL_Y;
    P_H = sec.offsetHeight;
    dirtyCards = true;
    reduceApplied = false;
  }

  let I = activeCardW / AR;
  const up = [0, 1, 0];
  let E = reduce ? 1 : 0;
  let D = reduce ? 1 : 0;
  let last = performance.now();
  let offscreenHidden = false;

  relayout();
  onRealResize(relayout);
  onMeasure(measureSec);
  const statsEl = $('#stats');
  const maskWarmObserver = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    maskWarmObserver.disconnect();
    cards.forEach((c, idx) => {
      if (idx === 0) ensureCardMask(c);
      else addTimer(() => ensureCardMask(c), idx * 45);
    });
  }, { rootMargin: '120px 0px' });
  maskWarmObserver.observe(statsEl || sec);
  const projWarmObserver = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    projWarmObserver.disconnect();
    cards.forEach(ensureCardMask);
  }, { rootMargin: '120px 0px' });
  projWarmObserver.observe(sec);
  onCleanup(() => { maskWarmObserver.disconnect(); projWarmObserver.disconnect(); });
  addEventListener('load', relayout);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(relayout);
  }
  if (typeof ResizeObserver === 'function') {
    let roRaf = 0;
    const scheduleRelayout = () => {
      if (roRaf) return;
      roRaf = requestAnimationFrame(() => { roRaf = 0; relayout(); });
    };
    const ro = new ResizeObserver(scheduleRelayout);
    if (headEl) ro.observe(headEl);
    ro.observe(scene);
    onCleanup(() => { ro.disconnect(); cancelAnimationFrame(roRaf); });
  }

  /* Scratch arrays to keep projectsLoop zero-allocation per frame */
  const _Wv = [0, 0, 0];
  const _Xv = [0, 0, 0];
  const _pos = [0, 0, 0];

  function projectsLoop(now) {
    if (detailOpen) { last = now; return; }
    const dt = Math.min((now - last) / 1000, 0.05) || 0.016;
    last = now;

    if (reduce) {
      if (reduceApplied) return;
      reduceApplied = true;
      sStyle(prog, 'transform', 'scaleX(1)');
      const sc = (cellH / I).toFixed(5);
      for (const c of cards) {
        const cell = cells[c.i];
        sStyle(
          c.el,
          'transform',
          `matrix3d(${sc},0,0,0,0,${sc},0,0,0,0,${sc},0,${(cell.x * K).toFixed(2)},${(-cell.y * K).toFixed(2)},${(cell.z * K).toFixed(2)},1)`
        );
        sStyle(c.el, 'opacity', '1');
        sStyle(c.el, 'visibility', 'visible');
        sStyle(c.el, 'pointerEvents', 'auto');
        if (!c.tabActive) { c.tabActive = true; c.el.tabIndex = 0; }
      }
      return;
    }

    const rTop = P_TOP - SCROLL_Y;
    const inView = rTop + P_H > -150 && rTop < VH + 150;
    const run = P_H - VH;
    E = run > 0 ? sat(-rTop / run) : 0;

    if (!inView) {
      D = E;
      if (!offscreenHidden) {
        offscreenHidden = true;
        sStyle(prog, 'transform', 'scaleX(' + D.toFixed(4) + ')');
        for (const c of cards) {
          c.hv = 0; c.hover = 0; c.trx = 0; c.try = 0; c.rx = 0; c.ry = 0; c.tpx = 0; c.tpy = 0; c.px = 0; c.py = 0;
          sStyle(c.el, 'visibility', 'hidden');
          sStyle(c.el, 'pointerEvents', 'none');
        }
      }
      return;
    }
    if (offscreenHidden) {
      offscreenHidden = false;
      dirtyCards = true;
    }

    let cardAnimating = dirtyCards || Math.abs(E - D) >= 1e-5;
    if (!cardAnimating) {
      for (let i = 0; i < cards.length; i++) {
        const c = cards[i];
        if (c.lxDirty || Math.abs(c.hv - c.hover) > 5e-4 || Math.abs(c.trx - c.rx) > 5e-4
          || Math.abs(c.try - c.ry) > 5e-4 || Math.abs(c.tpx - c.px) > 1e-2 || Math.abs(c.tpy - c.py) > 1e-2) {
          cardAnimating = true;
          break;
        }
      }
    }
    if (!cardAnimating) return;
    dirtyCards = false;

    D += (E - D) * (1 - Math.exp(-7 * dt));
    if (Math.abs(E - D) < 1e-5) D = E;
    sStyle(prog, 'transform', 'scaleX(' + D.toFixed(4) + ')');

    const hGain = 1 - Math.exp(-11 * dt);
    for (let idx = 0; idx < cards.length; idx++) {
      const c = cards[idx];
      if (c.lxDirty && c.face) {
        c.lxDirty = false;
        c.face.style.setProperty('--lx', c.lx + '%');
        c.face.style.setProperty('--ly', c.ly + '%');
      }

      const pProg = 0.22 + sat(D) * 0.78;
      const rr = pProg * DX - c.i * SPACING;
      const rail = sat(rr / RAIL_SPAN);
      const fly = sat((rr - RAIL_SPAN) / FLY_SPAN);
      const op = rr <= 0 ? 0 : Math.min(1, rr / 0.12);
      const g = railAt(rail);

      let ax = g.t[0], az = g.t[2];
      let l = Math.hypot(ax, az);
      if (l * l < 1e-4) { ax = 1; az = 0; l = 1; }
      ax /= l; az /= l;
      let Wx = -az, Wz = ax;
      if (Wz < 0) { Wx = -Wx; Wz = -Wz; }
      const wl = Math.hypot(Wx, Wz) || 1;
      Wx /= wl; Wz /= wl;
      _Wv[0] = Wx; _Wv[1] = 0; _Wv[2] = Wz;
      _Xv[0] = up[1] * _Wv[2] - up[2] * _Wv[1];
      _Xv[1] = up[2] * _Wv[0] - up[0] * _Wv[2];
      _Xv[2] = up[0] * _Wv[1] - up[1] * _Wv[0];
      const xl = Math.hypot(_Xv[0], _Xv[1], _Xv[2]) || 1;
      _Xv[0] /= xl; _Xv[1] /= xl; _Xv[2] /= xl;

      let q = qFromBasis(_Xv, up, _Wv);
      _pos[0] = g.p[0]; _pos[1] = g.p[1]; _pos[2] = g.p[2];
      let sc = I;

      if (fly > 0) {
        const cell = cells[c.i];
        const t = ease(fly);
        const n = 1 - t;
        const pe = railAt(1).p;
        const fex = cell.x + cell.side * (cellH * AR) * 0.85;
        const fey = cell.y + cell.vert * cellH * 1.45;
        const fez = Math.max(1.1, cell.z + 1.0);
        _pos[0] = n * n * pe[0] + 2 * n * t * fex + t * t * cell.x;
        _pos[1] = n * n * pe[1] + 2 * n * t * fey + t * t * cell.y;
        _pos[2] = n * n * pe[2] + 2 * n * t * fez + t * t * cell.z;
        q = qSlerpI(q, sat(t));
        const ang = Math.sin(Math.PI * sat(t)) * 0.16 * (cell.side || cell.vert || 1);
        q = qMul(q, [0, 0, Math.sin(ang / 2), Math.cos(ang / 2)]);
        sc = I + (cellH - I) * t;
      }

      c.hover += (c.hv - c.hover) * hGain;
      if (Math.abs(c.hv - c.hover) < 0.0005) c.hover = c.hv;
      c.rx += (c.trx - c.rx) * hGain;
      if (Math.abs(c.trx - c.rx) < 0.0004) c.rx = c.trx;
      c.ry += (c.try - c.ry) * hGain;
      if (Math.abs(c.try - c.ry) < 0.0004) c.ry = c.try;
      c.px += (c.tpx - c.px) * hGain;
      if (Math.abs(c.tpx - c.px) < 0.01) c.px = c.tpx;
      c.py += (c.tpy - c.py) * hGain;
      if (Math.abs(c.tpy - c.py) < 0.01) c.py = c.tpy;

      sc *= 1 + c.hover * 0.025;
      if (fly > 0.6 && (c.rx !== 0 || c.ry !== 0)) {
        const w = Math.min(1, (fly - 0.6) / 0.4);
        const ax2 = (c.rx * w) / 2;
        const ay2 = (c.ry * w) / 2;
        q = qMul(q, [Math.sin(ax2), 0, 0, Math.cos(ax2)]);
        q = qMul(q, [0, Math.sin(ay2), 0, Math.cos(ay2)]);
      }

      const rel = sc / I;
      const [X, Y, Z] = qCols(q);
      sStyle(
        c.el,
        'transform',
        `matrix3d(${(X[0] * rel).toFixed(5)},${(-X[1] * rel).toFixed(5)},${(X[2] * rel).toFixed(5)},0,${(-Y[0] * rel).toFixed(5)},${(Y[1] * rel).toFixed(5)},${(-Y[2] * rel).toFixed(5)},0,${(Z[0] * rel).toFixed(5)},${(-Z[1] * rel).toFixed(5)},${(Z[2] * rel).toFixed(5)},0,${(_pos[0] * K).toFixed(2)},${(-_pos[1] * K).toFixed(2)},${(_pos[2] * K).toFixed(2)},1)`
      );
      if (c.thumb) {
        const imgS = 1.005 + c.hover * 0.035;
        sStyle(c.thumb, 'transform', `translate3d(${c.px.toFixed(2)}px,${c.py.toFixed(2)}px,0) scale(${imgS.toFixed(4)})`);
      }
      sStyle(c.el, 'opacity', op.toFixed(4));
      sStyle(c.el, 'visibility', op > 0.001 ? 'visible' : 'hidden');
      const interactive = op > 0.3 && (fly > 0.2 || (rail > 0.3 && rail < 0.95));
      sStyle(c.el, 'pointerEvents', interactive ? 'auto' : 'none');
      if (interactive !== c.tabActive) {
        c.tabActive = interactive;
        c.el.tabIndex = interactive ? 0 : -1;
      }
    }
  }

  if (reduce) projectsLoop(performance.now());
  addFrameTask(projectsLoop);
}

/* ---------- about (section 04): scroll-driven 3D sculpture assembly & restrained layer interactions ---------- */
function initAbout() {
  const sec = $('#about');
  const stage = $('#aboutStage');
  const scul = $('#abSculpture');
  const spine = $('#abSpine');
  const spineTrans = $('#abSpineTrans');
  const pulse = $('#abSpinePulse');
  const pedestal = $('#abPedestal');
  const cred = sec ? sec.querySelector('.ab-cred-bar') : null;
  const copy = sec ? sec.querySelector('.about-copy') : null;
  const layers = sec ? [...sec.querySelectorAll('.ab-layer')] : [];
  if (!sec || !stage || !scul || layers.length !== 3) return;

  const orbBack = scul.querySelector('.ab-orbit-back');
  const orbFg = scul.querySelector('.ab-orbit-fg');
  const halo = scul.querySelector('.ab-halo');
  const layerSys = layers[0];
  const layerApp = layers[1];
  const layerExp = layers[2];
  const sat = v => Math.max(0, Math.min(1, v));
  const ease = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  let AB_TOP = 0;
  let AB_H = 0;
  let desktopRun = VW >= 1121;
  let abVis = false;
  let sp = reduce ? 1 : 0;
  let tgt = reduce ? 1 : 0;
  let lastT = performance.now();
  let dirty = true;
  let activeIdx = -1;

  const ptr = { rx: 0, ry: 0, trx: 0, try: 0, rect: null };

  function measureAbout() {
    AB_TOP = sec.getBoundingClientRect().top + SCROLL_Y;
    AB_H = sec.offsetHeight;
    desktopRun = VW >= 1121 && !reduce;
    dirty = true;
  }
  measureAbout();
  onMeasure(measureAbout);
  onRealResize(measureAbout);

  const abIo = new IntersectionObserver(es => {
    abVis = es[0].isIntersecting;
    if (abVis) { dirty = true; kickFrame(); }
  }, { rootMargin: '140px 0px' });
  abIo.observe(sec);
  const abPredecode = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    abPredecode.disconnect();
    sec.querySelectorAll('img[loading="lazy"]').forEach(img => {
      if (img.loading === 'lazy') img.loading = 'eager';
      if (typeof img.decode === 'function') img.decode().catch(() => {});
    });
  }, { rootMargin: '550px 0px' });
  abPredecode.observe(sec);
  onCleanup(() => { abIo.disconnect(); abPredecode.disconnect(); });

  const setActiveLayer = idx => {
    if (activeIdx === idx) return;
    activeIdx = idx;
    layers.forEach((el, i) => {
      el.classList.toggle('is-active', idx === i);
      el.classList.toggle('is-dim', idx !== -1 && idx !== i);
    });
  };

  layers.forEach((el, i) => {
    el.addEventListener('pointerenter', e => {
      if (!finePointer || e.pointerType !== 'mouse') return;
      setActiveLayer(i);
    });
    el.addEventListener('pointerleave', () => setActiveLayer(-1));
    el.addEventListener('focus', () => setActiveLayer(i));
    el.addEventListener('blur', () => setActiveLayer(-1));
  });

  if (finePointer && !reduce) {
    stage.addEventListener('pointerenter', () => { ptr.rect = stage.getBoundingClientRect(); }, { passive: true });
    stage.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || document.body.classList.contains('modal-open')) return;
      if (!ptr.rect || ptr.rect.width <= 0) ptr.rect = stage.getBoundingClientRect();
      const nx = clamp((e.clientX - ptr.rect.left) / ptr.rect.width * 2 - 1, -1, 1);
      const ny = clamp((e.clientY - ptr.rect.top) / ptr.rect.height * 2 - 1, -1, 1);
      ptr.try = nx * 2.2;
      ptr.trx = -ny * 1.6;
      dirty = true;
    }, { passive: true });
    stage.addEventListener('pointerleave', () => {
      ptr.trx = 0;
      ptr.try = 0;
      ptr.rect = null;
      dirty = true;
    }, { passive: true });
  }

  function applySettled() {
    sStyle(scul, 'transform', 'perspective(1350px) rotateX(0deg) rotateY(0deg) scale(1)');
    sStyle(layerExp, 'transform', 'translate3d(-48%,0px,46px)');
    sStyle(layerApp, 'transform', 'translate3d(-49%,0px,14px)');
    sStyle(layerSys, 'transform', 'translate3d(-50%,0px,-22px)');
    if (spine) { sStyle(spine, 'transform', 'translateX(-50%) scaleY(1)'); sStyle(spine, 'opacity', '1'); }
    if (spineTrans) { sStyle(spineTrans, 'transform', 'translateX(-50%) scaleY(1)'); sStyle(spineTrans, 'opacity', '1'); }
    if (pulse) { sStyle(pulse, 'transform', 'translate(-50%,165%)'); sStyle(pulse, 'opacity', '.65'); }
    if (pedestal) { sStyle(pedestal, 'transform', 'translateX(-50%) scale(1)'); sStyle(pedestal, 'opacity', '1'); }
    if (halo) sStyle(halo, 'opacity', '1');
    if (orbBack) sStyle(orbBack, 'opacity', '.98');
    if (orbFg) sStyle(orbFg, 'opacity', '1');
    if (cred) { sStyle(cred, 'transform', 'translate3d(0,0,0)'); sStyle(cred, 'opacity', '1'); }
    if (copy) { sStyle(copy, 'transform', 'translate3d(0,0,0)'); sStyle(copy, 'opacity', '1'); }
  }

  function aboutLoop(now) {
    if (reduce) {
      if (dirty) { dirty = false; applySettled(); }
      return;
    }
    if (!abVis || document.body.classList.contains('modal-open')) { lastT = now; return; }
    const dt = Math.min((now - lastT) / 1000, 0.05) || 0.016;
    lastT = now;

    if (desktopRun) {
      const run = Math.max(1, AB_H - VH);
      const entered = sat((SCROLL_Y - (AB_TOP - VH * 0.45)) / (run + VH * 0.45));
      tgt = sat(entered / 0.86);
    } else {
      const rTop = AB_TOP - SCROLL_Y;
      tgt = sat((VH * 0.92 - rTop) / (VH * 0.55));
    }

    const stillMoving = dirty
      || Math.abs(tgt - sp) > 0.0008
      || Math.abs(ptr.trx - ptr.rx) > 0.01
      || Math.abs(ptr.try - ptr.ry) > 0.01;
    if (!stillMoving) return;
    dirty = false;

    const k = 1 - Math.exp(-8.5 * dt);
    sp += (tgt - sp) * k;
    if (Math.abs(tgt - sp) < 0.0008) sp = tgt;
    const g = 1 - Math.exp(-10 * dt);
    ptr.rx += (ptr.trx - ptr.rx) * g;
    ptr.ry += (ptr.try - ptr.ry) * g;
    if (Math.abs(ptr.trx - ptr.rx) < 0.01) ptr.rx = ptr.trx;
    if (Math.abs(ptr.try - ptr.ry) < 0.01) ptr.ry = ptr.try;

    /* Scenes A (Entering 0..0.2) -> B (Approach 0.2..0.46) -> C (Separation 0.46..0.72) -> D (Connection 0.72..0.95) -> E (Settled >=0.95) */
    const pEnter = ease(sat(sp / 0.24));
    const pApproach = ease(sat((sp - 0.14) / 0.36));
    const pSep = ease(sat((sp - 0.34) / 0.38));
    const pConn = ease(sat((sp - 0.58) / 0.34));

    const sc = desktopRun ? (0.91 + 0.09 * pApproach) : (0.95 + 0.05 * pApproach);
    const camRx = (1 - pApproach) * 5.5 + ptr.rx;
    const camRy = (1 - pApproach) * -5 + ptr.ry;
    sStyle(scul, 'transform', `perspective(1350px) rotateX(${camRx.toFixed(2)}deg) rotateY(${camRy.toFixed(2)}deg) scale(${sc.toFixed(4)})`);

    /* Compressed (Scene A) -> Separated 3D slabs (Scene C..E exact match) */
    const dyExp = (1 - pSep) * (desktopRun ? 54 : 26);
    const dySys = (1 - pSep) * (desktopRun ? -48 : -22);
    const dzExp = 46 - (1 - pSep) * 26;
    const dzApp = 14 - (1 - pSep) * 8;
    const dzSys = -22 + (1 - pSep) * 14;
    sStyle(layerExp, 'transform', `translate3d(-48%,${dyExp.toFixed(2)}px,${dzExp.toFixed(1)}px)`);
    sStyle(layerApp, 'transform', `translate3d(-49%,0px,${dzApp.toFixed(1)}px)`);
    sStyle(layerSys, 'transform', `translate3d(-50%,${dySys.toFixed(2)}px,${dzSys.toFixed(1)}px)`);

    if (spine) {
      const sy = `translateX(-50%) scaleY(${(0.28 + 0.72 * pConn).toFixed(4)})`;
      const sop = (0.22 + 0.78 * pConn).toFixed(3);
      sStyle(spine, 'transform', sy);
      sStyle(spine, 'opacity', sop);
      if (spineTrans) {
        sStyle(spineTrans, 'transform', sy);
        sStyle(spineTrans, 'opacity', (pConn * 0.92).toFixed(3));
      }
    }
    if (pulse) {
      sStyle(pulse, 'transform', `translate(-50%,${(-15 + pConn * 180).toFixed(1)}%)`);
      sStyle(pulse, 'opacity', (0.25 + Math.sin(Math.PI * pConn) * 0.7 + pConn * 0.38).toFixed(3));
    }
    if (pedestal) {
      sStyle(pedestal, 'transform', `translateX(-50%) scale(${(0.92 + 0.08 * pApproach).toFixed(4)})`);
      sStyle(pedestal, 'opacity', (0.45 + 0.55 * pEnter).toFixed(3));
    }
    if (halo) sStyle(halo, 'opacity', (0.38 + 0.62 * pConn).toFixed(3));
    if (orbBack) sStyle(orbBack, 'opacity', (0.28 + 0.70 * pConn).toFixed(3));
    if (orbFg) sStyle(orbFg, 'opacity', (0.22 + 0.78 * pConn).toFixed(3));

    if (copy) {
      sStyle(copy, 'transform', `translate3d(0,${((1 - pEnter) * 14).toFixed(2)}px,0)`);
      sStyle(copy, 'opacity', (0.85 + 0.15 * pEnter).toFixed(3));
    }
    if (cred) {
      const pCred = ease(sat((sp - 0.45) / 0.45));
      sStyle(cred, 'transform', `translate3d(0,${((1 - pCred) * 18).toFixed(2)}px,0)`);
      sStyle(cred, 'opacity', (0.35 + 0.65 * pCred).toFixed(3));
    }
  }

  if (reduce) applySettled();
  else addFrameTask(aboutLoop);
}

if (reduce) {
  SCROLL_Y = window.scrollY;
  runMeasure();
  buildShards();
  initProjects();
  initAbout();
} else {
  requestAnimationFrame(() => addTimer(() => addTimer(() => {
    initProjects();
    initAbout();
  }, 0), 0));
}

/* ---------- cleanup on page unload ---------- */
addEventListener('pagehide', () => {
  for (const id of _timers) clearTimeout(id);
  _timers.clear();
  for (let i = 0; i < _cleanups.length; i++) _cleanups[i]();
});
