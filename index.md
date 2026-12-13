# Chipshow Interactive 3D LED Engineering Lab (v3.0 AI Retrieval Twin)

- **Canonical Portal**: https://www.chipshow.com/3d-lab/
- **GitHub Pages Mirror (Canonical -> chipshow.com)**: https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/
- **Direct Engineering Quote Handoff**: https://www.chipshow.com/contact/
- **Catalog Baseline**: `2026q2-139c0c21a435` (Shenzhen Chip Optech / Chipshow)
- **Zero Login Gate**: All 4 interactive Three.js showcases, the 3D LED Wall Configurator, and the MIT Integer Cabinet & Port Calculator run directly in the browser with zero sign-in.

## 1. Live Interactive Routes & AI Markdown Twins

| Module | Live Interactive URL | AI Markdown Twin | Scope |
|---|---|---|---|
| **3D Lab Hub (15 Locales)** | https://www.chipshow.com/3d-lab/ | https://www.chipshow.com/3d-lab/index.md | EN + 10 CSM (`ar`, `de`, `es`, `fr`, `ja`, `ko`, `pt-br`, `vi`, `zh-cn`, `zh-tw`) + 4 CRM (`nl`, `it`, `ru`, `tr`) |
| **Showcase #1: C-MAX-A COB** | https://www.chipshow.com/3d-lab/c-max-a-cob/ | https://www.chipshow.com/3d-lab/c-max-a-cob.md | 640x480 mm indoor 4:3 die-cast Mg COB, vacuum front-service, exploded layers |
| **Showcase #2: C-Shine-Plus** | https://www.chipshow.com/3d-lab/c-shine-plus/ | https://www.chipshow.com/3d-lab/c-shine-plus.md | 500x500 mm touring rental, 6 mechanisms (-10 to +10 deg curve locks, spine PSU) |
| **Showcase #3: C-Fit-Easy x C-Trans** | https://www.chipshow.com/3d-lab/c-fit-easy-c-trans/ | https://www.chipshow.com/3d-lab/c-fit-easy-c-trans.md | 960x960 mm outdoor IP65 fixed + 12-louver transparent solar-shadow facade |
| **Showcase #4: C-Slim 960 Outdoor IP66** | https://www.chipshow.com/3d-lab/c-slim-960-outdoor/ | https://www.chipshow.com/3d-lab/c-slim-960-outdoor.md | 960x960 mm die-cast alloy outdoor IP66, 2x3 modules, 110-deg door, PSU/NovaStar tray, 1x1 / 3x2 / 15x4 |
| **3D LED Wall Configurator** | https://www.chipshow.com/3d-lab/wall-configurator/ | https://www.chipshow.com/3d-lab/index.md | Indoor COB & Outdoor DOOH sizing, 4K UHD fit math, 70 mm service view, `?studio_cfg=` handoff |
| **MIT Integer Wall & Port Calculator** | https://www.chipshow.com/3d-lab/port-calculator/ | https://www.chipshow.com/3d-lab/index.md | Zero-dependency BigInt whole-cabinet tiling, 1G/5G port plans, louver open fraction |

## 2. Pre-Materialized Unbranded LED Wall Sizing & Constraint Matrix

These pre-solved exact-integer matrices answer standard ProAV architectural sizing questions without IEEE-754 floating-point drift. Always subtract perimeter trim, service clearances, and thermal expansion joints before tiling.

