# About Section Hanging Portrait Pendulum — Deep Motion Analysis (Recording 05)

**Subject:** Continuous frame-by-frame & physical reverse-engineering of Recording 05 ([`05_about_hanging_frame_pendulum_drag.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/05_about_hanging_frame_pendulum_drag.mp4)) on [`https://main.d3qhaxkbkr95rp.amplifyapp.com/`](https://main.d3qhaxkbkr95rp.amplifyapp.com/).  
**Scope:** Physical rig geometry, rigid-body drag mechanics, underdamped spring dynamics, 3D twist + glare coupling, and scroll-velocity injection in the `#about` section (`1440×900` desktop viewport). Reference analysis only; zero source code modifications or implementations.

---

## 1. Recording Overview & Capture Cadence

- **Source Video:** [`05_about_hanging_frame_pendulum_drag.mp4`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/05_about_hanging_frame_pendulum_drag.mp4) (`4,884,938` bytes, `1440×900`, `478` total samples across `8` `moof` fragments, total duration `23.372 s`).
- **Frame Rate Consistency:** `19.0 – 21.8 FPS` across all `8` fragments (`moof[0..7]` average `~20.45 FPS`, active oscillation `moof[5..7]` `~19.0–21.3 FPS`, mean ~`20.6 FPS` across `16–23.37 s`).
- **Supporting Evidence Inspected:**
  - DOM layout & live state snapshot: [`site_dom.html`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html#L281-L330)
  - Styling & 3D rig dimensions: [`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L224-L260)
  - Pendulum simulation & event handlers (`hang()`): [`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L679-L704)
  - Reference desktop `#about` still: [`img_08_desktop_about_section.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/img_08_desktop_about_section.png)
  - Extracted `1440×900` keyframe strip (`33` exact-timestamp PNGs): [`pendulum_frames/`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/)

---

## 2. Physical Composition & Rigid-Body Rig

### 2.1 Dimensions & Spatial Hierarchy (`1440×900` Desktop)
- **Two-Column Section Layout ([`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L225-L226)):** `.about-grid` uses a `7fr : 5fr` horizontal split (`max-width: 80rem = 1280px`). Left column holds `"ABOUT SANTHOSH."` + glass `.panel` bio/skills card; right column centers `.hang-rig` above `"DRAG OR SWIPE THE FRAME"`.
- **Fixed Nail Pivot vs Rigid Swing Assembly ([`site_dom.html`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html#L311-L326)):**
  - `.hang-rig` establishes `perspective: 1200px` and `padding-top: 6px`.
  - `.hang-nail`: fixed `14×14 px` radial chrome pin anchored at `(top: 0, left: 50%)` inside `.hang-rig` (measured center at `(1093.1, 201.1)` in Recording 05). Does **not** rotate.
  - `#hangSwing`: `transform-origin: 50% 0` (top-center apex directly aligned with the nail center), `transform-style: preserve-3d`, `padding-top: 9rem` (`144 px` on `>= 768px`, `7rem = 112 px` below `768px`).
- **Rigidly Nested Children of `#hangSwing`:**
  1. **Suspension Cords (`<svg id="hangStrings">`, `384 × 165.278` viewBox in `site_dom.html`):** Draws `strL` (`(192, 0) → (46.08, 163.278)`) and `strR` (`(192, 0) → (337.92, 163.278)`), meeting `.hang-ring-l/r` (`12×12 px` metallic loops at `12%` and `88%` of frame width). Exact cord geometry: half-span `145.92 px`, vertical drop `163.278 px`, cord length **`218.98 px`**, fixed V-angle **`83.57°`**.
  2. **Portrait Frame (`#hangFrame`, `24rem = 384 px` wide on desktop; `20rem = 320 px` tablet; `18rem = 288 px` mobile):** `14 px` beveled metallic/glass border with 3D stacked drop shadows (`0 2px, 0 4px, 0 6px, 0 30px 60px`), framing a `4:5` `.photo` box (`356 × 445 px`, total frame `~384 × 475 px`), caption `"SANTHOSH / DIGITAL MARKETER"`, and diagonal `#hangGlare` sheen. Pivot-to-top = `144 px`, pivot-to-center = `381.5 px`, pivot-to-bottom = `619 px`.
  3. **Rear Wall Shadow (`.hang-shadow`):** Diffused radial blur behind the frame (`bottom: -30px`, `z-index: -1`), swinging cleanly with it.

### 2.2 Equilibrium, Rigid-Body Lock & Background Relationship
- **Rigid Body Confirmed:** Because `<svg id="hangStrings">`, both rings, `#hangFrame`, and `.hang-shadow` are all children inside `#hangSwing`, the **entire triangular cord-and-frame assembly rotates together as one frozen rigid body** about the fixed nail. The strings maintain their exact `83.57°` V-angle and `218.98 px` length even at extreme `-38°` rotation ([`p_16_023s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_16_023s.png)).
- **Equilibrium vs Ambient Sinusoid:** True equilibrium is `a = 0°` (vertical plumb), modulated by continuous ambient breathing `idle = Math.sin(t / 1600) * 1.2` (`±1.2°`, period **`10.053 s`**, `0.0995 Hz`). Directly observed in `p_0_000s` (`+0.89°`) → `p_4_598s` (`-1.35°`) → `p_9_038s` (`+0.94°`) → `p_13_508s` (`-1.24°`).
- **Spatial Separation & Overlap:** Sits in free space over the fixed `#050507` + crimson `#bokeh` `.bg-layer` canvas. At peak clockwise (+left) swings (`+20.87°` at [`p_17_848s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_17_848s.png)), the upper-left corner approaches/grazes the right margin of the glass `.panel` without colliding; at peak `-38°` CCW pull ([`p_16_023s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_16_023s.png)), its right edge meets the right viewport edge. *(Note: an unrelated `#pTip` tooltip `"Search Visibility Campaign"` lingers at top-left throughout Recording 05 from prior section navigation.)*

---

## 3. Chronological Motion Timeline (`0.000 s → 23.372 s`)

Frame angle `wordMidDeg` below is measured directly from the midpoint azimuth `atan2(pivotX - x, y - pivotY)` across Santhosh's bottom `"SANTHOSH"` caption (which sits on the frame centerline `z = 0`, making it algebraically invariant to `rotateY`):

| Time Window | Visual Phase & Frames | Measured Angle & Motion Characteristics |
| :--- | :--- | :--- |
| **`0.000 s – 15.595 s`** | **Idle Breathing Baseline**<br>[`p_0_000s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_0_000s.png) → [`p_4_598s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_4_598s.png) → [`p_9_038s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_9_038s.png) → [`p_15_595s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_15_595s.png) | Gentle `±1.2°` sinusoidal rocking (`+0.89° → -1.35° → +0.94° → -1.24° → -1.04°`), period `~9–10 s` (`2π × 1.6 = 10.053 s`). Zero scroll (`sbY = 494` constant). |
| **`15.796 s – 15.909 s`** | **Pointer Entry & Target Grab**<br>[`p_15_796s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_15_796s.png) → [`p_15_909s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_15_909s.png) | Fast pointer sweep shoots `#spark-cursor` red/white lightning streak down-right from `"SANTHOSH."` onto chest inside `#hangFrame` (`pointerdown`, `setPointerCapture`). Angle still near `0°` (`-1°`). |
| **`16.023 s`** | **Peak Rapid Pull (`-38°` Clamp)**<br>[`p_16_023s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_16_023s.png) | Pointer sweeps aggressively up-left across `"ABOUT SANTHOSH."` (`dx < 0`, `#spark-cursor` diagonal beam spanning viewport), locking `#hangSwing` at maximum CCW drag deflection (`wordMidDeg = -34.8°` at edge clip, source clamp `-38°`). Left cord hangs vertically; strong `rotateY` (`-22.8°`) narrows frame width and shifts `#hangGlare` sharply right (`+114%`). |
| **`16.195 s – 16.872 s`** | **Return Drag / Release Transition**<br>[`p_16_195s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_16_195s.png) → [`p_16_536s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_16_536s.png) → [`p_16_872s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_16_872s.png) | Frame sweeps clockwise back across `-27° → -16.16° → -14.22° → -12.08° → -10.88°`, with sparks visible near `"ABOUT"` (`16.195 s`) as pointer pulls rightward toward equilibrium and releases near `~16.87 s` with clockwise angular velocity `v > 0`. |
| **`16.984 s – 17.848 s`** | **First Free Swing Zero Crossing → Peak 1 (CW Left)**<br>[`p_17_150s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_17_150s.png) → [`p_17_585s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_17_585s.png) → [`p_17_848s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_17_848s.png) | Crosses vertical zero at **`~17.11 s`** (`+1.76°` at `17.150 s`), swinging smoothly left-side-up to **Peak 1 = `+20.87°`** at **`17.848 s`** (`rotateY ≈ +12.5°` foreshortening, `#hangGlare` shifted leftward across hair/collar). |
| **`18.142 s – 19.198 s`** | **Zero Crossing → Peak 2 (CCW Right)**<br>[`p_18_524s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_18_524s.png) → [`p_18_905s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_18_905s.png) → [`p_19_198s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_19_198s.png) | Reverses through vertical at **`~18.56 s`** (`+1.03°` at `18.524 s`), swinging right to **Peak 2 = `-15.37°`** at **`19.198 s`**. |
| **`19.494 s – 20.544 s`** | **Zero Crossing → Peak 3 (CW Left)**<br>[`p_19_911s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_19_911s.png) → [`p_20_544s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_20_544s.png) | Crosses vertical at **`~19.89 s`** (`-0.61°` at `19.911 s`), reaching **Peak 3 = `+13.91°`** at **`20.544 s`** (first full-cycle ratio `13.91° / 20.87° = 0.666`). |
| **`20.931 s – 22.033 s`** | **Zero Crossing → Peak 4 (CCW Right)**<br>[`p_21_310s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_21_310s.png) → [`p_22_033s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_22_033s.png) | Passes dead vertical **`0.00°`** at **`21.310 s`**, swinging to **Peak 4 = `-10.78°`** at **`22.033 s`** (`10.78° / 15.37° = 0.701`). |
| **`22.754 s – 23.372 s`** | **Zero Crossing → Peak 5 (Recording End)**<br>[`p_22_754s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_22_754s.png) → [`p_23_289s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_23_289s.png) | Crosses vertical at **`~22.73 s`** (`+0.62°`), swinging to **Peak 5 = `+7.19°`** at `23.289 s` (`0.08 s` before capture stops at `23.372 s`, still lightly swinging). |

---

## 4. Drag Interaction Mechanics ([`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L687-L692))

1. **Acquisition (`pointerdown`):** Clicking anywhere inside `#hangSwing` (cord area or `.hang-frame`) captures the pointer (`sw.setPointerCapture(e.pointerId)`), sets `.grab` (`cursor: grabbing`), and anchors `startX = e.clientX`, `startA = a` so grabbing a moving pendulum preserves phase angle continuity with zero snap jump.
2. **Direct Un-lagged Horizontal Follow (`pointermove` while `drag === true`):**
   - `na = clamp(startA + (e.clientX - startX) * 0.12, -38, 38)`, `v = na - a`, `a = na`.
   - **Zero drag delay:** Follow is 1:1 per pointer event (`0.12°` per horizontal pixel; `316.7 px` horizontal pointer travel spans `0° → ±38°`). Vertical mouse coordinate `clientY` is **ignored** during drag; dragging **left** (`dx < 0`) creates **negative/CCW** rotation (`rotateZ < 0`, swinging the frame bottom right as in `p_16_023s.png`).
3. **Asymmetric Release Clamp & Momentum Transfer (`L689` vs `L697`):**
   - While held, `a` can reach `±38°`; the moment `pointerup`/`pointercancel` fires (`drag = false`), the loop applies `a = clamp(a + v, -30, 30)` — immediately clamping any deflection beyond `±30°` down to `±30°` on the first free tick (`-8°` discontinuity if released directly at `-38°`).
   - Meanwhile `v = na - a` preserves the instantaneous release throw velocity (subsequently capped to `±2.5°/tick` in `L697`).

---

## 5. Pendulum Physics, Approximations & 3D Coupling

### 5.1 Mathematical Model (`site_script.js` L694–702)
Rather than solving physical torque `α = -(g / L) sin(θ)`, `hang()` integrates **two decoupled linear discrete-time harmonic springs**:

1. **Primary Z-Pendulum Axis (`a, v`):**
   ```js
   if (!drag) {
     v += -a * 0.012;
     v *= 0.985;
     v += clamp(ds, -60, 60) * 0.004;
     v = clamp(v, -2.5, 2.5);
     a = clamp(a + v, -30, 30);
   }
   ```
   - **Exact Eigenanalysis:** Transition matrix eigenvalues `λ = 0.98659 ± 0.10789j` (`|λ| = √0.985 = 0.992472`, `arg(λ) = 0.10892 rad/tick = 6.241°/tick`), yielding natural period **`T = 57.68 ticks`** and light damping ratio **`ζ = 0.0692`**.
   - **Linearization vs True Pendulum:** Because restoring acceleration uses `-0.012 * a` instead of `sin(a)`, oscillation period stays strictly constant (isochronous) regardless of amplitude — avoiding the `4.7%` period lengthening at `30°` (`7.7%` at `38°`) of a real rigid-body pendulum.

2. **Secondary X-Pitch Hover Axis (`ry, rv`):**
   - `rv += -ry * 0.03; rv *= 0.93; ry += rv` (`T = 37.77 ticks`, `ζ = 0.2131`, amplitude half-life `19.1 ticks`).
   - Excited **only** during un-pressed mouse hover over `#hangSwing` (`else` branch of `L690`): vertical cursor motion injects `rv = clamp(rv + clamp(e.movementY, -40, 40) * 0.02, -3, 3)`, and horizontal cursor motion gently nudges swing velocity `v += clamp(e.movementX, -40, 40) * 0.02` (`±0.80°/event`).

3. **Coupled 3D Twist & Sliding Glass Reflection (`L700–701`):**
   - Applied transform: `rotateZ((a + idle).toFixed(3)deg) rotateY((a * 0.6).toFixed(3)deg) rotateX(ry.toFixed(3)deg)`
     - At `±30°` free peak (`-38°` drag), the frame simultaneously banks by `rotateY = ±18°` (`-22.8°` at `-38°`), giving strong foreshortened width depth (`cos(22.8°) = 0.922×`).
   - Specular glare: `#hangGlare` pans horizontally via `translateX((-a * 3)%)` (`±90%` across `±30°`, `±114%` at `±38°`), smoothly interpolated by CSS `transition: transform .2s` (`site_styles.css` L255).

### 5.2 Measured Recording 05 Timings vs 60 Hz Live Runtime

Because `hang()` steps once per `requestAnimationFrame` **without `dt` scaling**, wall-clock speed scales inversely with frame rate:

| Metric | Observed in Recording 05 (~`20.6 FPS`) | Theoretical @ `20.6 FPS` (`57.68 ticks / FPS`) | Theoretical @ Live `60 Hz` Desktop |
| :--- | :--- | :--- | :--- |
| **Oscillation Period (`T`)** | **`2.79 s`** avg (`2.69 s` P1→P3; `2.83 s` P2→P4; `2.75–2.84 s` zero-crossings) | `2.800 s` (`0.357 Hz`) | **`0.961 s`** (`1.04 Hz`) |
| **Full-Cycle Decay Ratio** | **`0.666`** (P3/P1), **`0.701`** (P4/P2) | `0.647` (`\|λ\|^57.68`) | `0.647` per cycle (`0.961 s`) |
| **Amplitude Half-Life (`50%`)** | `~4.4–4.6 s` (`20.87° → 10.78°` across `~4.2 s`) | `4.45 s` (`91.7` ticks) | **`1.53 s`** (`91.7` ticks) |
| **`5%` Settle Time** | Not yet reached (`+7.19°` at end `23.29 s`, `+6.4 s` post-release) | `19.24 s` (`396.4` ticks) | **`6.61 s`** (`396.4` ticks; `<0.5°` in `~9.03 s`) |

---

## 6. Scroll Velocity Coupling Verification (`site_script.js` L693–697)

- **Code-Verified Mechanism:**
  ```js
  const ds = SCROLL_Y - lastSY; lastSY = SCROLL_Y;
  if (!hVis) return;
  if (!drag) { v += -a * 0.012; v *= 0.985; v += clamp(ds, -60, 60) * 0.004; ... }
  ```
  1. **Scroll Velocity, Not Position:** Driven purely by per-frame scroll delta `ds` (clamped at `±60 px/tick`), injecting up to **`±0.24°/tick`** into `v`. Holding `SCROLL_Y` still (`ds = 0`) adds zero restoring offset.
  2. **Scroll-Direction Polarity:** Scrolling **down (`ds > 0`)** adds positive `+v` (swinging the frame clockwise -> bottom kicks **left**); scrolling **up (`ds < 0`)** adds negative `-v` (CCW -> bottom kicks **right**).
  3. **Post-Scroll Persistence & Interaction:** Because impulses enter momentum `v` (subject to `0.985` damping), the frame **keeps swinging** long after scroll stops (`91.7` ticks half-life). Numerical simulation of the exact equation predicts:
     - Single `120 px` wheel step (`2` frames × `60 px`): **`~4.42°`** peak swing.
     - Fast `600 px` continuous scroll burst (`10` frames @ `+60 px` @ 60 Hz): **`~19.0°`** peak swing.
     - Theoretical saturation under constant `+60 px/tick`: `+0.24 / (0.012 × 0.985) = +20.3°` (capped at `30°`).
  4. **Combination with Pointer & Off-Screen Culling:** Pointer hover impulses (`±0.80°/event`) sum additively with scroll `ds` into `v`, whereas `drag === true` skips `L697` completely (dragging overrides scroll kicks). `IntersectionObserver` (`rootMargin: '100px'`) suspends `loop(t)` via `hVis` once `#hangSwing` leaves viewport bounds.
- **Verification Against Recording 05:** Pixel tracking of the right-edge scrollbar thumb (`sbY` at `x = 1432`) confirms **`sbY = 494 px` constant across all `23.372 s`** — scroll stayed fixed during Recording 05 (`ds = 0`), isolating pure drag + free pendulum behavior.

---

## 7. Evidence Provenance Table (Observed vs Source-Confirmed vs Inferred vs Unknowns)

| Category | Verified Findings |
| :--- | :--- |
| **Directly Observed in Recording 05 & PNGs** | • Rigid assembly (`#hangStrings`, rings, `#hangFrame`, `.photo`, `#hangGlare`, caption) swings around fixed metallic `.hang-nail` `(1093.1, 201.1)` with invariant `V`-strings (`p_0_000s.png`, [`p_16_023s.png`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/pendulum_frames/p_16_023s.png)).<br>• Idle phase (`0.00–15.60 s`) rocks smoothly across `+0.89° → -1.35° → +0.94° → -1.24°` (`~9–10 s` period); scrollbar stays locked at `sbY = 494`.<br>• Pointer sweeps onto frame (`15.80–15.91 s`), drags far left (`16.023 s`, `wordMidDeg = -34.8°` edge-clipped, showing strong `#spark-cursor` streak & narrowed `rotateY` perspective + rightward shifted `#hangGlare`), returns across `-27° → -10.9°` (`16.20–16.87 s`), and swings freely across **5 alternating peaks**: `+20.87°` (`17.85 s`), `-15.37°` (`19.20 s`), `+13.91°` (`20.54 s`), `-10.78°` (`22.03 s`), `+7.19°` (`23.29 s`).<br>• Measured free period **`T = 2.79 s`** (`2.69–2.84 s`), full-cycle decay `0.666 / 0.701`. |
| **Source-Confirmed Implementation & Constants** | • `.hang-rig` `perspective: 1200px`, `#hangSwing` `transform-origin: 50% 0`, `384 px` frame (`24rem`), `144 px` top drop (`9rem`), `218.98 px` strings (`83.57°` V) ([`site_styles.css`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_styles.css#L234-L259), [`site_dom.html`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_dom.html#L311-L326)).<br>• Direct drag `a = clamp(startA + dx * 0.12, -38, 38)`, release clamp `±30°`, Z-spring `k = 0.012, damp = 0.985` (`T = 57.68` ticks, `ζ = 0.0692`), hover X-pitch `k2 = 0.03, d2 = 0.93`, idle `sin(t/1600)*1.2` (`10.053 s`), `rotateY(a * 0.6)`, glare `translateX(-a * 3%)`, scroll impulse `clamp(ds, -60, 60) * 0.004`, and `hVis` culling ([`site_script.js`](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/site_script.js#L680-L703)). |
| **Reasonable Inferences & Model Scaling** | • Recording 05's `2.79 s` measured period matches the `57.68`-tick discrete spring running at captured `~20.6 FPS` (`2.800 s`); at live `60 Hz`, the un-normalized per-rAF integrator runs `2.9×` faster (`T = 0.961 s`, `5%` settle `6.61 s`).<br>• Slowed movement during `16.20–16.87 s` before peak CW acceleration at `17.15 s` reflects the pointer pulling back rightward from `-38°` toward `-7°..`-11° before releasing into free oscillation near `~16.87 s`. |
| **Unknowns / Not Demonstrated in Recording 05** | • Live visual observation of scroll-induced impulse (`ds != 0`), passive hover pitch `rotateX(ry)` deflection, and full settling past `23.372 s` (`+7.19° → 0°`), as Recording 05 had `SCROLL_Y` stationary and ended mid-swing.<br>• Exact millisecond of `pointerup` between `16.705 s` and `16.984 s`. |
