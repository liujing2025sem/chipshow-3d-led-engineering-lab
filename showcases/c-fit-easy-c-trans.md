# Chipshow C-Fit-Easy (960x960 mm Outdoor Fixed) & C-Trans (12-Louver Transparent Facade) — 3D Showcase & Sizing Twin

- **Canonical 3D Showcase**: https://www.chipshow.com/3d-lab/c-fit-easy-c-trans/
- **3D Wall Configurator**: https://www.chipshow.com/3d-lab/wall-configurator/
- **MIT Integer Port Calculator**: https://www.chipshow.com/3d-lab/port-calculator/
- **3D Lab Hub**: https://www.chipshow.com/3d-lab/

## 1. Dual-Mode 3D Engineering Architecture

### Mode A: C-Fit-Easy Outdoor Fixed Cabinet
- **Cabinet Footprint**: `960 x 960 mm` (`0.9216 m^2`), `90 mm` nominal depth in Studio catalog `2026q2-139c0c21a435` (`130 mm` 3D showcase envelope including rear service door & fan housings).
- **Mechanical Features**: `4 x 4` front-service modules, `IP65` `115 deg` hinged rear service door, dual cooling fans, M12 rigging eyebolts, and green quick-release side locks.
- **Catalog Pitches (`2026q2-139c0c21a435`)**:
  - `C-Fit-Easy P4` / `P5`: `6,000-7,000 nits`, `7,680 Hz`, `100-240 V AC`.
  - `C-Fit-Easy P6.67`: `6,000-7,000 nits` (standard) or `9,500-11,000 nits` (high-bright, PSU review), `1,920 Hz`.
  - `C-Fit-Easy P8`: `5,000-7,500 nits` (standard) or `9,500-11,000 nits` (high-bright, PSU review), `1,920 Hz`.
  - `C-Fit-Easy P10` / `P16`: `7,500-8,500 nits` (standard) or `9,500-11,000 nits` (high-bright, PSU review), `1,920 Hz`.
- **Unverified Fields**: Per-cabinet max power, average power, and cabinet weight (kg) across all C-Fit-Easy variants are `UNKNOWN` pending signed factory datasheets.

### Mode B: C-Trans 12-Louver Transparent Media Facade
- **Louver Architecture**: `12` independent parallel horizontal LED louver strips with open-air gaps allowing natural daylight and ventilation while casting `12` real directional sunlight shadow bands across interactive solar altitude and azimuth angles.
- **Unverified Fields**: Project-specific louver pitch/bar width, wind-load drag reduction coefficient, glazed optical daylight transmission %, weight per m^2, and peak/average power per m^2 are `UNKNOWN` until verified against the architectural facade BOM and structural engineering report.

## 2. Pre-Materialized Unbranded Louver Open-Area & Constraint Matrix

Using the MIT `louverOpenFraction()` solver (`https://www.chipshow.com/3d-lab/port-calculator/`) on the generic `1,000 x 500 mm` (`500,000 mm^2`) 12-bar reference facade (`40 mm` bar pitch, `20 mm` clear gap, `20 mm` top/bottom flange):

| Reference Geometry Variant | Bar Pitch / Clear Gap | Single-Repeat Open Fraction | Side Rail Width (Each) | Projected Open Area (mm^2) | Projected Face Opening (%) | Engineering Constraint |
|---|---|---|---|---|---|---|
| **Standard 30 mm Side Rails** | 40 mm / 20 mm (12 bars, 11 gaps) | `20 / 40 = 50.00%` | 30 mm (940 mm clear W) | `206,800 mm^2` | `41.36%` | Projected voids only; confirm project drawing |
| **Heavy 50 mm Side Rails** | 40 mm / 20 mm (12 bars, 11 gaps) | `20 / 40 = 50.00%` | 50 mm (900 mm clear W) | `198,000 mm^2` | `39.60%` | Repeat stays 50%, net face opening drops 1.76 pp |

### MIT Orthogonal Open-Area Formula
```text
repeatOpenFraction = clearGapUm / barPitchUm          # exact BigInt rational (e.g., 20,000 / 40,000 = 1/2)
barHeightUm        = barPitchUm - clearGapUm
projectedOpenMm2   = clearGapCount * clearGapMm * (faceWidthMm - 2 * sideRailMm)
```
**Critical Structural Guardrail**: Projected open-area ratio is strictly orthogonal void geometry. It is **NEVER** a direct aerodynamic wind-load reduction factor or architectural glazing daylight transmission percentage. Structural wind reactions (Eurocode `DIN EN 1991-1-4` in EU; `ASCE 7` in US) require dedicated PE calculations.

