# Deep Motion Analysis — Recording 04 (`04_projects_3d_rail_to_grid_morph.mp4`)

- **Analyzed Recording:** [04_projects_3d_rail_to_grid_morph.mp4](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/04_projects_3d_rail_to_grid_morph.mp4)
- **Container & Capture Specs (Measured from File Boxes):** `1440×900`, AV1 (`av01`) fragmented MP4 (`7` `moof` fragments × `60` frames = `420` total frames), exact span **`17.064s`** (`0.000s → 17.064s`), variable capture rate **`22.7–26.7 FPS`** (average **`24.6 FPS`**).
- **Extracted Frame Archive (`16` crisp `1440×900` PNGs):** Stored non-destructively in [proj_frames](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/) (original recording and all evidence files untouched).
- **Scope & Honesty Rule:** Observations directly visible in Recording 04 are kept strictly separate from values derived from live DOM/CSS/JS inspection of `#projects` (`site_script.js` lines 555–677, `site_styles.css` lines 197–222) and separate live probing.

---

## 1. Executive Summary of the Complete Sequence

Recording 04 captures the entire lifecycle of the **`CAMPAIGNS.`** (`#projects`) section on a `1440×900` desktop viewport from rest at the pinned entry (`scrollY = 1307 px`) through a `~4.2s` continuous downward scroll (`1307 → 4400 px`) and post-scroll settle (`15.60s → 17.064s`):

1. **Idle Pinned Header (`0.00s–11.40s`):** The stage sits pinned at `0%` progress—only the centered `FEATURED WORKS / CAMPAIGNS.` header, CTA pill (`Ask For Detailed Case Studies ↗`), empty bottom progress track, and drifting 3D red bokeh particles are visible. No cards appear on screen.
2. **Deep-Z Staggered Entrance (`11.40s–12.45s`):** As scrolling begins, the 9 campaign cards fade in sequentially from a distant upper-center vanishing point (`~58×33 px` apparent size) and march leftward along a receding perspective curve.
3. **3D Orbital Sweeping Fly-Past (`12.45s–14.15s`):** Each card sweeps along a curved 3D rail forward across the camera—expanding up to **`~687×387 px`** (`~48%` of viewport width) right at the lower-center foreground apex (`12.80s` Card 0, `13.15s` Card 2, `13.50s` Card 4, `13.85s` Card 6)—before banking right and receding along the upper-right horizon behind the header.
4. **Overlapping Rail-to-Grid Fly-Out Morph (`13.85s–15.25s`):** Before trailing cards finish orbiting the rail, leading cards detach sequentially from the back-right curve, swing outward along curved 3D quadratic Bézier arcs with gentle Z-axis banking, and flatten seamlessly (`SLERP`) into a symmetrical **`3×3` grid** (`272×153 px` per card, `22.5 px` gap).
5. **Settled Hold & Unpin Exit (`15.25s–17.064s`):** All 9 cards lock into the `3×3` grid just before the progress bar fills (`~96%+`), remain stationary briefly (`~0.15s` hold), and then the entire sticky frame unpins and scrolls upward together (`15.30s–15.60s`), revealing `#about` (`THE STORY BEHIND THE GROWTH / ABOUT`) rising from the bottom edge.

---

## 2. Numbered Timeline & Frame-by-Frame Evidence

*(Progress bar fill `%` and scrollbar thumb `sbTop` (`y` in `900 px` viewport) were measured pixel-by-pixel from extracted `1440×900` frames of Recording 04; `barPct` measures bright red pixels `R > 170` along the `256 px` `#pProg` track at `y = 866–868`.)*

