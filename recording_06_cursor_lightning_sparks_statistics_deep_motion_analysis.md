# Recording 06 — Deep Motion Investigation: Cursor Lightning, Spark Trails & Statistics Reveal

**Target Reference:** [https://main.d3qhaxkbkr95rp.amplifyapp.com/](https://main.d3qhaxkbkr95rp.amplifyapp.com/)  
**Primary Video Reference:** [`06_spark_cursor_lightning_and_stats.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/06_spark_cursor_lightning_and_stats.mp4) (`1440×900`, `25.674 s`, `5,493,230 bytes`)  
**Study Type:** Pure reference reverse-engineering analysis (zero source modifications to reference site or FOCUS portfolio; all original `42` top-level evidence files preserved intact; all new Recording 06 assets isolated under [`recording_06_evidence/`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence)).

---

## 1. Investigation Scope and Environment

### 1.1 Scope
This investigation audits two coupled experience systems documented in [`06_spark_cursor_lightning_and_stats.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/06_spark_cursor_lightning_and_stats.mp4) and verified against the live target site:

1. **The `#spark-cursor` system:** Custom inline SVG arrow cursor styling, radial pointer glow, short polyline pointer trail, jagged flickering lightning bolts, and velocity-streaked spark emitter.
2. **The `#stats` ("AT A GLANCE") reveal and panel spotlight system:** Normal-flow vertical placement below `#hero`, blur/translation reveal observer, quartic ease-out number count-up (`0 → 3+`, `0 → 6`, `0 → 14+`), directional `.stat-light` hover gradient follow, interaction with departing hero shards and sticky navbar, plus mobile (`390×844`) and `prefers-reduced-motion: reduce` behavior.

### 1.2 Environment & Instrumentation
| Parameter | Measured / Configured Value | Notes |
|---|---|---|
| Live Target URL | `https://main.d3qhaxkbkr95rp.amplifyapp.com/` | Inspected live in headless Chromium via Chrome DevTools MCP |
| Desktop Viewport | `1440 × 900`, `deviceScaleFactor: 1` (`DPR: 1`) | Layout viewport width minus Windows scrollbar measured `1424.67 px` (`heroRect.width`) |
| Mobile / Touch Emulation | `390 × 844`, `deviceScaleFactor: 2`, `mobile: true, touch: true` | Verified `(hover:hover) and (pointer:fine) === false`, `(hover:none) === true` |
| Reduced-Motion Emulation | `prefers-reduced-motion: reduce` (`1440 × 900`) | Verified `(prefers-reduced-motion: reduce) === true` on fresh page load |
| Original Clip Container | `1440 × 900`, `timescale: 30000`, `11` moof boxes (`640` frames), `25.674 s` | Variable frame rate: `23.8–29.2 FPS` (`0–19.88 s`), `20.7 FPS` & `14.1 FPS` tail |
| Native Browser Frame Rate | `16.4 – 16.9 ms` per `requestAnimationFrame` (`60.0 FPS`) | Measured independently across 8 consecutive ticks without synchronous pixel readback |
| Local Static Source Mirrors | [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js), [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css), [`site_dom.html`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html) | Captured previously from live site; read line-by-line during this session |

### 1.3 Timeline Summary of Original Recording `06_spark_cursor_lightning_and_stats.mp4`
Inspection of extracted frames across `0.00 s → 25.63 s` establishes that [`06_spark_cursor_lightning_and_stats.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/06_spark_cursor_lightning_and_stats.mp4) begins **already scrolled mid-page** (`#stats` revealed and settled at `3+ / 6 / 14+`, bottom shoulder sliver of departing `#hero` shard and `SCROLL` mouse badge visible at top, `"FEATURED WORKS / CAMPAIGNS."` visible at bottom):

- **`0.00 s – 21.40 s`:** Background bokeh (`#bokeh`) drifts subtly behind `#stats`; left panel (`3+`) holds static spotlight illumination (`~5–10 s` slight bokeh transit produces mild red-pixel fluctuation at [`orig06_fine_t5.35.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t5.35.png) and [`orig06_fine_t9.95.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t9.95.png)). See [`orig06_00_t0.00.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_00_t0.00.png).
- **`21.40 s – 22.80 s`:** Pointer enters middle panel (`6 · CORE SERVICES`); `.stat-panel:hover` transitions `--lo` from `.35` to `1` (`0.4s`), visibly illuminating the middle panel radial glow and tinting `"6"` warm blush pink ([`orig06_19_t22.00.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_19_t22.00.png)).
- **`23.32 s – 23.64 s`:** Rapid diagonal pointer sweep enters from top-left across `3+` toward center (`(0, ~340) → (255, ~415) → (~860, 520)`), rendering a long crimson/white-core pointer trail, branching starburst lightning bolts centered on `(255, 415)`, and backward velocity-streaked sparks fanning across `3+` ([`orig06_fine_t23.32.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t23.32.png), [`orig06_21_t23.40.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_21_t23.40.png), [`orig06_fine_t23.48.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t23.48.png)).
- **`24.44 s – 24.76 s`:** Second rapid multi-directional burst over the right panel (`14+`) produces radial white/red lightning zigzags and expanding needle sparks centered near `(1050, 440)` ([`orig06_fine_t24.52.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t24.52.png), [`orig06_23_t24.60.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_23_t24.60.png), [`orig06_fine_t24.68.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t24.68.png)), settling back to quiet middle-panel hover by `25.63 s` ([`orig06_25_t25.63.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_25_t25.63.png)).

---

## 2. Cursor Lightning Behavior

All lightning effects are rendered on the full-viewport fixed canvas `<canvas class="spark-cursor" id="spark-cursor">` (`z-index: 150`, `pointer-events: none`) inside [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L160-L223), layered **independently above** the custom SVG arrow pointer cursor defined in CSS ([`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L40-L42)).

### 2.1 Trigger Conditions: Discrete Event Displacement & Running Energy (`NOT` Velocity/Acceleration/Direction Change)
Source inspection ([`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L179-L190)) confirms:

1. **First-Event Suppression (`lx < -999`):** `lx` and `ly` initialize at `-9999`. On the very first `pointermove` (`e.pointerType === 'mouse'`), `lx = mx; ly = my`, forcing `dx = 0, dy = 0, d = 0` so entering the page produces no spurious leap line, though `rnd() < 0.15` still gives a `15%` base chance of a small bolt and `rnd() < 0.4` a `40%` chance of 1 spark at the entry pixel.
2. **No Time Normalization in Input Handling:** Each `pointermove` computes Euclidean step distance `d = Math.hypot(mx - lx, my - ly)` from the previous event **without dividing by elapsed event delta `dt`**. Consequently, bolt trigger sensitivity scales with pixel step per discrete browser pointer event (so a `60 Hz` mouse sees roughly twice the per-event `d` as a `125 Hz` mouse moving at identical physical speed).
3. **Exponentially Smoothed `energy` Accumulator:**
   - `energy = Math.min(1.5, energy * 0.6 + d / 40)` ([`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L183))
   - Each `requestAnimationFrame` tick decays `energy *= Math.pow(0.95, dt / 16)` (`L221`).
4. **Two Bolt Tiers:**
   - **Normal Bolts (`big = false`):** Triggered probabilistically on **every** `pointermove` event when `Math.random() < 0.15 + energy * 0.4`:
     - At near-stationary slow jitter (`d ≈ 2.5 px`, `energy ≈ 0.15`), spawn chance is **~21% per event**.
     - At sustained fast movement (`energy = 1.5` cap), spawn chance reaches **`0.75` (75%) per event**.
   - **Big Bolts (`big = true`):** Strictly thresholded by **single-event jump distance**:
     - `if (d > 45 && rnd() < 0.25) bolt(mx, my, energy, true)` (`L188`).
     - At `60 Hz` (`~16.7 ms`), `d > 45 px` requires sustained pointer speed **`> ~2,700 px/s`** (or sudden mouse flicks / compositor frame coalescing). At slow or moderate constant speeds (`d ≤ 45 px`), big bolts have **0% probability**.
5. **No Acceleration or Direction-Change Bonus:** Turning `180°` in Experiment 06 at `d = 40 px` yielded no emission spike (`nz: 16,635 px` moving right vs `16,699 px` immediately after reversal) because `d` is strictly non-negative scalar step length and `rnd()` takes no angular term.

### 2.2 Path Geometry, Multi-Pass Glow, Color, and Coexistence
- **Origin & Orientation (`zigzag()` [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L171-L178)):**
  - Every bolt **originates directly at the current pointer `(mx, my)`** and shoots outward in a **uniformly random angle `ang = Math.random() * 2π`** (`L176–177`). Bolts **do not connect cursor to UI elements** and do **not aim along the velocity vector** (though during fast sweeps multiple successive bolts spawn at consecutive `(mx, my)` points while the fading polyline `trail` visually threads them together — see [`orig06_fine_t23.32.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t23.32.png) and [`exp_10_nav_interactive_sweep.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_10_nav_interactive_sweep.png)).
  - **No secondary sub-branching per bolt object:** Each bolt is a single open jagged polyline of `n = 4..7` segments (`4 + Math.floor(rnd() * 4)`), with cumulative per-segment angular deflection `(rnd() - 0.5) * 1.1` rad (`±31.5°`) from base `ang`, and segment step `len / n`. Apparent "forked lightning" starbursts (visible at `(255, 415)` in `orig06_fine_t23.32.png`) arise when **multiple independent coexisting `bolts` radiate from the same slow/paused inflection point**.
- **Length, Thickness & Lifetime Formulas:**
  - Length `len = (10 + rnd() * 28) * (big ? 1.8 : 1) * (0.6 + energy * 0.6)`:
    - Normal bolt at rest-start (`energy = 0`): **`6.0 – 22.8 px`**.
    - Normal bolt at max energy (`energy = 1.5`): **`15.0 – 57.0 px`**.
    - Big bolt (`big = true`, `energy = 1.5`): **`27.0 – 102.6 px`**.
  - Base `width`: normal `0.6 – 1.4 px`; big **`1.6 px`**.
  - Lifetime (`max = life`): normal **`70 – 150 ms`**; big **`160 ms`**.
- **Two-Stroke Additive Canvas Rendering (`L199, L211–215`):**
  - Composite mode: **`cx.globalCompositeOperation = 'lighter'`**.
  - Per-frame flicker multiplier: `r = Math.max(0, b.life / b.max) * (rnd() < 0.25 ? 0.4 : 1)` (**25% per-frame probability of a sudden 60% intensity dip**, creating authentic electrical stuttering).
  - **Outer Halo Pass:** `strokeStyle = rgba(255,32,32, r * 0.85)`, `lineWidth = b.width * 2` (`1.2–2.8 px` normal, **`3.2 px`** big), `shadowBlur = b.bright ? 14 : 8`, `shadowColor = 'rgba(255,0,30,0.35)'`.
  - **Inner Core Pass:** `shadowBlur = 0`, `strokeStyle = rgba(255,255,255, r * (b.bright ? 0.8 : 0.45))`, `lineWidth = b.width * 0.5` (`0.3–0.7 px` normal, **`0.8 px`** big).
- **Coexistence Pool & Fading Trail (`NB = 24`, `TRAIL = 14`):**
  - Up to **`24` lightning bolts** can coexist inside circular ring buffer `bolts` (`bi = (bi + 1) % 24`, `L163–165`).
  - Simultaneously, `trail` stores up to **`14` vertices**, each expiring after **`220 ms`** (`now - trail[0].t > 220`, `L205`), stroked in double passes: deep red (`rgba(160,0,18, r * 0.6)`, `width = 3 * r`) + hot red (`rgba(255,32,32, r * 0.5)`, `width = 0.8 * r`), `lineCap = 'round'`.
  - Soft radial pointer glow (`radius = 70 px`, center `rgba(255,0,30, 0.14 * glow)`) builds by `glow = Math.min(1, glow + d / 120)` and decays exponentially via `glow *= Math.pow(0.992, dt)` (~`0.992^16.7 = 0.874/frame`, extinguishes below `glow <= 0.02` in **~`490 ms`** from `1.0`).

### 2.3 Section Context, Viewport Layering, and Suppression
- **Identical Emission Across Sections:** Because `#spark-cursor` listens solely to `window` `pointermove` and sits at `z-index: 150` (`pointer-events: none`) above `#bokeh`, `#hero`, `#stats`, `#projects`, and `<nav>` (`z-index: 50`), **lightning generation, color, stroke width, and trail behavior never change across hero shards, empty background, navigation links, project cards, or stats panels**. Visual legibility only changes due to backdrop contrast (striking against dark/black left hero/background/navbar; lower contrast against bright crimson portrait studio lighting).
- **Cursor Icon Changes Only via CSS (`z-index: 150` canvas stays independent):**
  - Default page / background / `#stats`: custom white-black inline SVG arrow (`22×22`, hotspot `3, 2`, [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L42)).
  - Hero shards (`.shard .hit`), project cards (`.p-card`), and hanging portrait frame (`.hang-swing`): `cursor: pointer` / `cursor: grab` (`grabbing` when dragged).
  - Links, `.venom`, navbar items: `cursor: pointer`.
- **Touch / Mobile & Reduced-Motion Suppression:**
  - Entire engine is gated behind `if (finePointer && !reduce)` (`L160`) where `finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches` and `reduce = matchMedia('(prefers-reduced-motion: reduce)').matches`.
  - Inside the listener, `if (e.pointerType !== 'mouse') return;` (`L180`) provides a **second runtime guard** suppressing pen/touch events even on hybrid touch-laptop devices.
  - Empirically confirmed at `390×844` touch emulation and `prefers-reduced-motion: reduce`: `#spark-cursor` retains default HTML `300×150` intrinsic dimensions and emits **0 pixels**.

---

## 3. Spark Trail Behavior

Unlike ambient bokeh (`#bokeh`, running continuously inside a Web Worker or `bokehEngine` fallback [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L226-L297)), cursor sparks are **event-driven, transient velocity streaks** sharing the `#spark-cursor` 2D canvas and pre-allocated ring buffer architecture ([`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L162-L222)).

### 3.1 Distinct Comparison: Cursor Sparks vs Ambient Bokeh (`#bokeh`)
| Property | Cursor Sparks (`#spark-cursor`) | Ambient Bokeh (`#bokeh`) |
|---|---|---|
| DOM / Stacking | `<canvas id="spark-cursor">`, `z-index: 150` (topmost) | `<canvas id="bokeh">` inside `.bg-layer` |
| Threading | Main thread 2D canvas (`cx`), conditional rAF | OffscreenCanvas Web Worker (`L228`), main-thread fallback |
| Trigger | Only `pointermove` (`e.pointerType === 'mouse'`) | Continuous on load (`1` static frame if `reduce`) |
| Motion | Backward ejection along cursor trajectory + drag | Gentle radial 3D drift (`z`-depth perspective) |
| Idle Behavior | **Completely clears canvas & halts rAF (`running = false`)** | Never stops unless `prefers-reduced-motion: reduce` |

### 3.2 Spark Creation, Pooling, Kinematics, and Rendering
1. **Fixed Circular Ring Buffer (`NP = 160`, NO GC Churn):**
   - On initialization, `parts` allocates `160` fixed JS objects (`{x, y, vx, vy, life, max, size, hot}`, `L164`). `spark()` overwrites `parts[pi]` and increments `pi = (pi + 1) % 160` (`L173`). Old particles are **recycled in-place**, never allocated or pushed/spliced dynamically.
2. **Distance-Driven Emission & Segment Interpolation (`L185–186`):**
   - Per `pointermove` step `d`: `n = Math.min(8, Math.floor(d / 6) + (rnd() < 0.4 ? 1 : 0))`.
   - At `d = 2.5 px` (slow): `0` sparks (`60%`) or `1` spark (`40%`).
   - At `d ≥ 48 px` (fast): capped at **`8` sparks per event**.
   - **Crucial Anti-Gapping Behavior:** Rather than clustering all `n` sparks at `(mx, my)`, each spark picks a random interpolation fraction `f = Math.random()` along the step segment `(lx + dx * f, ly + dy * f)` (`L186`), preventing beaded clusters during fast flicks!
3. **Ejection Angle & Initial Speed (`L174–175`):**
   - Angle: `a = Math.atan2(dy, dx) + Math.PI + (rnd() - 0.5) * 2.6` -> shoots **strictly backward** opposite pointer direction with a wide **`±1.3 rad` (`±74.5°`, total `149°`) backward cone**.
   - Base ejection speed: `v = 0.05 + rnd() * 0.25 * (0.5 + energy)` (**`0.05–0.175 px/ms`** at `energy=0`; **`0.05–0.55 px/ms`**, i.e., `50–550 px/s`, at `energy=1.5`).
   - **Forward Pointer Advection:** Initial velocity adds **`+ dx * 0.02, + dy * 0.02`**! At `d = 60 px`, `+1.2 px/ms` can overpower backward `v` (`-0.55 px/ms`), causing some fast sparks to **drift slightly forward alongside/ahead of a fast streak** (visible cleanly in [`exp_08_abrupt_stop.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_08_abrupt_stop.png) and our Exp 08B `minX` forward drift `419 → 1198 px`!).
4. **Forces, Lifetime, Size & Streak Rendering (`L175, L217–220`):**
   - **Zero Gravity:** `vx` and `vy` experience **isotropic exponential viscous drag only**: `damp = Math.pow(0.985, dt / 16.7)` (~`1.5%` speed loss per `16.7 ms` frame; half-life ≈ `45.9 frames ≈ 765 ms`). Paths are straight radial decelerating trajectories (not gravity parabolas).
   - **Lifetime:** `max = life = 250 + rnd() * 400` (**`250 – 650 ms`**).
   - **Size & Color:** `size = 0.6 + rnd() * 1.6` (`0.6 – 2.2 px` base width), tapering linearly with life ratio `r = life / max` (`lineWidth = p.size * r`). **`15%`** are white-hot (`hot = rnd() < 0.15`, `rgb(255,255,255)`), **`85%`** bright red (`rgb(255,32,32)`), drawn with `alpha = r * 0.9` under `'lighter'` blending (overlapping red sparks additively sum toward orange-white!).
   - **Motion-Blur Streak Geometry (`L220`):** Drawn as a line segment from `(ox - p.vx * 18, oy - p.vy * 18)` to `(p.x, p.y)`, making fast sparks render as crisp razor needles (`~10–30 px` long) that automatically shorten into tiny dots as drag slows them down!
5. **Dormant / Dead Hook Found in Source (`sparkBurst`):** [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L192-L196) defines `window.sparkBurst(x, y, n=24)` (`/* bigger burst (used when the contact form is sent) */`), and [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L43-L45) defines `.pf-ripple`, but source audit and live form/click tests confirm **neither is invoked** in the current production bundle ([`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L707-L713)).

---

## 4. Controlled Experiment Results

All 10 controlled desktop experiments ran at fixed **`1440×900` (`DPR = 1`)** starting from **`scrollY = 0`** with a clean initial pointer settle (`> 800 ms` idle so prior buffers emptied completely).

> **Methodological Note on Instrumentation:** Dispatched `PointerEvent('pointermove', { pointerType: 'mouse', bubbles: true })` events faithfully drive all JS listeners (`#spark-cursor`, `#hero` tilt/glare, `.stat-panel` `spotlight()`) along mathematically exact trajectories (`d = 2.5 px` slow vs `40–56 px` fast). Because JS `PointerEvent` does not trigger browser CSS `:hover`, Experiment 10 and `#stats` panel hover additionally used native Chrome DevTools CDP `hover(uid)` on live elements. Furthermore, taking synchronous `cx.getImageData(0, 0, 1440, 900)` canvas readbacks *inside* measurement loops reduced frame ticks during telemetry sampling, causing `#spark-cursor`'s `dt = Math.min(48, now - last)` clamp to stretch wall-clock decay; native `rAF` without readback ran at exact `60.0 FPS` (`16.4–16.9 ms`).

### 4.1 Summary Comparison Table (Experiments 01–10)
| Exp | Trajectory & Control Params | Peak Active Px (`nz`) | White-Hot Px | Max Canvas BBox (`[x, y, w, h]`) | Observed / Measured Effect | Visual & Video Evidence |
|---|---|---|---|---|---|---|
| **01** | Stationary `(900, 420)`, `3000 ms` | **`0`** (`0` across all 6 checks) | `0` | `null` (idle) | `#spark-cursor` rAF dormant & cleared; `#bokeh` & `.shard` idle bob (`ty: +0.92 → -3.16 px`) continue independently | [`exp_01_stationary.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_01_stationary.png), [`exp_01_stationary.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_01_stationary.mp4) |
| **02** | Slow horizontal `y=380`, `step=2.5 px/ev` (`~110 px/s`, `37.4 Hz`) | `603 – 6,419` (clean `603` at `93.6 px/s`) | `0 – 17` | `[220, 335, 120, 90]` (`55×50` typical) | Faint red glow halo + `0–1` tiny trailing sparks; occasional short red bolt (`0` big bolts); fades smoothly against red studio glow | [`exp_02_slow_horizontal.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_02_slow_horizontal.png), [`exp_02_slow_horizontal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_02_slow_horizontal.mp4) |
| **03** | Fast horizontal `y=380`, `step=56 px/ev` (`d > 45 px`) | **`19,602`** (`18,949` at `x=1296`) | **`1,370`** | **`[325, 228, 999, 286]`** | Saturated `n=8` sparks/ev, `energy → 1.5`, triggers **`1.8×` big white-core lightning bolts** + long needle streaks spanning `999 px` | [`exp_03_fast_horizontal.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_03_fast_horizontal.png), [`exp_03_fast_horizontal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_03_fast_horizontal.mp4) |
| **04** | Slow vertical `x=760`, `step=2.5 px/ev` (`~75.8 px/s`) | `532 – 5,330` | `18 – 19` | `[710, 201, 98, 112]` | Sparse vertical micro-trail & glow only (`±15 px` cone width), nearly invisible over bright central suit/red backdrop; `0` big bolts | [`exp_04_slow_vertical.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_04_slow_vertical.png), [`exp_04_slow_vertical.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_04_slow_vertical.mp4) |
| **05** | Fast diagonal `(120,140)→(1280,820)`, `step=55.57 px` (`d > 45 px`) | **`18,718`** | **`1,003`** | `minX=323, w=724` | Crisp diagonal trail + `1.8×` bolts across headline/bevel/blazer; spark cone streams strictly **up-left** (`-150° ± 74°`) opposite motion | [`exp_05_fast_diagonal.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_05_fast_diagonal.png), [`exp_05_fast_diagonal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_05_fast_diagonal.mp4) |
| **06** | Rapid `180°` reversal `320 ↔ 1020`, `y=400`, `step=40 px` (`4` turns) | `16,699` (vs `16,635` straight) | **`919`** (vs `676`) | **`[257, 267, 977, 272]`** | **No code emission bonus on reversal** (`total px` unchanged), but opposing spark velocity vectors collide & overlap under `'lighter'` blending, boosting `whiteHot` **+36%** at vertices | [`exp_06_rapid_reversal.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_06_rapid_reversal.png), [`exp_06_rapid_reversal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_06_rapid_reversal.mp4) |
| **07** | Circular orbit `(720,440)`, `R=220`, `Δθ=0.22 rad`, `chord=48.3 px` | **`20,711`** | **`1,167`** | **`[440, 0, 606, 685]`** | Chordal polyline trail curves smoothly; sparks spray **tangentially backward** outside circle while bolts kink radially; hero shards rotate smoothly with orbit | [`exp_07_circular_arc.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_07_circular_arc.png), [`exp_07_circular.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_07_circular.mp4) |
| **08** | Abrupt stop after `15 × 56 px` sweep to `(980, 420)` | `21,457 → 0` (`16,933 → 322` @951ms pass B) | `1,159 → 0` | Stops widening, drifts forward `[419→1198]` | Bolts extinguish first (`70–160 ms` sim time), then trail (`220 ms`), radial glow (`~490 ms`), and drifting needles (`250–650 ms` sim time) before `clearRect` | [`exp_08_abrupt_stop_peak.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_08_abrupt_stop_peak.png), [`exp_08_abrupt_stop.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_08_abrupt_stop.png), [`exp_08_abrupt_stop.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_08_abrupt_stop.mp4) |
| **09** | Boundary sweep: empty gutters `(35,498)`, `(1390,452)` ↔ `.shard .hit` | `11,971` (bg) ↔ **`19,547`** (shards) | `170` – **`1,030`** | `[0, 117]` bg / `[276, 362]` hero | Zero clipping or reset across shard edges (`z-index: 150`); `.shard .hit` swaps CSS cursor `SVG arrow ↔ grab`; hero tilt continues smoothly even over empty margins | [`exp_09_hero_to_background.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_09_hero_to_background.png), [`exp_09_hero_to_background.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_09_hero_to_background.mp4) |
| **10** | Nav links + `"VIEW MY WORK"` / `"GET IN TOUCH"` (`hover` + `50 px` sweep) | **`21,897`** | **`932`** | `[0, 0, 1347, 640]` | Lightning & sparks paint cleanly **above `#nav`** (`z-index: 150 > 50`); buttons transition (`translateY(-2px)`, red disc fill, `cursor: pointer`); clicking blank space spawns **0** `.pf-ripple` nodes | [`exp_10_nav_interactive.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_10_nav_interactive.png), [`exp_10_nav_interactive_sweep.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_10_nav_interactive_sweep.png), [`exp_10_nav_interactive.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_10_nav_interactive.mp4) |

### 4.2 Measured Abrupt-Stop Decay Curve (Experiment 08B — Under `dt = Math.min(48, now-last)` Throttled Sampling)
| Time Post-Stop (`ms`) | Active Pixels (`nz`) | White-Hot Px | Red Px | Bounding Box (`[x, y, w, h]`) | Observed Phase |
|---|---|---|---|---|---|
| `0 ms` | `16,933` | `777` | `15,764` | `[419, 288, 628, 268]` | Fresh sweep ended at `(980, 420)`; bolts, trail, glow & needles all active |
| `422 ms` (after readback steps) | `14,443` | `617` | `13,571` | `[446, 286, 647, 270]` | `trail` & short bolts thinning; spark cloud translates rightward (`minX: 419 → 446`) via advection |
| `617 ms` | `6,228` | `270` | `5,790` | `[578, 255, 641, 320]` | Glow/trail depleted; remaining long-lived sparks fan outward (`h: 320 px`) |
| `763 ms` | `1,200` | `189` | `939` | `[1025, 243, 269, 287]` | Only oldest `650 ms`-class needles remain ahead of `(980, 420)` |
| `951 ms` | `322` | `28` | `241` | `[1198, 318, 154, 237]` | Final spark needles extinguishing (`clearRect` + `running = false` on next tick) |

*Note:* Without readback stalling (native `60 Hz`), each `frame()` advances by ~`16.7 ms` instead of saturating the `48 ms` clamp across skipped ticks, completing the `250–650 ms` spark tail within real-time `650 ms` (verified at `+900 ms` idle checks returning `nz: 0` in Experiments 03, 05, 08 pass A).

---

## 5. Statistics Section Structure

From [`site_dom.html`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html#L175-L189) and [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L182-L195):

### 5.1 DOM & Positioning Hierarchy
- `<section id="stats" class="sec">` is a **normally flow-positioned** section (`position: relative; z-index: 1`, **NOT sticky or fixed**), immediately below `#hero` (`height: 100svh = 900 px`).
- Top padding is overridden from `.sec` (`7rem`) to `#stats { padding: 5rem 1.25rem }` (`80px` top/bottom at default root font size) while retaining `.sec`'s `border-top: 1px solid rgba(255,255,255,.05)` hairline separator (`top: 900 px`, `height: 407.44 px` at `1440×900`).
- Children:
  1. `<p class="stats-title" data-reveal="">At a glance</p>`: centered uppercase eyebrow (`y = 1000.67 px` pre-reveal including `20 px` reveal offset, height `15.33 px`, `#6b7280`, `0.75rem`, `letter-spacing: 0.3em`).
  2. `<div class="stats glass" data-reveal="" style="--d:.1s">`: `max-width: 72rem` (`1152 px` measured), `3`-column CSS Grid (`grid-template-columns: repeat(3, 1fr)`, `border-radius: 1.75rem`, `overflow: hidden`, frosted `backdrop-filter: blur(18px) saturate(150%)`). Measured box: `(136.33, 1036) → 1152 × 211.44 px`.
  3. Three `.stat-panel` cells separated by `border-left: 1px solid rgba(255,255,255,.08)` (`383.55 px` wide each on desktop; `116.22 px` wide each on `390px` mobile):
     - Panel 0: `<span data-count="3">0</span>` + `<span class="stat-suffix">+</span>`, label `Years of Experience`
     - Panel 1: `<span data-count="6">0</span>` + empty `<span class="stat-suffix"></span>`, label `Core Services`
     - Panel 2: `<span data-count="14">0</span>` + `<span class="stat-suffix">+</span>`, label `Marketing Tools`
  4. Inside each `.stat-panel`, `<div class="stat-light"></div>` precedes `.stat-fig` (figure + superscript `+`), decorative `<div class="stat-line"></div>` (`36×3 px`, `var(--red)`, neon glow `box-shadow: 0 0 10px rgba(255,42,59,.7)`), and `.stat-label`.

### 5.2 Optical Layering Discovery (`6` Turns Pink on Hover)
- Because `.stat-light` is **`position: absolute; inset: 0`** whereas `.stat-fig`, `.stat-line`, and `.stat-label` are **non-positioned flow elements** (`position: static`), `.stat-light` paints **on top of the text** inside the stacking context!
- At rest (`--lo: 0.35`, default center top `--mx: 50%; --my: 0%`), the `#ff334b40` wash stays faint enough that `"3+"`, `"6"`, and `"14+"` look white. On `.stat-panel:hover` (`--lo: 1` transitioning over `0.4s`), the centered white (`#ffffff24`) and crimson (`#ff334b40`) radial spotlight paints over `"6"` or `"14+"`, visibly tinting hovered digits **soft blush pink** — directly observed in both [`orig06_19_t22.00.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_19_t22.00.png) and live screenshot [`stats_04_spotlight_hover.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_04_spotlight_hover.png)!

### 5.3 Interaction with Departing Hero Shards and Sticky Navigation
- **Departing `#hero` Shards:** `#hero` (`min-height: 640px`, `height: 100svh`, `overflow: hidden`) scrolls naturally upward while `heroLoop` (`L466–506`) spreads shards outward (`p = spP` smooth-damped `SCROLL_Y / HERO_H`). Above `scrollY ≈ 480–540 px`, the bottom-most edge of the portrait's center/right exploding shard is **sharply clipped by `#hero`'s `overflow: hidden` bottom border** right above `SCROLL` and `#stats`'s faint `.sec` top divider — creating the flat horizontal cutout visible at the top of `orig06_00_t0.00.png`, `stats_04_spotlight_hover.png`, and `stats_06_upward_mid_countup.png`. Once `scrollY > 1500 px` (`900 + 600` `rootMargin`), `heroVis` becomes `false`, setting `bannerWrap` `visibility: hidden` and pausing `heroLoop`.
- **Sticky Navigation (`#nav`):** `nav()` (`L510–528`) toggles `.hide` (`translateY(-120%)`) only when scrolling **downward past `scrollY > 300 px`** (`y > ly && y > 300`). Therefore, during downward entry across the `#stats` trigger window (`scrollY ≈ 165–270 px`), `<nav>` remains **visible and unhidden**, sliding off only after `#stats` has nearly revealed (`scrollY > 300 px`), and snapping back down immediately on upward scroll reversal ([`stats_06_upward_mid_countup.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_06_upward_mid_countup.png)).

---

## 6. Statistics Reveal and Number Animation

### 6.1 Dual-Observer Architecture & Exact Measured Scroll Thresholds
[`#stats`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html#L176-L189) uses **two independent `IntersectionObserver` instances** in [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L155-L156,L531-L534):

1. **Reveal Observer (`io`, `L155–156`):**
   - Config: `{ threshold: 0.15, rootMargin: '0px 0px -6% 0px' }` (effective intersection bottom at `900 × 0.94 = 846 px`).
   - Animates `[data-reveal]` opacity (`0 → 1`), upward translation (`translateY(20px) → none`), and blur (`filter: blur(12px) → blur(0)`) over **`0.9 s` (`cubic-bezier(0.2, 0.8, 0.2, 1)`)**.
   - **Staggered Delays (`--d`):** `.stats-title` has **`--d: 0s`**; `.stats.glass` container has **`--d: 0.1s`**. All 3 numbers, suffixes, red accent `.stat-line` bars, and labels live inside `.stats.glass` and share that single reveal transition (accent bars/labels have **no** independent entrance animation).
2. **Count-Up Observer (`countIO`, `L531–534`):**
   - Config: `{ threshold: 0.6 }` (**no** negative bottom margin; fires once `60%` of each `[data-count]` span — ~`54 px` of its `89.5 px` height — enters the `0..900 px` viewport).
   - Easing & Duration: **`1800 ms`**, quartic ease-out `Math.round(to * (1 - (1 - p)^4))`, `p = clamp((t - t0) / 1800, 0, 1)`.
   - Notice CSS has a `0.1s` delay while `countIO` has **`0s` delay**, so **numbers already begin counting (`1+ / 2 / 4+`) while `.stats` is still blurred (`blur(~6–12 px)`)**!
3. **One-Shot Execution (`unobserve`):** Both `io` and `countIO` call `unobserve(e.target)` immediately on firing. Scrolling away (`scrollY → 0`) and back (`scrollY → 480`) **never resets `.in` or replays the count-up**.

### 6.2 Measured Slow Progressive Scroll vs Fast Jump & Upward Reversal
Measured live in [`stats_slow_progressive_reveal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_slow_progressive_reveal.mp4) and [`stats_fast_jump_and_upward_reveal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_fast_jump_and_upward_reveal.mp4):

| Test Condition | `scrollY` (`px`) | `#stats` Top (`px`) | `.stats` Top (`px`) | `.stats-title` `.in` / Opacity | `.stats` `.in` / Opacity / Filter / `transformY` | `[data-count]` Digits (`3, 6, 14`) | Evidence |
|---|---|---|---|---|---|---|---|
| Initial rest (`0 px`) | `0` | `900.0` | `1036.0` | `false` / `0` | `false` / `0` / `blur(12px)` / `+20 px` | `0, 0, 0` | [`stats_01_before_scroll.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_01_before_scroll.png) |
| Approaching fold | `150` | `750.0` | `886.0` | `false` / `0` | `false` / `0` / `blur(12px)` / `+20 px` | `0, 0, 0` | Progressive trace |
| Title threshold | `165.3` | `734.7` | `870.7` | **`true`** (enters `-6%`) | `false` / `0` / `blur(12px)` / `+20 px` | `0, 0, 0` | Progressive trace |
| Box threshold | `225.3` | `674.7` | `810.7` | `true` / `1.0` | **`true`** (`--d:.1s` queued) / `0` | `0, 0, 0` | Progressive trace |
| Mid blur & count | `240 → 270` | `660 → 630` | `788.6 → 746.9` | `true` / `1.0` | `true` / `0.37 → 0.96` / `blur(7.57 → 0.52 px)` / `+12.6 → +0.86 px` | **`0,0,0 → 2, 4, 10`** | [`stats_02_blur_entry.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_02_blur_entry.png) |
| Count finishing | `320` | `580.0` | `696.0` | `true` / `1.0` | `true` / `1.0` / `blur(0.0005 px)` / `+0.0008 px` | **`3, 6, 13`** | [`stats_03_mid_countup.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_03_mid_countup.png) |
| Centered settled | `420 → 480` | `480 → 420` | `596 → 536` | `true` / `1.0` | `true` / `1.0` / `blur(0px)` / `none` | **`3, 6, 14`** | [`stats_04_spotlight_hover.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_04_spotlight_hover.png) |
| Scroll UP then DOWN | `0 → 480` | `900 → 420` | `1036 → 536` | Stays `true` | Stays `true` / `1.0` (`no replay`) | Stays **`3, 6, 14`** | Verified (`atZeroAfter`, `at480Return`) |
| **Instant jump skip** | **`0 → 1700`** | **`-800.0`** | *(bottom `-392.6`)* | **`false`** (skipped!) | **`false` / `0` (skipped!)** | **`0, 0, 0`** | [`stats_05_jumped_past_untriggered.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_05_jumped_past_untriggered.png) |
| Reverse UP entry (`+401 ms`) | `1700 → 520` | `380.0` | — | **`true`** | **`true`** / `0.50` / `blur(6.02 px)` | **`1, 3, 7`** (`2, 4, 9` mid) | [`stats_06_upward_mid_countup.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_06_upward_mid_countup.png) |
| Reverse UP settled (`+1454 ms`) | `520` | `380.0` | — | `true` / `1.0` | `true` / `1.0` / `blur(0px)` | **`3, 6, 14`** | Verified in `upTrace` |

**Key Scroll-Velocity Finding:** Notice how scroll velocity does **not** speed up or scrub the reveal opacity/blur (`0.9s` fixed CSS transition) or the count-up (`1800ms` fixed `rAF` timer). However, an **instant scroll jump past the section (`0 → 1700 px`) completely skips both observers**, leaving `#stats` dormant (`opacity: 0`, `"0, 0, 0"`) until the user scrolls **upward** back into `#stats`, at which point both reveal and count-up fire normally from the top edge (`stats_06_upward_mid_countup.png`)! Note also why `3+` reaches its target visually earlier (`p ≈ 0.54` vs `p ≈ 0.72` for `14+`): all three use `dur = 1800 ms`, but smaller integer rounding plateaus (`Math.round(3 * 0.9) = 3` while `14 * 0.9 = 12.6 → 13`) finish stepping sooner.

---

## 7. Source-Code Implementation Map

### 7.1 Exact Excerpts from [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js)

**A. Global Pointer, Spark Cursor, Trail & Lightning (`L53–55`, `L159–223`):**
```js
// L53–55: Feature gating & shared mouse state
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer=matchMedia('(hover:hover) and (pointer:fine)').matches;
const mouse={x:innerWidth/2,y:innerHeight/2,nx:0,ny:0,vx:0,vy:0,px:innerWidth/2,py:innerHeight/2};

// L159–190: Pointer move + zigzag / spark / bolt emission
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;mouse.nx=e.clientX/innerWidth*2-1;mouse.ny=e.clientY/innerHeight*2-1},{passive:true});
if(finePointer&&!reduce){
  const cv=$('#spark-cursor'),cx=cv.getContext('2d');
  const NP=160,NB=24,TRAIL=14,WHITE='255,255,255',RED='255,32,32',DEEP='160,0,18',rnd=Math.random;
  const parts=Array.from({length:NP},()=>({x:0,y:0,vx:0,vy:0,life:0,max:1,size:1,hot:false}));
  const bolts=Array.from({length:NB},()=>({pts:[],life:0,max:1,width:1,bright:false}));
  const trail=[];
  let pi=0,bi=0,mx=-9999,my=-9999,lx=-9999,ly=-9999,energy=0,glow=0,running=false,last=0,dpr=1,raf=0;
  const size=()=>{dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr)};
  size();onRealResize(size);
  function zigzag(x,y,ang,len,out){out.length=0;const n=4+Math.floor(rnd()*4);let px=x,py=y;out.push(px,py);
    for(let i=1;i<=n;i++){const a=ang+(rnd()-.5)*1.1,step=len/n;px+=Math.cos(a)*step;py+=Math.sin(a)*step;out.push(px,py)}}
  function spark(x,y,dx,dy,e){const p=parts[pi];pi=(pi+1)%NP;
    const a=Math.atan2(dy,dx)+Math.PI+(rnd()-.5)*2.6,v=.05+rnd()*.25*(.5+e);
    p.x=x;p.y=y;p.vx=Math.cos(a)*v+dx*.02;p.vy=Math.sin(a)*v+dy*.02;p.max=p.life=250+rnd()*400;p.size=.6+rnd()*1.6;p.hot=rnd()<.15}
  function bolt(x,y,e,big){const b=bolts[bi];bi=(bi+1)%NB;
    zigzag(x,y,rnd()*6.2832,(10+rnd()*28)*(big?1.8:1)*(.6+e*.6),b.pts);
    b.max=b.life=big?160:70+rnd()*80;b.width=big?1.6:.6+rnd()*.8;b.bright=big}
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    mx=e.clientX;my=e.clientY;if(lx<-999){lx=mx;ly=my}
    const dx=mx-lx,dy=my-ly,d=Math.hypot(dx,dy);
    energy=Math.min(1.5,energy*.6+d/40);
    const now=performance.now();trail.push({x:mx,y:my,t:now});if(trail.length>TRAIL)trail.shift();
    const n=Math.min(8,Math.floor(d/6)+(rnd()<.4?1:0));
    for(let i=0;i<n;i++){const f=rnd();spark(lx+dx*f,ly+dy*f,dx,dy,energy)}
    if(rnd()<.15+energy*.4)bolt(mx,my,energy,false);
    if(d>45&&rnd()<.25)bolt(mx,my,energy,true);
    glow=Math.min(1,glow+d/120);lx=mx;ly=my;
    if(!running){running=true;last=now;raf=requestAnimationFrame(frame)}},{passive:true});
```
*(Render loop `frame(now)` spans `L197–222` in [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L197-L222)).*

**B. Reveal Observer, Sticky Nav, Count-Up & Panel Spotlight (`L155–156`, `L520–551`):**
```js
// L155–156: Section/card reveal observer
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
$$('[data-reveal]:not([data-hero])').forEach(el=>io.observe(el));

// L531–550: Count-up + frame-coalesced spotlight hover follow
const countIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;countIO.unobserve(e.target);
  const el=e.target,to=+el.dataset.count,t0=performance.now(),dur=1800;
  (function f(t){const p=clamp((t-t0)/dur,0,1);el.textContent=Math.round(to*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('[data-count]').forEach(el=>countIO.observe(el));
let _spotEl=null,_spotX=0,_spotY=0,_spotDirty=false;
addFrameTask(()=>{if(!_spotDirty)return;_spotDirty=false;
  _spotEl.style.setProperty('--mx',_spotX+'px');_spotEl.style.setProperty('--my',_spotY+'px')});
function spotlight(p){
  let L=0,TD=0;
  const rect=()=>{const r=p.getBoundingClientRect();L=r.left;TD=r.top+SCROLL_Y};
  p.addEventListener('pointerenter',rect,{passive:true});
  p.addEventListener('pointermove',e=>{
    _spotEl=p;_spotX=Math.round(e.clientX-L);_spotY=Math.round(e.clientY-(TD-SCROLL_Y));_spotDirty=true;
  },{passive:true});
}
$$('.stat-panel').forEach(spotlight);
```

### 7.2 Exact Excerpts from [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css) and [`site_dom.html`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html)
- **Cursor canvas & dead ripple CSS:** [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L41-L45)
- **Reveal transitions:** [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L69-L70)
- **Stats layout, `.stat-light`, responsive typography & hover:** [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L183-L195)
- **Reduced-motion CSS clamp:** [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L339-L341)
- **Canvas DOM & `#stats` DOM:** [`site_dom.html`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html#L33), [`site_dom.html`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html#L175-L189)

---

## 8. Timing and Rendering Model

| Effect / Component | Trigger | Start | Duration | Easing / Decay | Update Mechanism | Time Normalization | Cleanup |
|---|---|---|---|---|---|---|---|
| **Lightning Bolts (`bolts`)** | `pointermove` (`mouse`), `0.15 + 0.4e`; big (`d > 45 px`) `0.25` | Immediate (`now`) | Normal `70–150 ms`; Big `160 ms` | Linear alpha fade `life/max` × 25% `0.4` stutter | Dedicated internal `rAF(frame)` | **Delta-clamped (`dt = min(48, now-last)`)** (`0.95` energy decay `/16ms`) | Loop stops & clears canvas (`running=false`) once all `live === false` |
| **Spark Streaks (`parts`)** | `pointermove` (`mouse`), `n = min(8, floor(d/6) + .4)` | Immediate (`now`) | `250 – 650 ms` | Linear alpha/width taper `life/max`; drag `0.985^(dt/16.7)` | Dedicated internal `rAF(frame)` | **Delta-clamped (`dt = min(48, now-last)`)**; emission `d` is **event-step-dependent** (un-normalized) | Pre-allocated `NP=160` ring overwrite; self-suspends when empty |
| **Pointer Trail (`trail`)** | Every `pointermove` (`mouse`) | Immediate (`now`) | **`220 ms`** max vertex age | Linear `1 - (now - t) / 220` (`3 px → 0`) | Dedicated internal `rAF(frame)` | Wall-clock `performance.now()` (`L205`), independent of `dt` cap! | `trail.shift()` trims expired vertices; max `14` points |
| **Pointer Aura (`glow`)** | Every `pointermove` (`mouse`, `d / 120`) | Immediate (`now`) | ~`490 ms` from `1.0 → 0.02` | Exponential `glow *= 0.992^dt` | Dedicated internal `rAF(frame)` | **Delta-clamped (`dt`)** | Cut off at `glow <= 0.02` |
| **`#stats` Box Reveal** | `IntersectionObserver` `io` (`threshold: 0.15`, `-6%` bottom) | `.stats-title` `0s`; `.stats.glass` **`0.1s`** delay | **`0.9 s`** | `cubic-bezier(0.2, 0.8, 0.2, 1)` | CSS compositor transition | Wall-clock CSS transition (`0.001s` under `reduce`) | `io.unobserve(el)` (one-shot) |
| **`#stats` Count-Up (`0→3/6/14`)** | `IntersectionObserver` `countIO` (`threshold: 0.6`) | Immediate (`0s` delay) | **`1800 ms`** | Quartic ease-out `1 - (1 - p)^4` | Self-terminating per-element `rAF(f)` | True wall-clock `performance.now()` (unclamped `clamp((t-t0)/1800, 0, 1)`) | `countIO.unobserve(el)`; loop exits at `p >= 1` |
| **Panel Spotlight (`spotlight`)** | `pointerenter` (caches rect) + `pointermove` | Next frame task (`_spotDirty`) | `--lo`: **`0.4s`** CSS transition (`0.35 → 1`) | Position instantaneous to coalesced frame; opacity linear/ease CSS | Central `addFrameTask` coalescing | Single write per rendered frame | Runs while global frame driver runs |

---

## 9. Performance and Responsive Behavior

### 9.1 Architectural Optimizations Observed in Source
- **Zero-Allocation Ring Buffers & Self-Suspending rAF:** `#spark-cursor` pre-allocates `160` particles and `24` bolt slots once on boot and **cancels its own `rAF` loop whenever the pointer sits idle** (`running = false`), yielding `0%` CPU/GPU cost at rest (proven in Exp 01: `nz = 0` at `500–3000 ms`).
- **DPR Ceiling & Canvas Size Guard:** Canvas pixel dimensions clamp `dpr = Math.min(devicePixelRatio || 1, 2)` and only resize on `onRealResize`. Note however that full-viewport `clearRect` + `shadowBlur` (`8`/`14 px` over red strokes) can increase fill-rate load on high-DPR displays during rapid continuous circular motion.
- **Spotlight Layout-Thrash Avoidance:** Previously reading `getBoundingClientRect()` per pointer event, `spotlight()` (`L535–550`) caches `L` and `TD = r.top + SCROLL_Y` on `pointerenter` and coalesces CSS `--mx`/`--my` writes to once per frame via `_spotDirty` inside `addFrameTask`.
  - **Subtle Bug Found in Shared Singleton `_spotEl` (`L539–547`):** `_spotEl`, `_spotX`, `_spotY`, `_spotDirty` are module-level singletons! Only the **last** panel receiving a `pointermove` inside a single frame flushes `--mx`/`--my`; practically benign for a single physical pointer unless rapidly crossing borders within `< 16.6 ms`.

### 9.2 Mobile / Touch Emulation (`390×844`, `hover:none`)
Measured directly via live mobile/touch emulation ([`stats_mobile_390x844.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_mobile_390x844.png)):
- **Cursor Suppression:** `finePointer === false`, `body` cursor resets to `'auto'`, `#spark-cursor` never runs `size()` (remains `300×150`), and dispatching touch/mouse moves yields **`0` drawn pixels**.
- **`#stats` 3-Column Retention:** `.stats` keeps `grid-template-columns: repeat(3, 1fr)` at **`116.22 × 163 px` per panel** (`390px` viewport). `.stat-fig` scales cleanly via `container-type: inline-size` (`font-size: clamp(2.6rem, 30cqi, 8rem)`) down to its **`41.6 px` (`2.6 rem`) floor**, while labels cleanly wrap to two lines without horizontal overflow.
- **Mobile Spotlight Fallback:** `@media (hover:none)` (`site_styles.css` L188) raises `--lo` from desktop `.35` to **`.75`** centered top-middle (`50%, 0%`) so `.stat-light` permanently illuminates cards without hover (again subtly tinting the numbers pink).

### 9.3 Accessibility / `prefers-reduced-motion: reduce` (`1440×900`)
Measured directly on a fresh navigation with `prefers-reduced-motion: reduce`:
- **`#spark-cursor`:** Completely disabled (`finePointer && !reduce` evaluates false; `300×150` untouched canvas; **`0` pixels** drawn during rapid horizontal sweeps).
- **Reveal Transitions:** CSS [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L339-L341) sets `transition-duration: 0.001s`, snapping `[data-reveal]` from blurred hidden to `.in` instantaneously on scroll entry.
- **Inconsistency Found (`countIO` ignores `reduce`):** `countIO` (`L531–534`) does **not** check `if (reduce)`! Under `prefers-reduced-motion: reduce`, `[data-count]` numbers **still animated continuously over `1800 ms`** (`["1","1","3"]` at `200 ms` → `["3","6","14"]` settled), unlike `#bokeh` (static 1 frame) and `#spark-cursor` (off).

---

## 10. Observed vs Source-Confirmed vs Inferred Findings

| Category | Finding | Verification Method |
|---|---|---|
| **Observed + Measured** | Original Recording 06 starts mid-page with `#stats` already settled; panel 2 hovers pinkish at `21.6–22.0s`; diagonal burst `23.32–23.64s`; starburst `24.52–24.76s` | Direct pixel audit & frame extraction across `0.00–25.674 s` of `06_spark_cursor_lightning_and_stats.mp4` |
| **Observed + Measured** | Stationary cursor draws `0` canvas pixels (`500–3000 ms`); slow (`2.5 px/ev`) draws `~603 px` glow/sparks (`0` big bolts); fast (`48–56 px/ev`) draws `18.7k–21.9k px`, `932–1370` white-hot pixels | Live Experiments 01–10 pixel counts (`cx.getImageData`) + PNG/MP4 captures |
| **Observed + Measured** | `180°` reversal produces no total-area surge (`16,699` vs `16,635 px`) yet boosts white-hot overlap `+36%` (`676 → 919 px`); `"6"` tints pink during `.stat-panel:hover` | Exp 06 pixel comparison + Exp `stats_04_spotlight_hover.png` |
| **Observed + Measured** | `.stats-title` triggers `.in` at `scrollY ≈ 165.3 px`, `.stats.glass` at `scrollY ≈ 225.3 px`; numbers count up `0→2,4,10→3,6,13→3,6,14` during/after blur fade; jump `0→1700` skips both observers until scrolling upward to `520` | Live scroll threshold logging (`stats_slow_progressive_reveal.mp4`, `stats_fast_jump_and_upward_reveal.mp4`) |
| **Observed + Measured** | Mobile `390×844` touch sets `--lo: .75`, keeps 3 columns (`41.6px` font), `spark-cursor` `0 px`; `prefers-reduced-motion: reduce` disables sparks & blur fade (`0.001s`) yet still runs `1800 ms` `countIO` | Live DevTools `emulate` tests on isolated fresh tabs (`pageId 10`) |
| **Source-Confirmed** | Exact pool capacities (`NP=160, NB=24, TRAIL=14`), `d > 45` big-bolt threshold (`0.25`), `1.1 rad` zigzag scatter, `0.985` spark drag, `dt = min(48, now-last)`, `1800 ms` quartic count-up, `io` (`0.15, -6%`), `countIO` (`0.6`) | Verbatim reading of [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js), [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css), [`site_dom.html`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html) |
| **Source + Live Confirmed** | `.pf-ripple` CSS and `window.sparkBurst()` exist in shipped source but are dead/uncalled on click or form submit | Grep across entire `site_script.js` + click test (`rippleCountOnClick: 0`) |
| **Inferred** | Apparent branching in human bursts (e.g. `orig06_fine_t23.32.png`) results from rapid consecutive bolts sharing an inflection region rather than true child branching inside `zigzag()` | Deduced from `zigzag()` producing one linear `4–7` vertex `b.pts` array combined with burst frame geometry |

---

## 11. Unknowns and Limitations

1. **OS Hardware Pointer Visibility:** Chrome DevTools `screencast` and `take_screenshot` do not composite the native/custom SVG mouse arrow onto captured PNG/MP4 frames. All cursor locations during bursts are documented via script coordinates and radial glow/bolt anchor centers; exact SVG arrow shape (`22×22` polygon) is source-confirmed from [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L42).
2. **Real High-Hz Hardware Mouse Polling Variances:** Controlled Experiments 02–10 dispatched synthetic `pointermove` steps at ~`18–25 ms` intervals (`37–55 Hz`), which matches typical `60 Hz` browsers closely (`meanStepPx` strictly exact) but does not test `1000 Hz` gaming mice (where smaller `d` per millisecond-level event would reduce big-bolt `d > 45` triggers proportionally unless browser event coalescing groups moves per frame).
3. **Throttled `dt` During Canvas Pixel Readback & Screencast Recording:** Calling full-frame `cx.getImageData(0, 0, 1440, 900)` synchronous readbacks during Exp 08 telemetry (and DevTools MP4 screencast encoding) lowered active `rAF` tick rate, triggering `dt = Math.min(48, now - last)` time dilation (`951 ms` decay observed vs `~650 ms` theoretical wall-clock lifetime at unthrottled `60 Hz`, though standalone `rAF` verification without readback confirmed true `60.0 FPS` idle/page performance).
4. **Original Clip `scrollY` Exact Value:** [`06_spark_cursor_lightning_and_stats.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/06_spark_cursor_lightning_and_stats.mp4) was recorded before this session at an unlogged scroll offset visually matching `scrollY ≈ 540 px` (inferred from matching shard bottom height & `"CAMPAIGNS."` baseline height against calibrated `scrollY = 480` and `520` screenshots).

---

## 12. Evidence Inventory

All prior `42` top-level evidence files under [`scratch/evidence/`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence) and all existing portfolio/report files remain untouched. Temporary batch extractor helpers were removed after extraction. All new assets reside strictly under [`recording_06_evidence/`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence):

### 12.1 Prior Reference Screenshots & Original Video Frames (`orig_06_frames/`)
- Existing reference screenshots reviewed: [`img_02_desktop_stats_at_a_glance.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/img_02_desktop_stats_at_a_glance.png), [`img_25_desktop_stats_panel_spotlight.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/img_25_desktop_stats_panel_spotlight.png)
- Extracted timeline frames (`41` PNGs in [`orig_06_frames/`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames)), including key keyframes:
  - [`orig06_00_t0.00.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_00_t0.00.png), [`orig06_02_t1.80.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_02_t1.80.png), [`orig06_fine_t5.35.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t5.35.png), [`orig06_07_t8.80.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_07_t8.80.png), [`orig06_fine_t9.95.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t9.95.png)
  - [`orig06_17_t21.40.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_17_t21.40.png), [`orig06_19_t22.00.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_19_t22.00.png), [`orig06_fine_t22.80.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t22.80.png), [`orig06_fine_t23.00.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t23.00.png)
  - Burst 1: [`orig06_fine_t23.32.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t23.32.png), [`orig06_21_t23.40.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_21_t23.40.png), [`orig06_fine_t23.48.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t23.48.png), [`orig06_fine_t23.56.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t23.56.png)
  - Burst 2: [`orig06_fine_t24.44.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t24.44.png), [`orig06_fine_t24.52.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t24.52.png), [`orig06_23_t24.60.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_23_t24.60.png), [`orig06_fine_t24.68.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_fine_t24.68.png), [`orig06_25_t25.63.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/orig_06_frames/orig06_25_t25.63.png)

### 12.2 Controlled Cursor Experiments (`experiments/` — `10` MP4s + `16` PNGs)
- [`exp_01_stationary.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_01_stationary.mp4) & [`exp_01_stationary.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_01_stationary.png)
- [`exp_02_slow_horizontal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_02_slow_horizontal.mp4), [`exp_02_slow_horizontal.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_02_slow_horizontal.png), [`exp_02_slow_horizontal_peak.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_02_slow_horizontal_peak.png)
- [`exp_03_fast_horizontal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_03_fast_horizontal.mp4) & [`exp_03_fast_horizontal.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_03_fast_horizontal.png)
- [`exp_04_slow_vertical.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_04_slow_vertical.mp4) & [`exp_04_slow_vertical.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_04_slow_vertical.png)
- [`exp_05_fast_diagonal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_05_fast_diagonal.mp4), [`exp_05_fast_diagonal.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_05_fast_diagonal.png), [`exp_05_fast_diagonal_topleft.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_05_fast_diagonal_topleft.png)
- [`exp_06_rapid_reversal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_06_rapid_reversal.mp4), [`exp_06_rapid_reversal.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_06_rapid_reversal.png), [`exp_06_rapid_reversal_mid.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_06_rapid_reversal_mid.png)
- [`exp_07_circular.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_07_circular.mp4), [`exp_07_circular.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_07_circular.png), [`exp_07_circular_arc.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_07_circular_arc.png)
- [`exp_08_abrupt_stop.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_08_abrupt_stop.mp4), [`exp_08_abrupt_stop_peak.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_08_abrupt_stop_peak.png), [`exp_08_abrupt_stop.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_08_abrupt_stop.png)
- [`exp_09_hero_to_background.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_09_hero_to_background.mp4) & [`exp_09_hero_to_background.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_09_hero_to_background.png)
- [`exp_10_nav_interactive.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_10_nav_interactive.mp4), [`exp_10_nav_interactive.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_10_nav_interactive.png), [`exp_10_nav_interactive_sweep.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/experiments/exp_10_nav_interactive_sweep.png)

### 12.3 Statistics Reveal & Responsive Captures (`stats_reveal/` — `2` MP4s + `7` PNGs)
- [`stats_slow_progressive_reveal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_slow_progressive_reveal.mp4), [`stats_fast_jump_and_upward_reveal.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_fast_jump_and_upward_reveal.mp4)
- [`stats_01_before_scroll.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_01_before_scroll.png), [`stats_02_blur_entry.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_02_blur_entry.png), [`stats_03_mid_countup.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_03_mid_countup.png), [`stats_04_spotlight_hover.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_04_spotlight_hover.png), [`stats_05_jumped_past_untriggered.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_05_jumped_past_untriggered.png), [`stats_06_upward_mid_countup.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_06_upward_mid_countup.png), [`stats_mobile_390x844.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/recording_06_evidence/stats_reveal/stats_mobile_390x844.png)