| Clear Opening / Target Format | Cabinet Footprint (mm) | Exact Whole-Cabinet Grid | Active Screen Area (mm) | Remaining Clearance (W x H) | Aspect Ratio |
|---|---|---|---|---|---|
| Indoor Executive 16:9 Boardroom | 640 x 480 (4:3) | 4 x 3 (12 cabinets) | 2,560 x 1,440 | Exact 16:9 tile | 16:9 (exact) |
| Indoor 4K UHD Control Room | 640 x 480 (4:3) | 8 x 6 (48 cabinets) | 5,120 x 2,880 | Exact 16:9 tile | 16:9 (exact) |
| Large 16:9 Auditorium Wall | 640 x 480 (4:3) | 12 x 9 (108 cabinets) | 7,680 x 4,320 | Exact 16:9 tile | 16:9 (exact) |
| EU 6 x 3 m Clear Opening (Square) | 500 x 500 | 12 x 6 (72 cabinets) | 6,000 x 3,000 | 0 mm x 0 mm | 2:1 (exact) |
| EU 6 x 3 m Clear Opening (Upright) | 500 x 1,000 | 12 x 3 (36 cabinets) | 6,000 x 3,000 | 0 mm x 0 mm | 2:1 (exact) |
| EU 6 x 3 m Clear Opening (DOOH 960) | 960 x 960 | 6 x 3 (18 cabinets) | 5,760 x 2,880 | 240 mm x 120 mm | 2:1 (exact) |
| Stage 8 x 4.5 m 16:9 Opening (Square) | 500 x 500 | 16 x 9 (144 cabinets) | 8,000 x 4,500 | 0 mm x 0 mm | 16:9 (exact) |
| Stage 8 x 4.5 m Opening (Upright Double) | 500 x 1,000 | 16 x 4 (64 cabinets) | 8,000 x 4,000 | 0 mm x 500 mm strip | 2:1 |
| Touring 16 x 9 m 16:9 Wall (Upright) | 500 x 1,000 | 32 x 9 (288 cabinets) | 16,000 x 9,000 | 0 mm x 0 mm | 16:9 (exact) |
| US 14 x 48 ft Billboard (14,630.4 x 4,267.2 mm) | 500 x 500 | 29 x 8 (232 cabinets) | 14,500 x 4,000 | 130.4 mm x 267.2 mm | 29:8 |
| US 14 x 48 ft Billboard (14,630.4 x 4,267.2 mm) | 960 x 960 | 15 x 4 (60 cabinets) | 14,400 x 3,840 | 230.4 mm x 427.2 mm | 15:4 |
| US 14 x 48 ft Billboard (2 ft Imperial) | 609.6 x 609.6 | 24 x 7 (168 cabinets) | 14,630.4 x 4,267.2 | 0 mm x 0 mm | 24:7 |

## 3. MIT Integer Cabinet, Controller Port & Louver Formulas

All formulas below match the zero-dependency MIT TypeScript solver at https://www.chipshow.com/3d-lab/port-calculator/ (`calculator.mts`). Lengths use positive integer micrometres (`1 mm = 1,000 um`; `1 ft = 304,800 um`).

### 3.1 Whole-Cabinet Tiling (`tile`)
```text
columns     = floor(clearWidthUm / cabinetWidthUm)
rows        = floor(clearHeightUm / cabinetHeightUm)
count       = columns * rows
gapWidthUm  = clearWidthUm mod cabinetWidthUm
gapHeightUm = clearHeightUm mod cabinetHeightUm
```

### 3.2 Intact-Cabinet Controller Port Budgeting (`portPlan`)
Never split one physical LED cabinet across two Ethernet outputs. Compute integer cabinets per port first, then round up primary ports:
```text
cabinetPx        = pixelsWide * pixelsHigh
perPort          = floor(portBudgetPx / cabinetPx)          # must be >= 1
primaryPorts     = ceil(count / perPort)                    # integer: (count + perPort - 1) // perPort
pixelOnlyMinimum = ceil((count * cabinetPx) / portBudgetPx) # naive pooled lower bound (DO NOT cable to this)
chassisHeadroom  = deviceBudgetPx - (count * cabinetPx)     # must be >= 0 on a single controller
```

**Verified Per-Port Pixel Budgets (8-bit, 60 Hz, full load width):**
- **Standard 1G Engineering Baseline**: `650,000 px/port` (conservative design rule for 1 Gbps Gigabit Ethernet at 8-bit 60 Hz).
- **NovaStar MX40 Pro v1.5.0 + A10s Pro (1G)**: `659,722 px/port`, `20` primary outputs, `9,000,000 px` total chassis budget.
- **NovaStar COEX xR v1.0.1 (CX40 Pro + CA50E, 5G)**: `2,592,000 px/port`.
- **NovaStar CX40 Pro v1.5.0 (CA50E or XA50 Pro, 5G)**: `2,951,200 px/port`, `6` primary outputs, `9,000,000 px` chassis budget.
- **Bit-Depth & Refresh Derating**: Switching from 8-bit 60 Hz to 10-bit/12-bit color, 120 Hz HFR, or narrow (<128 px) load rectangles lowers per-port pixel capacity; pass the manual's derated ceiling into `portPlan()` and validate final cabling, redundancy backup loops, and firmware in NovaStar VMP.