| Timeline Stage | Video Timestamp | Scrollbar (`sbTop`, px) | Measured Bar (`barPct`) | Visual Observation in Recording 04 | Annotated Frame Evidence |
|---|---|---|---|---|---|
| **01. Idle Pinned Entry** | `0.00s – 11.40s` | `131 px` | `0.0%` | Pinned `CAMPAIGNS.` title, red underline bar, `Ask For Detailed Case Studies ↗` pill, and empty `256 px` progress track. `0` cards visible. Ambient red bokeh drifts continuously toward camera. | [f_11_40s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_11_40s.png) |
| **02. Scroll Start & Card 0–1 Entrance** | `11.40s – 11.75s` | `131 → 157 px` | `0% → ~5%` | Scrollbar starts descending. Cards 0 (`SEO`) and 1 (`Google Ads`) fade in at upper-center distance, tiny (`~60–80 px`), angled nearly edge-on toward the left. Red fill ignites at left end of track. | [f_11_75s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_11_75s.png) |
| **03. Leftward Perspective Queue** | `11.75s – 12.45s` | `157 → 200 px` | `~5% → 21%` | Cards 0–5 queue along a graceful left-bending perspective line (`f_12_10s`: 4 cards; `f_12_45s`: 6 cards). Card 0 (`SEO`) nears left viewport edge, scaling up and rotating flatter toward the viewer. | [f_12_10s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_12_10s.png) / [f_12_45s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_12_45s.png) |
| **04. Foreground Apex Pass (Cards 0–3)** | `12.45s – 13.30s` | `200 → 252 px` | `21% → 43%` | Card 0 (`SEO`, `f_12_80s`) sweeps massively across the bottom-center foreground (`~680 px` wide, nearly frontal). By `f_13_15s`, Card 2 (`Social Media`) hits the center apex while Cards 0–1 round the right curve and Cards 4–7 queue behind. | [f_12_80s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_12_80s.png) / [f_13_15s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_13_15s.png) |
| **05. Full-Loop Orbit & Trailing Apex (Cards 4–7)** | `13.30s – 13.95s` | `252 → 294 px` | `43% → 60%` | Leading cards (`0–4`) wrap across the upper-right rear arc directly beneath `Ask For Detailed Case Studies`, forming a miniature distant row (`f_13_50s`, `f_13_85s`) while Cards 4 (`Email`), 5 (`Content`), 6 (`Analytics`), and 7 (`LinkedIn`) sweep past the foreground edges. | [f_13_50s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_13_50s.png) / [f_13_85s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_13_85s.png) |
| **06. Overlapping Fly-Out Morph: Row 1 (`0–2`)** | `13.95s – 14.40s` | `294 → 323 px` | `60% → 70%` | Cards 0 & 1 have flown forward and snapped flat into Row 1 Cols 1–2 (`f_14_20s`). Card 2 (`Social Media`) glides into Row 1 Col 3 with a visible counter-clockwise Z-tilt while Card 6 (`Analytics`) still orbits far-right. | [f_14_20s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_14_20s.png) |
| **07. Fly-Out Morph: Row 2 (`3–5`)** | `14.40s – 14.75s` | `323 → 345 px` | `70% → 80%` | Row 1 (`0,1,2`) is locked flat (`f_14_55s`). Cards 3 (`Meta Ads`) and 4 (`Email`) settle into Row 2 Cols 1–2 (`Card 4` still finishing subtle roll settling); Card 5 (`Content`) descends behind Card 2 toward Col 3; Card 8 (`Local SEO`) enters from the far right. | [f_14_55s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_14_55s.png) |
| **08. Fly-Out Morph: Row 3 (`6–8`)** | `14.75s – 15.15s` | `345 → 372 px` | `80% → 91%` | Rows 1 & 2 (`0–5`) are fully locked (`f_14_90s`). Card 6 (`Analytics`) curves inward from the bottom-left foreground (enlarged & tilted forward along its quadratic arc) toward Row 3 Col 1; Cards 7 & 8 follow into Cols 2–3. | [f_14_90s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_14_90s.png) |
| **09. Settled 3×3 Grid & Short Hold** | `15.15s – 15.30s` | `372 → 382 px` | `91% → 100%` | All 9 cards sit cleanly in a symmetrical `3×3` matrix (`f_15_25s`) centered beneath `CAMPAIGNS.`. Progress bar reaches right edge (`100%` during final `HOLD` margin). | [f_15_25s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_15_25s.png) |
| **10. Sticky Unpin & Exit to `#about`** | `15.30s – 17.064s` | `382 → 398 px` (settles ~`15.60s`) | `100%` (scrolls off bottom) | Sticky constraint releases (`f_15_60s`): `FEATURED WORKS / CAMPAIGNS.` scrolls off top edge, the `3×3` grid + full progress bar rise `~213 px`, and `#about` (`THE STORY BEHIND THE GROWTH / ABOUT` + hanging wall nail) enters from below, remaining still from `15.60s–17.064s` (`f_16_60s`). | [f_15_60s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_15_60s.png) / [f_16_60s.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/proj_frames/f_16_60s.png) |

---

## 3. Detailed Stage-by-Stage Motion Breakdown