## 3. Pre-Materialized C-Fit-Easy 960x960 mm Sizing & 1G/5G Port Matrix

| Clear Opening | Whole-Cabinet Grid | Active Size (mm) | Spare Opening | Pitch (Pixels / Cab) | Total Pixels | 650k px/port 1G Baseline | MX40 Pro 1G (659,722) | CX40 Pro 5G (2,951,200) |
|---|---|---|---|---|---|---|---|---|
| **EU 6 x 3 m Opening** | 6 x 3 = 18 | 5,760 x 2,880 | 240 x 120 mm | P4 (240x240 = 57,600) | 1,036,800 | 11 cab/port -> **2 ports** | 11 cab/port -> **2 ports** | 51 cab/port -> 1 port |
| **EU 6 x 3 m Opening** | 6 x 3 = 18 | 5,760 x 2,880 | 240 x 120 mm | P6.67 (144x144 = 20,736) | 373,248 | 31 cab/port -> 1 port | 31 cab/port -> 1 port | 142 cab/port -> 1 port |
| **US 14 x 48 ft Frame** | 15 x 4 = 60 | 14,400 x 3,840 | 230.4 x 427.2 mm | P6.67 (144x144 = 20,736) | 1,244,160 | 31 cab/port -> **2 ports** | 31 cab/port -> **2 ports** | 142 cab/port -> 1 port |
| **US 14 x 48 ft Frame** | 15 x 4 = 60 | 14,400 x 3,840 | 230.4 x 427.2 mm | P8 (120x120 = 14,400) | 864,000 | 45 cab/port -> **2 ports** | 45 cab/port -> **2 ports** | 204 cab/port -> 1 port |

```text
# MIT Intact-Cabinet 1G Port Rule (8-bit, 60 Hz):
perPort      = floor(650,000 / (pixelsWide * pixelsHigh))
primaryPorts = ceil(cabinetCount / perPort)   # validate routing & backup loops in NovaStar VMP
```

## 4. Strict US vs. EU Compliance Separation (Commercial Outdoor & Media Facades)

Commercial outdoor LED displays and transparent architectural media facades are governed by commercial electrical, EMC, building-envelope, and municipal light-control standards—strictly separate from highway variable-message traffic sign standards.
- **United States / North America**: `120V / 208V / 240V / 277V AC, 60 Hz`; **UL 48 / ETL / FCC Part 15 Class A/B**; structural wind/facade anchoring per **ASCE 7** and local building codes.
- **European Union / EEA**: `230V / 400V AC, 50 Hz`; **CE Marking (EN 55032 Class A/B, EN 55035, EN IEC 62368-1, RoHS 2.0)**; wind-load statics per **DIN EN 1991-1-4** and municipal glare/luminance rules (e.g., Spanish RD 1890/2008, Dutch Omgevingswet, Italian DM 37/08 & CAM).

## 5. Direct Pre-Filled Engineering Quote Links (`?studio_cfg=`)

- **US 6x3 m Outdoor Fixed (C-Fit-Easy P6.67, 5,760x2,880 mm, 208V 3-phase)**: https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoib3V0ZG9vcl9kb29oIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiVVMiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjozLCJwaXRjaFVtIjo2NjcwLCJwcm9kdWN0SWQiOiJkMS1tb2R1bGUtN2Y4NjBiOTEyZGE4MDM5NGYwOGMiLCJzaGFwZSI6eyJraW5kIjoiZmxhdCJ9LCJzaXRlViI6MjA4LCJ0aWVyIjoic3RhbmRhcmQiLCJ2IjoxLCJ3TW0iOjU3NjB9
- **EU 6x3 m Outdoor Fixed (C-Fit-Easy P6.67, 5,760x2,880 mm, 400V 3-phase)**: https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoib3V0ZG9vcl9kb29oIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjozLCJwaXRjaFVtIjo2NjcwLCJwcm9kdWN0SWQiOiJkMS1tb2R1bGUtN2Y4NjBiOTEyZGE4MDM5NGYwOGMiLCJzaGFwZSI6eyJraW5kIjoiZmxhdCJ9LCJzaXRlViI6NDAwLCJ0aWVyIjoic3RhbmRhcmQiLCJ2IjoxLCJ3TW0iOjU3NjB9