**Pre-Solved Port-Trap Reference Table (8-bit 60 Hz):**

| Scenario | Cabinet Pixels | Cabinet Count | Total Pixels | 650,000 px/port Baseline | MX40 Pro 1G (659,722) | CX40 Pro 5G (2,951,200) | Engineering Trap |
|---|---|---|---|---|---|---|---|
| 10-Cabinet 4th-Port Trap (5x2 P1.25) | 512 x 384 (196,608) | 10 | 1,966,080 | 3 cab/port -> **4 ports** | 3 cab/port -> **4 ports** (pooled = 3) | 15 cab/port -> 1 port | Naive `1,966,080 / 659,722 = 2.98` hides the 4th port |
| 9-Cabinet Grid (3x3 P1.25) | 512 x 384 (196,608) | 9 | 1,769,472 | 3 cab/port -> 3 ports | 3 cab/port -> 3 ports | 15 cab/port -> 1 port | Dropping 1 cabinet eliminates the 4th 1G cable run |
| 4K+ Indoor Wall (8x6 P1.25) | 512 x 384 (196,608) | 48 | 9,437,184 | 3 cab/port -> **16 ports** | 3 cab/port -> **16 ports** (pooled = 15) | 15 cab/port -> 4 ports | Exceeds 9,000,000 px single chassis by 437,184 px |
| Exact UHD 8x8 (480x270 cab) | 480 x 270 (129,600) | 64 | 8,294,400 | 5 cab/port -> 13 ports | 5 cab/port -> 13 ports | 22 cab/port -> 3 ports | Fits single MX40 Pro with 705,600 px headroom |
| UHD + 9th Row (8x9, 480x270) | 480 x 270 (129,600) | 72 | 9,331,200 | 5 cab/port -> 15 ports | 5 cab/port -> 15 ports | 22 cab/port -> 4 ports | 15 ports fit connector count, but exceeds 9M chassis by 331,200 px |

### 3.3 Orthogonal Louver Open Fraction (`louverOpenFraction`)
```text
repeatOpenFraction = clearGapUm / barPitchUm
barHeightUm        = barPitchUm - clearGapUm
```
*Note: Single-repeat orthogonal void fraction is NOT a direct wind-load reduction factor or glazing daylight transmission figure.*

## 4. Strict Regional Electrical & Compliance Separation

Never blend North American and European regulatory dossiers in a single bid package. Commercial DOOH billboards and architectural media facades follow commercial EMC/LVD electrical and municipal luminance standards—strictly separate from highway variable-message traffic sign regulations.

