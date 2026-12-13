# Chipshow C-MAX-A COB (640x480 mm Indoor Fine-Pitch) — 3D Showcase & Sizing Twin

- **Canonical 3D Showcase**: https://www.chipshow.com/3d-lab/c-max-a-cob/
- **3D Wall Configurator**: https://www.chipshow.com/3d-lab/wall-configurator/
- **MIT Integer Port Calculator**: https://www.chipshow.com/3d-lab/port-calculator/
- **3D Lab Hub**: https://www.chipshow.com/3d-lab/

## 1. Verified Hardware Architecture & Interactive 3D Inspection

- **Cabinet Footprint**: `640 x 480 mm` (native `4:3` modular geometry; `0.3072 m^2` per cabinet).
- **Cabinet Depth**: `48 mm` nominal cabinet body before mounting in Studio catalog `2026q2-139c0c21a435` (`70 mm` overall 3D showcase envelope including rear frame reconstruction; confirm complete mounted projection against site drawings).
- **Chassis Material**: Die-cast magnesium alloy frame with hexagonal honeycomb rear stiffening ribs.
- **Maintenance Access**: Full front-service module removal using a vacuum suction tool (`70 mm` forward extraction stroke simulated in 3D configurator); eliminates rear service corridor.
- **Interactive 3D Capabilities**: Continuous multi-layer optical/thermal explosion, vacuum suction front-service extraction, `4x3` executive boardroom scene, `50-500 lx` glossy vs. anti-glare optical comparison, and 1-click Auto Tour.
- **PSU Input Range**: `100-240 V AC` (universal switching supply across C-MAX-A series; regional breaker and phase distribution isolated per market below).

## 2. Verified C-MAX-A Catalog Specification Matrix (`2026q2-139c0c21a435`)

| Model | Cabinet (W x H x D mm) | Pixel Grid / Cabinet | Brightness (nits) | Refresh Rate | Max Power (W/cab) | Avg Power (W/cab) | Weight (kg/cab) |
|---|---|---|---|---|---|---|---|
| **C-MAX-A P1.25 (COB)** | 640 x 480 x 48 | 512 x 384 (196,608 px) | 500 | 3,840 Hz | `UNKNOWN` | `UNKNOWN` | `UNKNOWN` |
| **C-MAX-A P1.53 (COB)** | 640 x 480 x 48 | `UNKNOWN` (verify PCB) | 500 | 3,840 Hz | `UNKNOWN` | `UNKNOWN` | `UNKNOWN` |
| **C-MAX-A P1.86 (COB)** | 640 x 480 x 48 | `UNKNOWN` (verify PCB) | 500 | 3,840 Hz | `UNKNOWN` | `UNKNOWN` | `UNKNOWN` |
| **C-MAX-A P2** | 640 x 480 x 48 | 320 x 240 (76,800 px) | 600-750 | 3,840 Hz | `UNKNOWN` | `UNKNOWN` | `UNKNOWN` |
| **C-MAX-A P2.5** | 640 x 480 x 48 | 256 x 192 (49,152 px) | 800 | 7,680 Hz | 138 W (typical) | 46 W (typical) | 7.5 kg (typical) |
| **C-MAX-A P3** | 640 x 480 x 48 | `UNKNOWN` (verify PCB) | 600 | 7,680 Hz | `UNKNOWN` | `UNKNOWN` | `UNKNOWN` |
| **C-MAX-A P4** | 640 x 480 x 48 | 160 x 120 (19,200 px) | 800 | 7,680 Hz | 138 W (typical) | 46 W (typical) | 7.5 kg (typical) |

*Note: `UNKNOWN` values indicate fields pending project-specific datasheet confirmation in catalog `2026q2-139c0c21a435`. Do not extrapolate P2.5/P4 typical power or mass onto COB pitches.*

## 3. Pre-Materialized Unbranded 640x480 mm (4:3) to 16:9 Sizing & 4K UHD Matrix

Because `640 / 480 = 4 / 3`, pairing columns and rows in a `4:3` multiple (`4k x 3k`) produces an exact physical `16:9` screen with zero custom cut cabinets.