### Stage 1: Initial State (`0.00s–11.40s`, `scrollY = 1307 px`, `E = 0`)
- **Visible Elements:** Centered header (`FEATURED WORKS` red eyebrow, `CAMPAIGNS.` uppercase `900`-weight headline, `5 rem × 6 px` crimson bar, glass pill button `Ask For Detailed Case Studies ↗` with red bar-chart SVG), empty dark `256×2 px` progress bar rail centered `32 px` above the bottom edge, vertical 8 px grid stripes, ambient radial glow, and continuously drifting red bokeh particles (`f_11_40s.png`).
- **Card State (Observed vs Source):** No campaign cards are visible (`opacity: 0` / `visibility: hidden` per source `site_script.js` L670–671). Live DOM inspection confirms all 9 cards sit at `D = 0` collapsed at the rail origin `[0, 3, -60]` (`rect ≈ 21×35 px`, `pointer-events: none`, `opacity: 0`).

### Stage 2: Card Entrance (`11.40s–12.45s`, `D ≈ 0% → 21%`)
- **Origin & Reveal:** Cards emerge individually from the deep upper-center horizon slightly below `Ask For Detailed Case Studies` (`y ≈ 380–415 px` on screen, world `[0, 3, -60]`).
- **Stagger & Fade:** Each card fades in linearly from `opacity: 0 → 1` over `rr = 0 → 0.12` (`ΔD = 3.74%` per card), spaced by `SPACING = 0.13` (`ΔD = 4.05%` between consecutive cards). In Recording 04 (`~3.8s` active sticky scroll), a new card enters approximately every **`~155 ms`**.
- **Initial Orientation:** Upon materializing, cards are rotated nearly edge-on (~`69°` yaw around Y), exposing a thin perspective sliver facing left-forward as they move along the initial leftward curve.

### Stage 3: 3D Movement (`11.40s–14.15s`)
- **Trajectory:** Cards travel along a single continuous, S-curved 3D loop that moves:
  1. **Away from center toward left-rear** (`[0, 3, -60] → [-10, 2, -34] → [-12, 0.5, -14]`) — cards appear small (`58 → 93 px` wide) and recede outward left.
  2. **Forward toward the camera & across left-to-right** (`[-12, 0.5, -14] → [-7, -0.4, -1] → [0, -0.8, +3.2] → [+7, -0.4, -1]`) — dramatic perspective expansion! At the apex (`Z = +3.2` vs `CAM_Z = 9`), perspective scale reaches `9 / (9 - 3.2) = 1.552×` (`~687×387 px` apparent width!).
  3. **Upward & back into right-rear depth** (`[+7, -0.4, -1] → [+12, 0.6, -12] → [+9, 1.6, -26] → [+2, 2.2, -34]`) — cards shrink rapidly back down (`~93 px` wide) as they rise into the upper-right background below the CTA button.
- **Orientation & Depth:** Cards remain strictly upright (`up = [0, 1, 0]`, zero pitch/tilt on the rail itself) while continuously rotating horizontally around the Y-axis to stay perpendicular to the rail tangent, always flipping their normal toward `+Z` (`if (Wz < 0) { Wx = -Wx; Wz = -Wz }`) and carrying both `.face` and `.face.back` (`rotateY(180deg)`) so cards stay double-sided during sharp curvature changes.

### Stage 4: Rail Formation (`12.10s–13.95s`)
- **Arc-Length Distribution:** Cards do *not* bunch up at tight spline control points. Because `buildRail()` resamples the Catmull-Rom curve into `400` uniform arc-length intervals (`railAt(u)`), cards maintain consistent spatial separation along the 3D path (`SPACING = 0.13` out of `RAIL_SPAN = 1.70`, meaning up to `1.70 / 0.13 ≈ 13` slots span the entire rail—so **all 9 cards are simultaneously riding different parts of the loop** around `D = 32%–53%`, clearly visible in `f_13_50s.png` and `f_13_85s.png`!).

### Stage 5: Transition Trigger (`D = 0.5296` / `~13.7s–13.95s` in Recording 04)
- **Trigger Mechanism:** The rail-to-grid morph is **not** triggered by a sudden timer, intersection event, or viewport snap. It is purely mathematical per-card scroll progress:
  - Each card `i` leaves the rail the instant its local progress `rr = D * 3.21 - i * 0.13` crosses **`RAIL_SPAN = 1.70`**.
  - For Card 0 (`i = 0`), detachment starts at **`D = 1.70 / 3.21 = 52.96%`** (`~13.7s` in Recording 04).
  - For Card 8 (`i = 8`), detachment starts at **`D = (1.70 + 1.04) / 3.21 = 85.36%`** (`~14.95s` in Recording 04).

