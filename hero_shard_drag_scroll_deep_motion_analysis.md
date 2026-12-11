# Hero Shard Drag & Scroll Explosion — Deep Motion Analysis (Recording 03)

**Subject:** Continuous frame-by-frame & technical reverse-engineering of Recording 03 ([`03_hero_shard_drag_and_scroll_explode.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/03_hero_shard_drag_and_scroll_explode.mp4)) on [`https://main.d3qhaxkbkr95rp.amplifyapp.com/`](https://main.d3qhaxkbkr95rp.amplifyapp.com/).  
**Scope:** Pure observational and source-confirmed reverse-engineering at `1440×900` desktop viewport. No source code modifications or implementation changes.

---

## 1. Recording Overview & Capture Telemetry

- **Source Recording:** [`03_hero_shard_drag_and_scroll_explode.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/03_hero_shard_drag_and_scroll_explode.mp4) (`4,932,797` bytes, `1440×900`, `av01` fragmented MP4 across `9` `moof` boxes, `497` total video samples, duration `24.032 s`).
- **Measured Frame Cadence Across Recording:**
  - `moof[0..6]` (`0.000 s – 18.281 s`, idle + ambient hover loop): `20.8 – 24.5 FPS`.
  - `moof[7]` (`18.293 s – 23.115 s`, `60` samples — drag pull, release spring-back, and main scroll explosion): `12.4 FPS` (~`80.6 ms` average capture step due to headless capture overhead during simultaneous pointer sparks, SVG filters, and scroll compositing).
  - `moof[8]` (`23.149 s – 24.032 s`, `17` samples — post-scroll inertial settling): `19.3 FPS`.
- **Supporting Evidence Files Inspected:**
  - Rendered hero & SVG DOM telemetry: [`site_dom.html`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html)
  - Styling & layout rules: [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css)
  - Animation, drag, physics & explosion runtime logic: [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js)
  - Extracted `1440×900` PNG keyframe strip (`20` frames spanning `18.75s – 23.86s`): [`shard_frames/`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/)

---

## 2. Complete Chronological Motion Breakdown (`0.000 s → 24.032 s`)

1. **Idle Hero Composition (`0.000 s – 18.75 s`, e.g., [`f_18_75s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_18_75s.png)):**
   - The page is already past the initial glitch preloader and `1.5 s` shard entrance (`scrollY = 0`).
   - All five geometric glass shards (`#sh0`–`#sh4`) form an assembled `1325×586` widescreen portrait panel inside `#banner`, separated by dark beveled grooves.
   - Subtle ambient life runs continuously behind/within the still hero: tiny red bokeh particles drift slowly outward across `.bg-layer`, the vertical `SCROLL` pill animates its red dot downward on a `1.6 s` loop, and each shard exhibits imperceptibly gentle sinusoidal vertical floating (`bob = sin(t * 1.1 + i * 1.7) * 3 px`).

2. **Rapid Pointer Sweep & `#spark-cursor` Ignition (`18.89 s – 19.44 s`, [`f_19_24s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_24s.png) → [`f_19_44s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_44s.png)):**
   - As the cursor sweeps rapidly up from the lower hero toward the upper-center face triangle (`#sh2`), the full-viewport `#spark-cursor` canvas (`z-index: 150`) draws glowing red-and-white jagged lightning bolts, velocity-aligned spark streaks (visible over the `SCROLL` badge and suit chest at `19.24 s`, and streaking steeply diagonally upward past `#sh2`'s hair and `.nav` at `19.44 s`), plus a soft crimson radial cursor halo.
   - Concurrently, `#banner` applies subtle 3D perspective tilt toward the moving pointer, and `#sh2`'s outline brightens with white-pink rim lighting (`.rim`, `.rimGlow`, `.bevel`) and surface glare as hover engages.

3. **Shard Drag Acquisition & Peak Pull (`19.44 s – 20.50 s`, [`f_19_44s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_44s.png) → [`f_19_75s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_75s.png) → [`f_20_12s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_12s.png) → [`f_20_50s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_50s.png)):**
   - Pressing down on `#sh2`'s `<path class="hit">` captures the pointer (`setPointerCapture`) and switches cursor feedback to `grabbing`.
   - At `19.44 s`, `#sh2` begins shifting slightly upward-left, then sweeps downward and to the left across `19.75 s – 20.50 s`, reaching its recorded peak displacement (`dx ≈ -149.75 px`, `dy ≈ +119.81 px`, `z ≈ +20 px`, tilted slightly by `rotateZ(-1.2°) rotateY(-2.5°) rotateX(-2°)` during velocity motion).
   - Pulling `#sh2` out of its socket exposes raw dark `#050507` space inside the vacated triangular gap (directly proving there is no duplicate portrait behind the shards). Meanwhile, the other four shards (`#sh0`, `#sh1`, `#sh3`, `#sh4`) remain completely stationary, and `#heroCopy` (`"PERFORMANCE MARKETER"` and `"growth stories."`) stays cleanly **in front of** `#sh2` (`z = 40 px` vs `#sh2` at `z = 12–20 px`).
   - While held still at peak offset (`20.12 s – 20.50 s`), the `#spark-cursor` lightning bolts/sparks extinguish completely, leaving only `#sh2`'s intense white/red edge rim, glare wash, and `±1 px` red/cyan chromatic edge fringes (`.chR`/`.chB`).

4. **Release & Underdamped Spring Snap-Back (`~20.50 s – 21.22 s`, [`f_20_50s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_50s.png) → [`f_20_78s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_78s.png) → [`f_20_94s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_94s.png) → [`f_21_22s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_22s.png)):**
   - Upon pointer release, `st.drag` flips `false` and the per-frame spring (`v += -d * 0.07; v *= 0.82`) pulls `#sh2` straight back toward `(0, 0)`.
   - By `20.78 s`, `#sh2` has sprung roughly halfway back toward its resting triangular seat, rim glow still bright white.
   - By `20.94 s`, `#sh2` sits nearly flush back in place (still slightly low/left by a few pixels, chin tip kissing the center Y-seam groove).
   - By `21.22 s`, `#sh2` is re-seated cleanly in the mosaic with only a faint trailing white rim halo decaying via `lerp(..., 0.1)`. Note that because `moof[7]` rendered at `~12.4 FPS` (`~80.6 ms/rAF`) and the spring is **not `dt`-normalized**, the snap-back takes `~0.6–0.7 s` in the captured video (matching ~7–9 discrete spring ticks), whereas at 60 Hz it snaps back ~4.8× faster (`~133 ms` to first crossing, `~533 ms` to settle within `2%`).

5. **Scroll-Triggered Explosion Onset (`21.22 s – 21.72 s`, [`f_21_38s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_38s.png) → [`f_21_55s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_55s.png) → [`f_21_72s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_72s.png)):**
   - Scrolling begins immediately after `#sh2` returns (`21.22 s → 21.38 s`). At `21.38 s`, `#sh2`'s top edge already lifts ~12–15 px above `#sh1`/`#sh3` while moving forward (`+Z`) and clockwise (`+rz`).
   - By `21.55 s – 21.72 s`, all five shards visibly split outward along distinct 3D radial vectors while advancing toward the camera (`+Z` within `perspective: 1600px`):
     - `#sh0` slides left and banks right-edge-forward (`ry > 0`);
     - `#sh1` lifts upward and tilts top-away (`rx < 0`);
     - `#sh2` surges most aggressively forward-up-right (`fly.z = +482.50 px`), passing *behind* the fixed translucent `<nav>` bar (`z-index: 50`) in [`f_21_72s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_72s.png);
     - `#sh3` flies outward right and turns inward (`ry < 0`);
     - `#sh4` drops slightly down-right last (`ps` lags by `0.14`).
   - Simultaneously at `21.72 s`, `"AT A GLANCE"` and the top of `#stats` (`3+`, `6`, `14+`) enter from the bottom edge of the viewport and begin their `1800 ms` count-up (`countIO`).

6. **Hero Copy Dissolution & Navbar Auto-Hide (`22.00 s – 22.48 s`, [`f_22_00s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_22_00s.png) → [`f_22_23s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_22_23s.png) → [`f_22_48s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_22_48s.png)):**
   - `#heroCopy` accelerates away faster than the shards (`cp = clamp(p * 1.4, 0, 1)`), drifting left (`-120 px * cp`), up (`-40 px * cp`), and **forward toward the camera** (`40 → 130 px` Z), which visibly enlarges `"SANTHOSH M"` as it fades out behind the top navbar (`22.00 s`), leaves only ghosted traces at `22.23 s`, and disappears completely by `22.48 s`.
   - Between `22.23 s` and `22.48 s`, downward scroll crosses `y > 300`, adding `.hide` to `<nav>` so the pill retracts smoothly upward (`translateY(-120%)`, `0.5 s` cubic-bezier).
   - At `22.48 s`, `#stats` (`3+` Years of Experience, `6` Core Services, `14+` Marketing Tools) finishes climbing into full view while `#sh4` (the suit/white-shirt torso shard) remains suspended prominently near the top-right because of its stagger delay (`i * 0.035 = 0.14`) and high opacity.

7. **Clipping, Scroll Handoff & Exponential Damper Settle (`22.72 s – 24.032 s`, [`f_22_72s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_22_72s.png) → [`f_23_86s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_23_86s.png)):**
   - `#hero` is not pinned (`position: relative; height: 100svh = 900px; overflow: hidden`). As document scroll reaches its final landing position (`scrollY = 700 px`, leaving the bottom `200 px` of `#hero` visible at the top of the screen, demarcated by `#stats`'s `1 px` `border-top` just under the `SCROLL` indicator), `#sh0`'s faint corner exits top-left (`22.72 s`) and only `#sh4` remains clearly legible along `#hero`'s lower-right clip edge.
   - `"FEATURED WORKS / CAMPAIGNS."` and `"Ask For Detailed Case Studies"` enter cleanly at the bottom (`22.72 s – 23.08 s`).
   - Crucially, between [`f_23_08s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_23_08s.png), [`f_23_32s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_23_32s.png), and [`f_23_86s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_23_86s.png), the scrollbar thumb and `SCROLL` badge stop moving vertically (`scrollY = 700 px`), **yet `#sh4` continues gliding right and tilting closer into its top-right resting spot** — direct visual proof of the `spP` exponential scroll damper (`1 - exp(-dtH * 5.5)`, `τ ≈ 181.8 ms`).

---

## 3. Hero Shard System Breakdown (All 5 Shards)

### 3.1 Spatial Architecture & Mosaic Construction
- **Banner Geometry (`1440×900` viewport):**
  - `#hero`: `height: 100svh` (`900px`), `overflow: hidden`.
  - `.banner-wrap`: inset `left/right: 3.5%`, `top: 88px`, `bottom: 6%`, establishing `perspective: 1600px` and `perspective-origin: 50% 45%`.
  - `.banner`: `aspect-ratio: 1775 / 785` (`2.2611`), constrained to `max-width: calc((100svh - 88px - 6svh) * 2.2611)`, rendering at **`1325×586` px** (`site_dom.html`). Uses `transform-style: preserve-3d` so all shards and `#heroCopy` inhabit a shared 3D space.
- **Mosaic Partitioning (`site_script.js` L362–406):**
  - Each polygon in `SHARD_POLYS_DESKTOP` is scaled to `1325×586` px, shrunk inward along edge normals by **`3 px`** (`mobile ? 2.5 : 3`) via `insetPoly()` to carve crisp `~6 px` dark diagonal/vertical trenches between adjacent tiles, and rounded at every corner with quadratic Bézier arcs of radius **`22 px`** (`mobile ? 14 : 22`, clamped to `edgeLength / 2.2`).
  - **Responsive Finding:** Although `SHARD_POLYS_MOBILE` (a 4-shard alternative) is defined at `L369–374`, `buildShards()` explicitly bypasses it on all viewports (`L397`: *"picture is drawn with this exact tile layout, so it is used on every screen size"*), applying CSS-only stacking tweaks below `768px` instead.
  - **Single-Layer Image Clipping:** Every `<svg class="shard">` is sized to the full `1325×586` banner (`position: absolute; left: 0; top: 0`) and draws the exact same `HERO_ART` WebP bitmap clipped inside `<clipPath id="sh{i}c">`. Pulling a shard therefore never leaves a ghost underneath — it opens a clean hole to the fixed `.bg-layer` behind `#hero`.

### 3.2 Individual Analysis of Shards `#sh0` – `#sh4`

All geometric values below are exact calculations from `SHARD_POLYS_DESKTOP` (`site_script.js` L362–436) at `W = 1325, H = 586` (`transform-origin` cross-checked to `0.001 px` against `site_dom.html` L53–137):

| Shard ID | Visual Role / Artwork Content | Polygon Vertices | Inset BBox `[x, y]` & Area (`1325×586`) | `transform-origin` `(cx, cy)` & Normalized `(cxn, cyn)` | Rest `z` (`i×6`) & DOM Paint Index | `seed` | Scroll Explosion Vector `fly` (`x, y, z` px; `rz, ry, rx` deg) | Distinct Visual Role During Interaction & Scroll |
| :--- | :--- | :---: | :--- | :--- | :---: | :---: | :--- | :--- |
| **`#sh0`** | Leftmost hero canvas behind `"SANTHOSH M"` headline, kicker, CTAs & left red rim | 5 (`pentagon`) | `x: [3.0 .. 584.5]`<br>`y: [3.0 .. 583.0]`<br>`263,842 px²` (`34.0%`) | `(257.964, 306.634)`<br>`(-0.3053, +0.0233)` | `0 px`<br>(DOM index `4` — *last* child before `#heroCopy`) | `0.21` | `x: -332.78`, `y: -23.17`, `z: +223.50`<br>`rz: -11.600°`, `ry: +15.265°`, `rx: +0.931°` | **Largest slab.** Moves **first** on scroll (`ps = p`), sweeps sharply left, banks right-edge forward (`+15.265° Y`), clears text zone early, and fades fastest (`op = 0.024` at `p = 1.2`). |
| **`#sh1`** | Upper-center-left dark trapezoid (crimson light-arc & dark atmospheric depth) | 4 (`quad`) | `x: [290.2 .. 898.4]`<br>`y: [3.0 .. 350.5]`<br>`116,198 px²` (`15.0%`) | `(617.042, 155.824)`<br>`(-0.0343, -0.2341)` | `6 px`<br>(DOM index `3`) | `0.58` | `x: -14.88`, `y: -107.44`, `z: +353.00`<br>`rz: +3.200°`, `ry: +1.715°`, `rx: -9.364°` | Frames `"M"`/chin left flank; shoots almost straight **up & forward** (`-107 px Y`, `+353 px Z`) while tilting top-away (`-9.364° X`), opening the central upper sky. |
| **`#sh2`** | **Hero Portrait Focal Shard** — inverted triangle framing Santhosh's face, hair & jawline | 3 (`triangle`) | `x: [698.1 .. 1062.7]`<br>`y: [3.0 .. 256.2]`<br>`46,154 px²` (`5.9%`) | `(891.099, 87.401)`<br>`(+0.1725, -0.3509)` | `12 px`<br>(DOM index `2`) | `0.95` | `x: +245.27`, `y: -121.43`, `z: +482.50`<br>`rz: +18.000°`, `ry: -8.626°`, `rx: -14.034°` | **Smallest (`5.9%`) & highest kinetic shard.** Gets dragged & sprung in Rec 03 (`19.44s–21.22s`). Has largest `seed` (`0.95`), highest `+Z` lunge (`+482.5 px`), strongest spin (`+18° Z`, `-14° X`), flying up-right across `<nav>` toward the viewer. |
| **`#sh3`** | Right-flank tall wedge (crimson mist, laser diagonal highlight, suit shoulder edge) | 5 (`pentagon`) | `x: [925.7 .. 1322.0]`<br>`y: [3.0 .. 583.0]`<br>`178,211 px²` (`23.0%`) | `(1155.047, 290.396)`<br>`(+0.3717, -0.0044)` | `18 px`<br>(DOM index `1`) | `0.32` | `x: +298.56`, `y: -23.82`, `z: +262.00`<br>`rz: -7.200°`, `ry: -18.587°`, `rx: -0.178°` | Hinges cleanly out to the right (`+298.56 px X`) and pitches strongly inward (`-18.587° Y`) like an opening glass door, clearing the right stage early. |
| **`#sh4`** | Lower-center torso & blazer/white-shirt base shard (`1/3` width center-right) | 4 (`trapezoid`) | `x: [445.9 .. 1107.4]`<br>`y: [291.7 .. 583.0]`<br>`123,594 px²` (`15.9%`) | `(768.698, 455.632)`<br>`(+0.0801, +0.2775)` | `24 px`<br>(DOM index `0` — *first* child in DOM!) | `0.69` | `x: +110.13`, `y: +161.56`, `z: +391.50`<br>`rz: +7.600°`, `ry: -4.007°`, `rx: +11.101°` | **Highest resting depth (`24 px Z`) & latest explosion onset (`ps = p - 0.14`).** Drops down-right while pitching bottom-forward (`+11.1° X`), acting as the sole lingerer framing `#stats` from `22.48 s → 23.86 s`. |

*(Note: Combined shard polygon area covers `93.8%` of `1325×586`; the remaining `6.2%` forms the dark rounded interstices.)*

### 3.3 Text-to-Shard Spatial Relationship
- `#heroCopy` sits inside `.banner` as the final sibling after all five `.shard` SVGs (`site_dom.html` L159), with CSS `z-index: 5; transform-style: preserve-3d` and runtime inline transform `translate3d(0, 0, 40px)` at rest (`L504`: `tz = 40 + cp * 90`).
- Because `#sh0`–`#sh4` sit at `z = 0..24 px` at rest, `#heroCopy` floats `16–40 px` physically in front of the entire glass mosaic. During drag in [`f_19_75s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_75s.png), [`f_20_12s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_12s.png), and [`f_20_50s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_50s.png), `#sh2` slides cleanly **underneath** `"PERFORMANCE MARKETER"` (`"ETER"`) and `"growth stories."`, keeping typography crisp and legible on top of Santhosh's portrait.

---

## 4. Drag Interaction, Independence & Spring Physics Analysis

### 4.1 Pointer Capture & Mapping (`f_19_24s` – `f_20_50s`)
1. **Hit Isolation:** `.shard` sets `pointer-events: none` (`site_styles.css` L129), while `<path class="hit" fill="transparent">` inside each SVG sets `pointer-events: all; cursor: grab` (`L130`), restricting drag initiation to the exact rounded silhouette.
2. **Coordinate Mapping (`site_script.js` L442–443):**
   - `pointerdown`: captures pointer (`hit.setPointerCapture(e.pointerId)`), sets `st.drag = true`, adds `.dragging` (`cursor: grabbing`), and anchors origin `ox = e.clientX - st.dx`, `oy = e.clientY - st.dy` so re-grabbing a mid-spring shard preserves offset continuity without snapping to the cursor.
   - `pointermove`: computes raw viewport offset `nx = e.clientX - st.ox`, `ny = e.clientY - st.oy`, instantaneous per-event displacement velocity `vx = nx - dx`, `vy = ny - dy`, and sets `dx = nx, dy = ny`.
3. **Dynamic Drag Depth & Tilt (`L476–479`):**
   - Translation mixes raw pointer pull (`s.dx, s.dy`) directly in banner pixels (`-149.75 px, +119.81 px` measured at peak on `#sh2`).
   - Horizontal velocity extrudes depth forward across stack tiers: `sep = 6 + Math.abs(s.vx) * 0.4`, `tz = s.i * sep + ...`. At peak recorded DOM telemetry (`peakDragTransform`: `translate3d(-149.75px, 119.81px, 20px) rotateZ(-1.2deg) rotateY(-2.5deg) rotateX(-2deg)`), `#sh2` (`i = 2`) stepped from `z = 12 px` (`sep = 6`) up to `z = 20 px` (`sep = 10`, matching `|vx| = 10 px/step`).
   - Instantaneous drag velocity tilts the shard into motion (`rz += s.vx * 0.12`, `ry += s.vx * 0.25`, `rx -= s.vy * 0.25`), giving physical aerodynamic banking while moving (`rotateZ -1.2°, rotateY -2.5°, rotateX -2°` for `vx = -10, vy = +8`), returning toward flat orientation while held stationary (`f_20_12s` / `f_20_50s`).

### 4.2 Shard Independence vs Shared Coupling
- **Strict Drag Independence (Observed & Confirmed):** In [`f_19_44s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_44s.png) through [`f_21_22s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_22s.png), pulling `#sh2` has **zero effect** on `#sh0`, `#sh1`, `#sh3`, or `#sh4` — neighbor tiles stay completely still, with `dx/dy/vx/vy` isolated per `st` state object.
- **Shared Global Couplings:**
  1. **Parent `#banner` Tilt:** `rotateY(tilt.x * 6deg) rotateX(-tilt.y * 5deg)` (`tilt` lerps toward `mouse.nx/ny` at factor `0.05` per frame), rotating all 5 shards and `#heroCopy` as one 3D plane.
  2. **Subtle Per-Shard Micro-Parallax:** `tx += tilt.x * s.cx * 14`, `ty += tilt.y * s.cy * 10` adds tiny edge depth shifts.
  3. **Global Pointer Lighting:** `mouse.x, mouse.y` feeds directional glare and radial rim intensity across every shard simultaneously based on distance from each shard's center `(px, py)` (strongest near `#sh2` when hovered/dragged).

### 4.3 Post-Release Spring Physics & Refresh-Rate Dependence
- **Implemented Discrete Integrator (`L474`):**
  ```js
  if (!s.drag) {
    s.vx += -s.dx * 0.07;
    s.vy += -s.dy * 0.07;
    s.vx *= 0.82;
    s.vy *= 0.82;
    s.dx += s.vx;
    s.dy += s.vy;
  }
  ```
- **Mathematical Characteristics (Exact Eigenanalysis):**
  - Transition eigenvalues `λ = 0.8813 ± 0.2081j`, magnitude `|λ| = √0.82 ≈ 0.90554`, phase angle `0.2319 rad` (`13.29°/tick`).
  - Effective damping ratio **`ζ ≈ 0.3934` (underdamped harmonic spring)** with natural period **`27.10` ticks**.
  - Starting from rest at release (`v₀ = 0, d₀ = 1`): crosses `0` at **tick 8** (`d/d₀ = +0.0010`), overshoots opposite direction peaking at **tick 13** (`d/d₀ = -0.2628`, ~26% opposite kick of `(+39.35 px, -31.49 px)` from `(-149.75, +119.81)`), crosses back `+6.8%` around tick 27, drops below `5%` after **tick 29**, and settles within `2%` (`< 3 px`) after **tick 32**.
- **Critical Timing Distinction (Observed Capture vs Live 60 Hz Desktop):**
  - Because `L474` omits `dt` normalization, spring duration scales linearly with `requestAnimationFrame` rate:
    - At **60 Hz** (`16.7 ms/tick`): zero-crossing occurs at `~133 ms`, peak opposite overshoot at `~217 ms`, `2%` settle at **`~533 ms`**.
    - During **Recording 03 (`12.4 FPS` video encoding in `moof[7]`, `~80.6 ms/frame`)**: frames [`f_20_50s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_50s.png) → [`f_20_78s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_78s.png) (~50% return) → [`f_20_94s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_94s.png) (~85–90% return) → [`f_21_22s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_22s.png) (seated back in socket with residual fading rim) span **`~0.6–0.7 s`** (`~7–9` frames matching ticks `4–8` under slower frame delivery). Notice the initial return from `20.50 s → 21.22 s` does **not** display a large opposite overshoot at the sampled timestamps (either sitting right around first arrival or having damped across intermediate rAF ticks before `21.22 s`).

### 4.4 Cursor, Glare, Rim Lighting & Chromatic Aberration Stack
1. **Canvas `#spark-cursor` (`site_script.js` L160–222):** Tracks mouse delta to spawn crimson/white radial glow, a `220 ms` 14-point trail, additive `'lighter'` spark streaks (`160` pooled particles), and flickered multi-segment jagged lightning bolts (`24` pooled bolts, clearly visible streaking diagonally across `#sh4` and `#sh2` in [`f_19_24s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_24s.png) and [`f_19_44s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_44s.png)).
2. **8-Layer SVG Glass Material Per Shard (`L408–429`, `L484–501`):**
   - `L1` Background shadow path (`#0a0608`, `<feDropShadow dy="18" stdDeviation="18" flood-opacity="0.7">`).
   - `L2` Clipped portrait `<image class="art">` + `.sheen` gradient sliding horizontally with `tilt.x`.
   - `L3` Dynamic directional `.glare` (`mix-blend-mode: screen`), rotating `<linearGradient>` coordinates `(x1, y1 → x2, y2)` smoothly along pointer vector `(ux, uy)` (lerped `0.12` toward lagged cursor minus centroid; defaults to `(-0.6, -0.8)` when distance `< 10 px`). Opacity ramps `0.3 + hv*0.7 + near*0.3` (capped at `1.0`).
   - `L4` Static specular glass border (`1.4 px` gradient `#fff → #ff4a5a → #fff`).
   - `L5` Soft crimson outer neon contour (`#ff2a3b`, `opacity: 0.12`, `stroke-width: 4`, `blur(3px)`).
   - `L6` Horizontal **chromatic aberration split** (`.chR` red `#ff3b4e` at `-1 px X`, `.chB` cyan `#38d0ff` at `+1 px X`, `mix-blend-mode: screen`, `opacity = s.hv * 0.3`). Visible around `#sh2`'s displaced contour in [`f_19_75s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_75s.png)–[`f_20_78s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_78s.png).
   - `L7–L8` Pointer-tracking radial gradient `#sh{i}r` (`r = 0.3 × max(W, H) = 398 px`, `cx = s.gx`, `cy = s.gy`) illuminating `.bevel` (inner `3.5 px` inset outline, `op = 0.6*ro`), `.rimGlow` (`8 px` blurred bloom, `op = 0.6*ro`), and `.rim` (`2.4 px` sharp white-to-coral edge, `op = ro = clamp(s.hv * 0.9 + near * 0.4, 0, 1)`).

---

## 5. Scroll-Triggered 3D Explosion Deep Analysis

### 5.1 Driving Equations (`site_script.js` L461–505)
The explosion uses **damped scroll progress**, *not* raw scroll velocity:

```text
tgt = clamp(SCROLL_Y / HERO_H, 0, 1.2)          // HERO_H = 900 px at 1440×900
spP += (tgt - spP) * (1 - exp(-dtH * 5.5))        // dtH <= 0.05 s; tau = 181.8 ms
p   = spP                                         // snaps to tgt when |tgt - spP| < 0.0004
```

Per-shard progression for shard index `i ∈ {0..4}`:

```text
ps = max(p - i * 0.035, 0)                        // sequential cascade delay of 0.035 per index
k  = 1.8 * (ps < 1 ? ps^2 * (3 - 2*ps)            // smoothstep cubic ease in [0, 1]
                   : 1 + (ps - 1) * 0.6)          // linear overshoot past 1.0 up to k_max ≈ 2.016
opacity = clamp(ie * 1.2 * (1.1 - ps * 0.9), 0, 1) // starts fading above ps ≈ 0.296 (op = 1 below)
```

Hero copy dissolves on an accelerated linear ramp:

```text
cp = clamp(p * 1.4, 0, 1)                         // finishes by p = 0.7143 (~643 px)
heroCopy transform = translate3d(-120*cp px, -40*cp px, 40 + 90*cp px)
heroCopy opacity   = 1 - cp
```

### 5.2 Quantitative Explosion Progression Table (`HERO_H = 900 px`, `1325×586` Banner)

| Damped `p` (Equiv. `scrollY`) | `#heroCopy` `(tx, ty, tz)` & `op` | `#sh0` (`i=0, ps=p`) | `#sh1` (`i=1, ps=p-0.035`) | `#sh2` (`i=2, ps=p-0.070`) | `#sh3` (`i=3, ps=p-0.105`) | `#sh4` (`i=4, ps=p-0.140`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`0.000`** (`0 px`, rest) | `(0, 0, 40)`<br>`op: 1.000` | `k: 0.000`, `op: 1.000`<br>`z: 0.0 px` | `k: 0.000`, `op: 1.000`<br>`z: 6.0 px` | `k: 0.000`, `op: 1.000`<br>`z: 12.0 px` | `k: 0.000`, `op: 1.000`<br>`z: 18.0 px` | `k: 0.000`, `op: 1.000`<br>`z: 24.0 px` |
| **`0.250`** (`225 px`) | `(-42, -14, 71.5)`<br>`op: 0.650` | `k: 0.281`, `op: 1.000`<br>`t: (-93.6, -6.5, 62.9)` | `k: 0.214`, `op: 1.000`<br>`t: (-3.2, -23.0, 81.5)` | `k: 0.154`, `op: 1.000`<br>`t: (+37.8, -18.7, 86.3)` | `k: 0.103`, `op: 1.000`<br>`t: (+30.6, -2.4, 44.9)` | `k: 0.061`, `op: 1.000`<br>`t: (+6.7, +9.8, 47.7)` |
| **`0.500`** (`450 px`) | `(-84, -28, 103.0)`<br>`op: 0.300` | `k: 0.900`, `op: 0.780`<br>`t: (-299.5, -20.9, 201.2)`<br>`r: (-10.4°, +13.7°, +0.8°)` | `k: 0.806`, `op: 0.818`<br>`t: (-12.0, -86.6, 290.4)`<br>`r: (+2.6°, +1.4°, -7.5°)` | `k: 0.712`, `op: 0.856`<br>`t: (+174.7, -86.5, 355.7)`<br>`r: (+12.8°, -6.1°, -10.0°)` | `k: 0.621`, `op: 0.893`<br>`t: (+185.3, -14.8, 180.6)`<br>`r: (-4.5°, -11.5°, -0.1°)` | `k: 0.532`, `op: 0.931`<br>`t: (+58.6, +85.9, 232.2)`<br>`r: (+4.0°, -2.1°, +5.9°)` |
| **`0.778`** (`700 px` target) | `(-120, -40, 130.0)`<br>`op: 0.000` | `k: 1.573`, `op: 0.480`<br>`t: (-523.4, -36.4, 351.5)`<br>`r: (-18.2°, +24.0°, +1.5°)` | `k: 1.504`, `op: 0.518`<br>`t: (-22.4, -161.6, 536.9)`<br>`r: (+4.8°, +2.6°, -14.1°)` | `k: 1.429`, `op: 0.556`<br>`t: (+350.4, -173.5, 701.4)`<br>`r: (+25.7°, -12.3°, -20.1°)` | `k: 1.348`, `op: 0.593`<br>`t: (+402.4, -32.1, 371.2)`<br>`r: (-9.7°, -25.1°, -0.2°)` | `k: 1.263`, `op: 0.631`<br>`t: (+139.1, +204.0, 518.3)`<br>`r: (+9.6°, -5.1°, +14.0°)` |
| **`1.000`** (`900 px`) | `(-120, -40, 130.0)`<br>`op: 0.000` | `k: 1.800`, `op: 0.240`<br>`t: (-599.0, -41.7, 402.3)` | `k: 1.794`, `op: 0.278`<br>`t: (-26.7, -192.7, 639.1)` | `k: 1.775`, `op: 0.316`<br>`t: (+435.3, -215.5, 868.3)` | `k: 1.745`, `op: 0.353`<br>`t: (+520.9, -41.6, 475.1)` | `k: 1.704`, `op: 0.391`<br>`t: (+187.7, +275.3, 691.1)` |
| **`1.200`** (`≥1080 px`, `site_dom` max clamp) | `(-120, -40, 130.0)`<br>`op: 0.000` | `k: 2.016`, `op: 0.024`<br>`t: (-670.9, -46.7, 450.6)` | `k: 1.978`, `op: 0.062`<br>`t: (-29.4, -212.6, 704.3)` | `k: 1.940`, `op: 0.100`<br>`t: (+475.9, -235.6, 948.2)` | `k: 1.903`, `op: 0.137`<br>`t: (+568.0, -45.3, 516.5)` | `k: 1.865`, `op: 0.175`<br>`t: (+205.4, +301.3, 754.1)` |

*(Matches live telemetry captured at `scrollY = 700` to exact sub-pixel accuracy at `spP = 0.7671` — i.e., `98.6%` of the way to `tgt = 0.7778` during inertial tail settle — yielding exact measured opacities `sh4 = 0.6427, sh3 = 0.6049, sh2 = 0.5671, sh1 = 0.5293, sh0 = 0.4915`. Similarly, `p = 1.200` matches `site_dom.html` lines 53–137.)*

### 5.3 Key Architectural Insights of the Explosion
1. **Staggered Cascade vs Reversed DOM Stacking:**
   - Because `buildShards()` calls `banner.insertBefore(svg, banner.firstChild)`, the DOM element sequence is reversed (`[sh4, sh3, sh2, sh1, sh0]`) while the `SHARDS` logic loops `i = 0 → 4`.
   - Each tile starts later by **`Δp = 0.035`** (equivalent to **`31.5 px`** of scroll per shard, or `126 px` total spread from `sh0` to `sh4`). `sh0` therefore breaks away and fades first (clearing the headline region quickly), while `sh4` begins moving last (`ps > 0` only after `scrollY > 126 px`), stays brighter longest, and serves as a lingering floating foreground fragment bridging `#hero` into `#stats`.
2. **Smoothstep S-Curve Acceleration & Z-Magnification:**
   - Under `perspective: 1600px`, pushing `#sh2` forward to `+701 px` (at `700 px` scroll) and `+948 px` (at max clamp) creates an apparent perspective magnification of `1600 / (1600 - z) ≈ 1.78× → 2.45×` alongside downward-right/up-right 3D tumbling. Combined with `#hero` scrolling up unpinned, upper shards rise dramatically behind the navbar (`21.72 s – 22.00 s`) while `#sh4` dives downward toward `#stats`.
3. **Exponential Damper Inertia (`23.08 s → 23.86 s`):**
   - `1 - exp(-dtH * 5.5)` gives a time constant of `τ = 181.8 ms`, `50%` response in `126 ms`, `95%` settle in **`~545 ms`**, and `99%` settle in **`~837 ms`**. That intentional inertial lag prevents wheel-step stuttering and keeps `#sh4` drifting gently to rest *after* page scroll stops (`f_23_08s` → `f_23_32s` → `f_23_86s`).
4. **Seamless Section Transition & GPU Culling:**
   - Behind/between bursting shards, `.bg-layer` remains `position: fixed` (`#050507`, crimson radial glow, orbiting blur blobs, bokeh particles) so zero hard background seam exists between `#hero` and `#stats`.
   - `#hero`'s `overflow: hidden` cleanly slices `#sh4`'s lower edge right at the `#hero / #stats` boundary hairline (`900 - 700 = 200 px` from viewport top in `f_23_08s`–`f_23_86s`), while an `IntersectionObserver` (`rootMargin: '600px 0px'`) sets `.banner-wrap { visibility: hidden }` and pauses `heroLoop` once `#hero` scrolls a full screen off-stage.

---

## 6. Annotated Keyframe Filmstrip

| Timestamp | Visual Frame | Primary Motion & Technical State |
| :--- | :--- | :--- |
| **`18.75 s`** | [`f_18_75s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_18_75s.png) | **Assembled Idle Rest (`scrollY = 0`):** All 5 rounded glass tiles aligned with `~6 px` dark X/K seams; bokeh & `SCROLL` animation active; `#heroCopy` sits crisp at `z = +40 px`. |
| **`19.24 s`** | [`f_19_24s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_24s.png) | **Cursor Ignition:** Fast pointer sweep ignites red lightning bolt across `#sh2` hair & spark streaks over `SCROLL` (`#spark-cursor` active). |
| **`19.44 s`** | [`f_19_44s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_44s.png) | **Grab & Initial Pull:** Red/white streak shoots upward past `#sh2`; `#sh2` lifts slightly out of socket with activated white/pink `.rim` + `.glare`. |
| **`19.75 s`** | [`f_19_75s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_19_75s.png) | **Mid-Drag Left-Down:** `#sh2` slides across center seam toward hero copy; vacant `#050507` cavity opens in original face socket; neighbors stay frozen. |
| **`20.12 s`** | [`f_20_12s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_12s.png) | **Stationary Hold:** `#spark-cursor` fades while held still; `"PERFORMANCE MARKETER"` and `"growth stories."` clearly layer **over** `#sh2`'s face (`z = 40 > z_sh2`). |
| **`20.50 s`** | [`f_20_50s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_50s.png) | **Peak Hold Pre-Release:** Max offset (~`-150 px X, +120 px Y`), full rim halo + `.chR`/`.chB` edge fringes visible right before release. |
| **`20.78 s`** | [`f_20_78s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_78s.png) | **Spring Snap-Back (~50%):** Underdamped spring accelerates `#sh2` up-right toward socket; rim halo bright. |
| **`20.94 s`** | [`f_20_94s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_20_94s.png) | **Near Socket Lock (~85–90%):** `#sh2` nearly re-aligned; chin tip slightly overlapping lower groove as spring damps toward zero. |
| **`21.22 s`** | [`f_21_22s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_22s.png) | **Restored Mosaic:** `#sh2` back in rest seat with faint decaying rim glow right before scroll starts. |
| **`21.38 s`** | [`f_21_38s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_38s.png) | **Explosion Onset:** First wheel scroll lifts `#sh2` ~15 px above top seam while pushing forward (`+Z`) and clockwise (`+rz`); `#sh1` shifts up-left. |
| **`21.55 s`** | [`f_21_55s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_55s.png) | **Early Fracture:** Gaps widen across all diagonal cuts; `#sh2` reaches `<nav>` bottom margin; `#sh3` slides right. |
| **`21.72 s`** | [`f_21_72s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_21_72s.png) | **5-Way 3D Break-Apart & Stats Entry:** `#sh2` passes behind blurred `.nav`; `#sh0` & `#heroCopy` shift left; `"AT A GLANCE"` + `3+ / 6 / 14+` enter below. |
| **`22.00 s`** | [`f_22_00s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_22_00s.png) | **`#heroCopy` Forward Zoom & Fade:** `"SANTHOSH M"` scales closer (`+Z`) while gliding up-left behind navbar logo at partial opacity; `3+ / 6 / 14+` counters rise. |
| **`22.23 s`** | [`f_22_23s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_22_23s.png) | **Pre-Navbar Hide:** `#heroCopy` nearly invisible (`cp → 1`); `<nav>` still visible just before `y > 300` retract trigger; stats counters crisp. |
| **`22.48 s`** | [`f_22_48s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_22_48s.png) | **Navbar Retracted / `#sh4` Foreground:** `.nav.hide` slid off top; `#heroCopy` gone; `#sh4` suit torso hovers mid-upper screen framing `"AT A GLANCE"`. |
| **`22.72 s`** | [`f_22_72s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_22_72s.png) | **Clean `#hero / #stats` Clipping:** Tiny faint corner of `#sh0` exits top-left; `#sh4` slices flush at `#stats` top border line; `"FEATURED WORKS / CAMPAIGNS."` enters below. |
| **`22.90 s`** | [`f_22_90s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_22_90s.png) | **Near End of Document Scroll:** `"Ask For Detailed Case Studies"` appears under heading; `#sh4` keeps translating right (`+x`) & forward (`+z`). |
| **`23.08 s`** | [`f_23_08s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_23_08s.png) | **Scroll Stops / Damper Trails:** Page approaches/hits `scrollY = 700` while `#sh4` still lags slightly left of its converged target. |
| **`23.32 s`** | [`f_23_32s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_23_32s.png) | **Post-Scroll Inertial Glide:** Scrollbar & `SCROLL` badge stationary; `#sh4` glides noticeably farther right (`x ≈ 83% → 94%` white shirt) & fades (`~0.64`). |
| **`23.86 s`** | [`f_23_86s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/shard_frames/f_23_86s.png) | **Settled Final Frame:** `spP = tgt = 0.7778`; `#sh4` rests softly in top-right (`op ≈ 0.631`) framing `"AT A GLANCE"` (`3+ / 6 / 14+`) and `"CAMPAIGNS."` below. |

---

## 7. Evidence Provenance Table (Observed vs Source-Confirmed vs Unknowns)

| Category | Verified Claims & Evidence |
| :--- | :--- |
| **Directly Observed in Recording 03 & PNGs** | • Hero starts assembled (`0.00–18.75 s`) with slow floating bokeh and `SCROLL` pulse (`f_18_75s.png`).<br>• Cursor sweep spawns red/white jagged lightning & spark streaks (`19.24–19.44 s`).<br>• Only `#sh2` detaches during drag (`19.44–20.50 s`), exposing solid `#050507` cavity behind it while `#sh0/#sh1/#sh3/#sh4` remain stationary.<br>• `#heroCopy` (`"PERFORMANCE MARKETER"`, `"stories."`) renders **in front of** `#sh2` during overlap (`19.75–20.50 s`).<br>• Drag rim/glare & red/cyan fringes light `#sh2` brightly when grabbed and decay after release (`20.78–21.22 s`).<br>• Snap-back occurs smoothly across `~20.50–21.22 s` (`~0.6–0.7 s` at `12.4 FPS` capture).<br>• Scroll fractures all 5 tiles outward along 3D paths + `+Z` scaling (`21.38–22.72 s`), hides `<nav>` between `22.23–22.48 s`, brings in `#stats` (`3+/6/14+`) and `"CAMPAIGNS."`, and lets `#sh4` continue gliding right after page scroll stops (`23.08–23.86 s`). |
| **Source-Confirmed Implementation & Exact Math (`1325×586`, `HERO_H = 900`)** | • Exact SVG/CSS structure: `perspective: 1600px`, `preserve-3d`, `3 px` inset, `22 px` corner radius, unused `SHARD_POLYS_MOBILE`, `insertBefore` reversed DOM paint order (`site_script.js` L362–446, `site_styles.css` L126–134).<br>• Drag spring constants `k = 0.07`, `damp = 0.82` (eigen-period `27.1` ticks, `ζ ≈ 0.393` underdamped, no `dt` scaling) & dynamic `sep = 6 + |vx|*0.4` (`L474–479`).<br>• Scroll progress formula `tgt = clamp(SCROLL_Y/H, 0, 1.2)`, `spP` exponential smoothing `1 - exp(-dtH*5.5)` (`τ ≈ 181.8 ms`), stagger `i*0.035`, smoothstep `k` up to `2.016`, `heroCopy` `cp = clamp(p*1.4, 0, 1)` (`L466–505`).<br>• Peak drag transform `translate3d(-149.75px, 119.81px, 20px) rotateZ(-1.2deg) rotateY(-2.5deg) rotateX(-2deg)` and `scrollY = 700` telemetry (`spP = 0.7671`). |
| **Reasonable Inferences** | • The longer observed snap-back (`~0.6–0.7 s` in `moof[7]` vs `~133 ms` to zero at 60 Hz) is explained by `12.4 FPS` (`~80.6 ms/frame`) video-capture rAF throttling acting on a frame-count-based spring (`L474` lacks `dt`), whereas `spP` stays time-consistent via `dtH * 5.5`. |
| **Unknowns / Not Captured in Recording 03** | • Sub-`80 ms` browser rAF intermediate states between encoded `12.4 FPS` samples in `moof[7]` (including exact millisecond of `pointerdown`/`pointerup` and whether a brief `< 40 px` overshoot frame fell between `20.94 s` and `21.22 s`).<br>• Initial `heroIntro` `1500 ms` shard assembly animation (`enter` term in `L469, L477–479`), because Recording 03 begins after load completion.<br>• Exact final visual exit past `scrollY = 700 px` (`p = 0.778 → 1.2`), though `p = 1.2` DOM state is confirmed in `site_dom.html`. |

---

## 8. Concise Summary: What Makes This Technique Visually Effective

1. **Zero-Backdrop Illusion Through True Shared Clipping:** Clipping the same widescreen bitmap across 5 beveled SVG containers makes the intact hero read as a single sculpted glass poster while making drag/scroll fractures genuinely expose empty dark space behind the subject.
2. **Micro-Depth + Layered Typography:** Resting `6 px` Z-steps, `40 px` Z-offset hero copy, velocity-coupled extrusion (`|vx| * 0.4`), and pointer-tracked multi-layer specular/chromatic SVG strokes turn flat vector masks into tactile glass slabs with clear foreground hierarchy.
3. **Asymmetric Choreography Between Copy, Shards & Scroll:** Accelerating text dissolution (`1.4 × p` zoomed toward `+Z`), staggering shard release (`0.035 × i` outward-in), and smoothing scroll progress (`1 - exp(-dt * 5.5)`) lets the headline vanish first, the face shard burst high, and the torso shard trail gently as an inertial bridge into the next section.