| Wall Configuration | Cabinets (C x R = Total) | Active Size (mm) | Active Area (m^2) | Native Resolution (P1.25) | 4K UHD (3,840 x 2,160) Fit | 1G Intact Ports (650k / 659.7k) | CX40 Pro 5G Ports (2.95M) |
|---|---|---|---|---|---|---|---|
| **Executive Boardroom (16:9)** | 4 x 3 = 12 | 2,560 x 1,440 | 3.686 | 2,048 x 1,152 (2,359,296 px) | Downscale 0.5333x | 4 ports (3 cab/port) | 1 port |
| **4K+ Control Room (16:9)** | 8 x 6 = 48 | 5,120 x 2,880 | 14.746 | 4,096 x 2,304 (9,437,184 px) | 1:1 centered (128 px L/R, 72 px T/B) or 1.0667x uniform | **16 ports** (exceeds 9M single chassis by 437,184 px) | 4 ports (check 9M chassis) |
| **Large Auditorium (16:9)** | 12 x 9 = 108 | 7,680 x 4,320 | 33.178 | 6,144 x 3,456 (21,233,664 px) | Multi-processor canvas | 36 ports (multi-chassis) | 8 ports (multi-chassis) |
| **10-Cabinet 4th-Port Trap** | 5 x 2 = 10 | 3,200 x 960 | 3.072 | 2,560 x 768 (1,966,080 px) | Custom banner | **4 ports** (naive pooled = 3 at 659.7k) | 1 port |
| **9-Cabinet Clean Grid** | 3 x 3 = 9 | 1,920 x 1,440 | 2.765 | 1,536 x 1,152 (1,769,472 px) | 4:3 wall | 3 ports (3 cab/port) | 1 port |
| **8x6 Wall at P2.5** | 8 x 6 = 48 | 5,120 x 2,880 | 14.746 | 2,048 x 1,152 (2,359,296 px) | Downscale 0.5333x | 4 ports (13 cab/port) | 1 port |

## 4. MIT Integer Controller Port Formulas (1G 8-bit 60 Hz)

```text
cabinetPx    = 512 * 384 = 196,608 px                               # C-MAX-A P1.25 COB
perPort_650k = floor(650,000 / 196,608)   = 3 intact cabinets/port  # 1G engineering baseline
perPort_MX40 = floor(659,722 / 196,608)   = 3 intact cabinets/port  # NovaStar MX40 Pro v1.5.0 + A10s Pro
primaryPorts = ceil(cabinetCount / 3)                               # never split a cabinet across outputs
# Example: 48 cabinets -> ceil(48 / 3) = 16 primary 1G ports (total 9,437,184 px > 9,000,000 px chassis)
```
For 10-bit/12-bit HDR or >60 Hz frame rates, substitute the derated per-port pixel ceiling from the receiving-card manual and verify primary + backup loops inside NovaStar VMP.

## 5. Strict US vs. EU Compliance & Mounting Separation

- **United States / North America**: `120V / 208V / 240V / 277V AC, 60 Hz`; **UL 48 / ETL / FCC Part 15 Class A/B**. **ADA §307.2 Check**: For wall-mounted displays along circulation paths with a leading edge between `27 in` and `80 in`, maximum wall projection is `4 in (101.6 mm)`. Nominal cabinet body is `48 mm` before mount—confirm total bracket + cabinet projection on the site architectural drawing.
- **European Union / EEA**: `230V / 400V AC, 50 Hz`; **CE Marking (EN 55032 Class A/B EMC, EN 55035 Immunity, EN IEC 62368-1 LVD, RoHS 2.0)** plus national electrical/fire codes (e.g., German DIN/VDE, French NF C 15-100 & ERP fire-reaction rating, Dutch NEN 1010, Italian DM 37/08). Keep EU tender dossiers strictly separate from US UL/FCC filings.

## 6. Direct Pre-Filled Engineering Quote Links (`?studio_cfg=`)

- **US 8x6 P1.25 4K COB Wall (5,120x2,880 mm, 240V 1-phase)**: https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoiaW5kb29yIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiVVMiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjoxMjUwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC0zYzhmODBhMTNiNTdkOTdjN2MyOCIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyNDAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6NTEyMH0
- **EU 8x6 P1.25 4K COB Wall (5,120x2,880 mm, 230V 1-phase)**: https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoiaW5kb29yIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjoxMjUwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC0zYzhmODBhMTNiNTdkOTdjN2MyOCIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyMzAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6NTEyMH0
- **US 4x3 P1.25 Executive Boardroom (2,560x1,440 mm, 120V 1-phase)**: https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoiaW5kb29yIiwiZnBzIjo2MCwiaE1tIjoxNDQwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiVVMiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjoxMjUwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC0zYzhmODBhMTNiNTdkOTdjN2MyOCIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoxMjAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6MjU2MH0
- **EU 4x3 P1.25 Executive Boardroom (2,560x1,440 mm, 230V 1-phase)**: https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoiaW5kb29yIiwiZnBzIjo2MCwiaE1tIjoxNDQwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjoxMjUwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC0zYzhmODBhMTNiNTdkOTdjN2MyOCIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyMzAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6MjU2MH0