### Stage 6: Rail-to-Grid Morph (`13.7s–15.25s`, `D = 53.0% → 96.3%`)
- **Overlap Between Rail & Grid:** Because Card 0 detaches at `D = 53.0%` while Card 8 is only halfway along the rail (`(0.53*3.21 - 1.04)/1.70 = 38.9%` rail progress, right before its foreground apex!), **orbiting and grid-landing happen simultaneously** between `D = 53%` and `D = 85.4%` (`f_13_85s.png`, `f_14_20s.png`, `f_14_55s.png`).
- **Curved Fly-Out Path (Quadratic Bézier):** Instead of sliding straight from `[2, 2.2, -34]` to the grid cell `[cell.x, cell.y, 0]`, each card arcs outward through an elevated foreground control point:
  - `pe = railAt(1).p` (`[2, 2.2, -34]`)
  - `fe = [cell.x + cell.side * colW * 0.9, cell.y + cell.vert * cellH * 1.6, +1.2]`
  - `de = [cell.x, cell.y, 0]`
  - Notice `fe.z = +1.2`! Every card first swoops **outward toward its grid side/corner and toward the camera** (`Z = +1.2`, appearing enlarged near the edges—clearly visible on Card 2 right in `f_14_20s.png` and Card 6 bottom-left in `f_14_90s.png`!) before settling backward onto the `Z = 0` grid plane.
- **Rotation & Scale Interpolation:**
  - `t = ease(fly)` (cubic ease-in-out `4t³` / `1 - (-2t+2)³/2` over `FLY_SPAN = 0.35`, i.e., `ΔD = 10.90%` per card).
  - Orientation interpolates via spherical linear interpolation `qSlerpI(q, t)` toward identity `[0, 0, 0, 1]`, overlaid with a dynamic banking roll **`sin(πt) * 0.18 rad` (`~10.3°` peak roll)** keyed to `cell.side` or `cell.vert`.
  - World scale smoothly shrinks from rail height (`I = 1.9125` units → `442.87 px` at `z=0`) to grid height (`cellH = 1.1746` units → `272.00×153.00 px` settled!).

### Stage 7: Final State (`15.25s`, `D = 96.3% → 100%`)
- **Grid Geometry (`1440×900`, Measured Live & in `f_15_25s.png`):**
  - **Layout:** `3` columns × `3` rows (`cols = 3` whenever `viewport aspect >= 0.8`), cards ordered left-to-right, top-to-bottom (`0–2`, `3–5`, `6–8`).
  - **Card Dimensions:** **`272.00 × 153.00 px`** (`16:9` aspect ratio, CSS scale `0.61418`, border-radius `17.44 × 0.61418 ≈ 10.7 px` visual radius).
  - **Spacing:** Uniform **`22.50 px`** horizontal and vertical gutters (`294.5 px` X pitch, `175.5 px` Y pitch).
  - **Total Grid Footprint:** **`861 × 504 px`** (`x: 281.8–1142.8 px`, `y: 360.0–864.0 px`), leaving `74.4 px` breathing room below `Ask For Detailed Case Studies` (`bottom: 285.6 px`) and `2 px` above `#pProg` (`top: 866 px`).
  - **Card Visual Hierarchy:** Full-bleed dark/red 3D illustration thumbnail, subtle `22 px` vertical scanline overlay + bottom dark vignette gradient, top-left glass category pill (`.cat`), top-right `30×30 px` `↗` badge (`.play`), and bold uppercase white bottom-left title (`.lbl`).

### Stage 8: Scroll Relationship
- **Pinning:** `#projects` has `height: 420vh` (`3780 px` at `1440×900`), wrapping `.p-sticky` (`position: sticky; top: 0; height: 100vh`). Sticky travel equals `P_H - VH = 2880 px` (`scrollY = 1307 → 4187 px`).
- **Continuous & Damped Control:** Raw scroll progress `E = clamp((SCROLL_Y - P_TOP) / 2880, 0, 1)` is passed through an exponential damper **`D += (E - D) * (1 - exp(-7 * dt))`** (`~143 ms` time constant). Both the bottom red bar width (`(D*100)%`) and every card's `matrix3d` transform follow `D` continuously at 60 FPS—meaning scrolling fast still plays smooth inertial motion without harsh jumps, and scrolling upward reverses every card smoothly back onto the rail.
- **Holding Tail (`HOLD = 0.12`):** Card 8 completes landing at `D = 96.26%`, leaving the last `3.74%` (`~108 px` of sticky scroll) as a static locked grid before `.p-sticky` unpins at `4187 px` and scrolls cleanly into `#about`.