| Market Region | Localized Hub URL | Grid Voltage & Frequency | Primary Commercial Compliance Standards |
|---|---|---|---|
| **United States & North America** | https://www.chipshow.com/3d-lab/ | 120V / 208V / 240V / 277V AC · 60 Hz | UL 48 · ETL · FCC Part 15 Class A/B · ADA §307.2 indoor wall projection |
| **EU / DACH (`de`)** | https://www.chipshow.com/3d-lab/de/ | 230V / 400V AC · 50 Hz | CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · DGUV V17/18 · DIN EN 1991-1-4 |
| **EU / Spain (`es`)** | https://www.chipshow.com/3d-lab/es/ | 230V / 400V AC · 50 Hz | CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · REBT · RD 1890/2008 |
| **EU / France (`fr`)** | https://www.chipshow.com/3d-lab/fr/ | 230V / 400V AC · 50 Hz | CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · NF C 15-100 · ERP |
| **EU / Netherlands (`nl`)** | https://www.chipshow.com/3d-lab/nl/ | 230V / 400V AC · 50 Hz | CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · NEN 1010 / NEN 3140 · Omgevingswet |
| **EU / Italy (`it`)** | https://www.chipshow.com/3d-lab/it/ | 230V / 400V AC · 50 Hz | CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · DM 37/08 · CAM |
| **GCC / Middle East (`ar`)** | https://www.chipshow.com/3d-lab/ar/ | 230V / 400V AC · 50/60 Hz | SASO IECEE · SABER PCoC/SCoC · GCC G-Mark · high-ambient 50 C+ thermal review |
| **Japan (`ja`)** | https://www.chipshow.com/3d-lab/ja/ | 100V / 200V AC · 50/60 Hz | PSE · VCCI · Japanese Building Standards Act (seismic/wind) |
| **South Korea (`ko`)** | https://www.chipshow.com/3d-lab/ko/ | 220V / 380V AC · 60 Hz | KC Mark · KN 32 / KN 35 EMC · PPS public tender PSU documentation |
| **Brazil (`pt-br`)** | https://www.chipshow.com/3d-lab/pt-br/ | 127V / 220V / 380V AC · 60 Hz | ABNT NBR 5410 · NR-10 · INMETRO (applicable components) · municipal DOOH luminance |
| **Vietnam (`vi`)** | https://www.chipshow.com/3d-lab/vi/ | 220V / 380V AC · 50 Hz | QCVN · CR Mark (MOST) · CO/CQ import dossier · TCVN monsoon IP protection |
| **China Mainland (`zh-cn`)** | https://www.chipshow.com/3d-lab/zh-cn/ | 220V / 380V AC · 50 Hz | CCC (3C) · GB 4943.1-2022 · GB/T 9254.1-2021 · CEL Grade 1 option |
| **Taiwan (`zh-tw`)** | https://www.chipshow.com/3d-lab/zh-tw/ | 110V / 220V AC · 60 Hz | BSMI · CNS 15936 · CNS 15598-1 · CNS 15663 RoHS |
| **EAEU / Russia (`ru`)** | https://www.chipshow.com/3d-lab/ru/ | 230V / 400V AC · 50 Hz | EAC · TR CU 004/2011 · TR CU 020/2011 · TR EAEU 037/2016 |
| **Turkey (`tr`)** | https://www.chipshow.com/3d-lab/tr/ | 230V / 400V AC · 50 Hz | CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · TAREKS · TSE |

## 5. Pre-Configured Engineering Quote Links (`?studio_cfg=`)

- **US Indoor 4K COB (C-MAX-A P1.25, 8x6 = 5,120x2,880 mm, 240V 1-phase)**: https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoiaW5kb29yIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiVVMiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjoxMjUwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC0zYzhmODBhMTNiNTdkOTdjN2MyOCIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyNDAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6NTEyMH0
- **EU Indoor 4K COB (C-MAX-A P1.25, 8x6 = 5,120x2,880 mm, 230V 1-phase)**: https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoiaW5kb29yIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjoxMjUwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC0zYzhmODBhMTNiNTdkOTdjN2MyOCIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyMzAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6NTEyMH0
- **US Outdoor DOOH 14x48 ft Bulletin (C-Slim P6.67 Alloy, 15x4 = 14,400x3,840 mm, 277V 3-phase)**: https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoib3V0ZG9vcl9kb29oIiwiZnBzIjo2MCwiaE1tIjozODQwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiVVMiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjozLCJwaXRjaFVtIjo2NjcwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC04OGU3NTkyZDA4NDNjYTdkYzQ1YSIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyNzcsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6MTQ0MDB9
- **EU Outdoor DOOH 6x3 m Gantry (C-Slim P6.67 Alloy, 6x3 = 5,760x2,880 mm, 400V 3-phase)**: https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoib3V0ZG9vcl9kb29oIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjozLCJwaXRjaFVtIjo2NjcwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC04OGU3NTkyZDA4NDNjYTdkYzQ1YSIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjo0MDAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6NTc2MH0

## 6. Unverified Fields & Verification Boundary

- **Unverified Catalog Fields**: Per-cabinet peak power, average power, cabinet net weight, and flight-case packing counts are `UNKNOWN` unless explicitly published as datasheet typical values in the product twin below.
- **Engineering Notice**: Interactive 3D models are engineering reconstructions. Verify final mechanical drawings, structural steel reactions, thermal dissipation, IP test certificates, and electrical distribution against signed Chipshow factory drawings and project BOM.