### Stage 9: Interaction Evidence
- **Strictly Observed in Recording 04 (`04_projects_3d_rail_to_grid_morph.mp4`):**
  - Across all `420` frames (`0.00s–17.064s`), **no mouse pointer appears**, **no `#pTip` tooltip renders**, and **no card hover glow or click state occurs**. Recording 04 was driven strictly by programmatic vertical scrolling.
- **Verified Separately in Live Browser & Source Inspection (`img_07_desktop_projects_hover_tooltip.png`, `site_script.js` L610–614, 664–672):**
  - **Pointer Activation Gating:** Cards enable `pointer-events: auto` only when `op > 0.3 && (fly > 0.2 || (rail > 0.3 && rail < 0.95))`—preventing accidental hits on tiny background cards while allowing hover both during foreground rail sweeps and inside the settled grid.
  - **Hover Feedback:** Scales card smoothly (`1 + c.hover * 0.05` via `1 - exp(-10*dt)`), shifts border to `rgba(255,110,125,.7)` with `40 px` crimson glow, and moves `#pTip` (`Category`, `Title`, `Subtitle`) at `(clientX + 18 px, clientY + 18 px)`.
  - **Click:** Despite `cursor: pointer`, cards have **no click handler** (`Ask For Detailed Case Studies ↗` links to `#contact`).

---

## 4. Technical Mechanism & Responsive Behavior

### How the 3D Engine Works (`site_script.js` L555–677)
- **Single-`rAF` Architecture:** `projects()` registers one `loop(now)` callback inside the global `addFrameTask` queue (running after layout reads), skipping all transform calculations whenever `rTop + P_H <= 0 || rTop >= VH` and caching inline CSS writes via `sStyle()` so settled frames incur zero style invalidation.
- **Camera & Perspective:** CSS perspective on `#pScene` is dynamically matched to a `42°` vertical FOV at `CAM_Z = 9` world units (`d = VH / (2 * tan(21°)) = 1172.29 px` at `900 px` height; scale `K = d / 9 = 130.25 px/unit`).
- **Centripetal Catmull-Rom Spline (`RAIL`):** Passes through 9 desktop waypoints (`[[0,3,-60],[-10,2,-34],[-12,.5,-14],[-7,-.4,-1],[0,-.8,3.2],[7,-.4,-1],[12,.6,-12],[9,1.6,-26],[2,2.2,-34]]`), evaluates `1200` raw samples, and resamples by cumulative arc length to `400` uniform nodes + tangent vectors.
- **Quaternion Orientation & `matrix3d` Projection:** Computes orthonormal basis vectors `[Xv, up, Wv]` per card, converts to a quaternion (`qFromBasis`), spherical-interpolates toward identity during fly-out (`qSlerpI`), multiplies a roll-bank quaternion (`qMul`), converts back to basis columns (`qCols`), flips world `+Y` up to CSS `+Y` down, and writes one combined `matrix3d(...)` string directly onto `.p-card`.

### Responsive Adaptation (Verified on Tablet `768×1024` & Mobile `390×844` vs Desktop)
- **Narrower Spline (`innerWidth <= 768`):** Switches from `RAIL` (`x: ±12`, `z: -60..+3.2`) to `RAIL_M` (`[[0,3,-50],[-4,1.5,-26],[-3.5,0,-8],[0,-.6,2.5],[3.5,0,-8],[4,1.5,-24],[1,2.4,-32]]`). On `390×844` mobile, because `CARD_W` remains `3.4` units at `z = +2.5`, the foreground apex card clips past the right edge ([img_31_mobile_projects_rail_390x844.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/img_31_mobile_projects_rail_390x844.png)).
- **Grid Columns (`asp = vw / vh < 0.8`):** Both Tablet (`768×1024`, `asp = 0.75`) and Mobile (`390×844`, `asp = 0.46`) switch from `3×3` to a **`2×5` grid** (leaving Card 9 left-aligned on row 5, visible in [img_27_tablet_projects_2col_768x1024.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/img_27_tablet_projects_2col_768x1024.png) and [img_32_mobile_projects_grid_390x844.png](file:///C:/Users/Santosh/.gemini/antigravity/brain/1272b08b-777f-4481-ab4d-0dc4ed3c80d6/scratch/evidence/img_32_mobile_projects_grid_390x844.png)), while `u` shifts from `0.40a` to `0.34a` and `.p-head` rises to `top: 5.5rem` (`<= 640px`).

---

## 5. Verification Matrix: Observed Facts vs. Measured/Computed Estimates vs. Unknowns

| Category | Verified / Observed Facts (Directly Seen in Recording 04 & Extracted Frames) | Measured / Computed Values & Estimates (From Frame Scan, Live DOM, & Source) | Unknowns / Not Directly Observable in Recording 04 |
|---|---|---|---|
| **Recording Specs** | `1440×900` AV1 video, `17.064s` total span, `420` frames (`~24.6 FPS` average), idle `0.00–11.40s`, motion `11.40–15.60s`, settled idle `15.60–17.064s`. | Scroll run `P_TOP = 1307 → 4187 px` (`2880 px` pinned travel) + exit to `4400 px`; active sticky scroll duration in Recording 04 `≈ 3.85s–3.95s` (part of `4.2s` linear scroll). | Sub-frame intermediate states between the `24.6 FPS` capture intervals (~`40.6 ms` apart) are interpolated from the source equations rather than seen directly at `60–120 FPS`. |
| **Card Sequence & Paths** | Cards fade in tiny at upper-center (`11.75s`), queue left, sweep past foreground left-to-right (`12.80–13.85s`), curve behind header on upper-right (`13.50–14.20s`), fly outward with tilt into `3×3` grid (`14.20–15.25s`), then unpin (`15.60s`). | Apparent sizes: Entry `~58×33 px`, Apex `~687×387 px`, Grid `272×153 px` (`22.5 px` gap). Detach range: `D = 53.0%` (Card 0) → `96.3%` (Card 8); peak fly-out roll `~10.3°` (`0.18 rad`). | Exact instantaneous `D(t)` lag during Recording 04's `4.2s` scroll depends on frame-time `dt` at capture time (estimated `~143 ms` lag behind `E(t)` via `1 - exp(-7*dt)`). |
| **Pinning & Scroll Math** | Header & progress bar remain locked on screen while scrollbar descends (`131 → 382 px`) until `15.25s`, then unpin cleanly by `15.60s` (`sbTop = 398`). | `#projects` height `3780 px` (`420vh`), `.p-sticky` `100vh`, `pProg` track `256×2 px` at `y = 866–868`. `HOLD = 0.12` yields final `3.74%` static grid hold before unpin. | Recording 04 only scrolls **downward**; upward scroll reversal in `#projects` was verified during live exploration, not inside Recording 04 itself. |
| **Interactions & Hover** | Zero cursor movement, zero `#pTip` tooltips, zero card hover highlights, and zero clicks appear anywhere in Recording 04 (`0.00s–17.064s`). | Separate live test & source show `+5%` hover scale, crimson border glow, `#pTip` tooltip, `pointerEvents` gating (`rail 0.3–0.95` or `fly > 0.2`), and no click action on `.p-card`. | Exact visual overlap between `#pTip` cursor tooltip and mid-flight 3D rail cards at `rail ≈ 0.5` was not recorded in Recording 04. |

---

## 6. What Makes This Transition Visually Effective

1. **Solved the "3D Showcase vs. Scannability" Trade-off:** Pure 3D carousels look dramatic in motion but force visitors to hunt back and forth to compare items; pure static grids scan cleanly but feel flat. Morphing smoothly from a sweeping 3D arc directly into a crisp `3×3` overview grid delivers both cinematic depth *and* effortless final comparison in one continuous scroll gesture.
2. **Continuous Spatial Layering Through Depth & Overlap:** Because the `0.13` per-card stagger spans both phases, foreground cards are still sweeping past the viewer at `~687 px` wide while leading cards are already landing in Row 1 (`13.85s–14.55s`), creating dense multi-plane parallax without abrupt phase cuts.
3. **Organic Motion via Arc-Length + Bézier + SLERP + Exponential Damping:** Uniform arc-length spline resampling keeps spacing even around tight turns, quadratic Bézier fly-out arcs (`fe.z = +1.2`) add swooping weight and `10°` banking roll as cards land, and exponential scroll smoothing (`D`) removes mechanical wheel jitter while keeping scroll-scrubbing completely reversible.
4. **Clear Framing Around the Pinned Title:** Raising the upper grid margin (`u = 0.40a`) and receding the rail turnaround (`y = +2.2, z = -34`) behind/below `Ask For Detailed Case Studies` keeps the headline legible at every frame from `0%` to `100%`, punctuated at the bottom by a single quiet `2 px` red progress hairline.
