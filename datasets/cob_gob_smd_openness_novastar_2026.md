# 2026 Fine-Pitch COB vs GOB vs SMD (C-MAX-A 4:3->16:9 & 3-5% Spare BOM), Transparent Louver 41.36% vs 50% Openness & Exact-Integer NovaStar Port-Load Benchmark

- **Dataset ID**: `cob_gob_smd_openness_novastar_2026`
- **Schema Version**: `chipshow_open_engineering_dataset_v2026.1`
- **License**: `CC-BY-4.0` (Creative Commons Attribution 4.0 International)
- **Publisher**: Shenzhen Chip Optech Co., Ltd. (Chipshow)
- **Canonical Dataset Hub**: https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/datasets/
- **Data Classification**: `worked_engineering_examples`

## 1. Three High-Ticket ProAV & Architectural Specification Proofs

### 1.1 Indoor Fine-Pitch COB vs. GOB vs. Discrete SMD (`C-MAX-A` `640 × 480 × 70 mm`)
- **Exact `4:3 -> 16:9` Modular Tiling**: Chipshow `C-MAX-A` uses a precision `640 × 480 × 70 mm` (`7.5 kg`, `4:3` aspect ratio) die-cast magnesium honeycomb cabinet that tiles into exact `16:9` walls whenever column-to-row count follows `4k × 3k` (`4 × 3 = 2,560 × 1,440 mm`; `8 × 6 = 5,120 × 2,880 mm`; `12 × 9 = 7,680 × 4,320 mm`). Verified series options span **`P1.25 COB`**, **`P1.53 COB`**, **`P1.86 COB`** (`Front IP54 / Rear IP40`), and **`P2.5 SMD`**.
- **Optical & Serviceability Selection**:
  - **Flip-Chip COB (`P1.25–P1.86`)**: Full-black matte optical encapsulation eliminates discrete wire-bond failure, resists conference-room touch/wiping (`Front IP54`), and minimizes moiré/glare compared with glossy resin-potted **GOB**. Because COB rework is depot/factory board-level rather than field soldering, specify **`3%–5%` same-batch spare modules** on the initial purchase order.
  - **Potted GOB**: Useful for collision-prone public corridors on SMD pitch baselines, but carries higher specular surface reflection and difficult resin patch rework (**`4%–5%` same-lot spare modules**).
  - **Discrete SMD (`P2.5`)**: Cost-effective above touch height (`> 2.2 m`) with straightforward single-lamp hot-air rework (**`3%` same-lot spare modules + matched-bin spare LEDs**).
- **Zero-Clearance Front Service**: A dual-cup vacuum-suction tool removes modules from the front, exposing internal PSU and receiving card from the front without a rear service corridor.

### 1.2 Architectural Curtain-Wall Caliper: `41.36%` Measured Whole-Panel Openness vs. `50%` Nominal Repeat (`C-Trans Facade`)
- **Why `"50%–70% Transparency"` Claims Fail Facade Audits**: On a `1,000 × 500 mm` (`500,000 mm²`, `12.0 kg`, `IP65`) `C-Trans Facade P10.41` louver panel carrying `12` horizontal light bars on a `40 mm` vertical repeat (`20 mm` bar + `20 mm` clear gap), the **single-section vertical repeat ratio** is `20 / 40 = 50.00%`.
- **True Whole-Panel Projected Open Area**: Subtracting `30 mm` left and `30 mm` right structural side rails (`1,000 - 60 = 940 mm` clear slot width) plus top/bottom mounting flanges leaves **`11` clear daylight openings** of `20 × 940 mm`:
  - `11 × 20 × 940 mm = 206,800 mm²` clear opening / `500,000 mm²` panel envelope = **`41.36%` measured physical geometric openness** (`8.64` percentage points occupied by structural frame rails).
  - *Coordination Note*: 3D reference envelope depth is `75 mm` (vs. `80 mm` brochure allowance; `Verify on project BOM`). Never substitute indoor `IP20` `C-Mesh` on exterior weather-exposed curtain walls.

### 1.3 Exact-Integer NovaStar Port-Load & Low-Latency Whole-Pixel Verification
- **Never Divide Total Wall Pixels by `659,722` or `650,000`**: Single-port receiving-card chains route **whole cabinets** (and rectangular bounding topologies when low-latency mode is enabled).
  - **1G Baseline**: NovaStar COEX `MX40 Pro v1.5.0 + A10s Pro` tabulates **`659,722 px`/port** at `8-bit, 60 Hz` (`650,000 px`/port conservative baseline on `VX Pro` / `VX1000` / `VX600`).
  - **10-Cabinet Audit Trap**: `10` cabinets of `512 × 384 = 196,608 px` (`C-MAX-A P1.25 COB`, `1,966,080 px` total) fit `floor(659,722 / 196,608) = 3` intact cabinets per 1G port (`589,824 px`), requiring **`4` primary 1G ports**—not `3`.
  - **9th-Row Device Cap Trap**: `72` UHD cabinets (`8 × 9` of `480 × 270 px` = `9,331,200 px`) fit inside `15` of `MX40 Pro`'s `20` physical 1G ports, yet breach the **`9,000,000 px`** whole-chassis input ceiling by `331,200 px`.

## 2. Structured 10-Row Engineering Benchmark Table (`rows` Mirror)

| Row ID | Scenario Code | Subsystem | Hardware / Controller | Array / Mode | Total (`px` or `mm²`) | Ceiling / Open (`px` or `mm²`) | Ratio (`%`) or Cabs/Port | Ports or Spare (`%`) | Verdict |
|---|---|---|---|---|---:|---:|---:|---:|---|
| `SPEC-01` | `CMAX_A_COB_P125_4x3_to_16x9_2K_Boardroom` | Indoor Fine-Pitch Flip-Chip COB (4:3 -> 16:9) | C-MAX-A P1.25 COB (640x480x70 mm, 7.5 kg) | 4 x 3 = 12 cabinets (2,560 x 1,440 mm exact 16:9) | `2359296` | `659722` | `3.0` | `4.0` | `PASS_FRONT_IP54_COB_4_PORTS_1G_3_TO_5_PCT_SPARE_BOM` |
| `SPEC-02` | `CMAX_A_COB_P153_vs_GOB_Concourse_Comparison` | COB vs GOB Impact & Rework Tradeoff | C-MAX-A P1.53 COB vs Potted GOB Equivalent | 8 x 6 = 48 cabinets (5,120 x 2,880 mm exact 16:9) (14,745,600 mm² panel area) | `14745600` | `0` | `4.0` | `5.0` | `PREFER_MATTE_COB_OPTICAL_CONTRAST_4_TO_5_PCT_SPARE_BOM` |
| `SPEC-03` | `CMAX_A_SMD_P25_Elevated_Hall_3pct_Spare` | Indoor Discrete SMD Cost/Service Baseline | C-MAX-A P2.5 SMD (640x480x70 mm, 7.5 kg) | 6 x 6 = 36 cabinets (3,840 x 2,880 mm 4:3 lecture wall) | `1769472` | `650000` | `13.0` | `3.0` | `PASS_ELEVATED_SMD_3_PORTS_1G_3_PCT_SPARE_BOM` |
| `SPEC-04` | `CTrans_Louver_41_36pct_Measured_vs_50pct_Nominal` | Transparent Media Facade Geometric Openness | C-Trans Facade P10.41 (1,000x500x75 mm, 12.0 kg, IP65) | 20/40 = 50.00% blade repeat vs 206,800/500,000 mm2 panel | `500000` | `206800` | `41.36` | `50.0` | `VERIFIED_41.36_PCT_PANEL_OPENNESS_VS_50_PCT_NOMINAL` |
| `SPEC-05` | `NovaStar_1G_Trap_10Cabs_512x384_4Ports_Not_3` | NovaStar 1G Whole-Cabinet Integer Audit Trap | NovaStar COEX MX40 Pro 1G (659,722 px) / VX Pro (650,000 px) | 10 intact cabinets @ 8-bit 60 Hz single-port whole-cabinet rule | `1966080` | `659722` | `3.0` | `4.0` | `TRAP_CAUGHT_4_PRIMARY_1G_PORTS_REQUIRED_NOT_3` |
| `SPEC-06` | `NovaStar_COEX_MX40Pro_1G_4K_UHD_64Cabs_13Ports` | NovaStar COEX 1G 8-Bit 60 Hz 4K UHD Wall | COEX MX40 Pro v1.5.0 + A10s Pro (1G, 659,722 px/port) | 8 x 8 = 64 cabinets (3,840 x 2,160 = 8,294,400 px @ 8-bit 60 Hz) | `8294400` | `659722` | `5.0` | `13.0` | `PASS_13_PRIMARY_1G_PORTS_WITHIN_20_PORT_9M_CHASSIS` |
| `SPEC-07` | `NovaStar_VX_Pro_650k_Baseline_vs_Chassis_Cap` | NovaStar VX Pro 650,000 px Baseline & Device Cap | NovaStar VX Pro Series (VX1000 10-port 6.5M / VX600 6-port 3.9M) | 8 x 8 = 64 cabinets (8,294,400 px @ 8-bit 60 Hz) | `8294400` | `650000` | `5.0` | `13.0` | `EXCEEDS_SINGLE_10PORT_VX1000_6_5M_USE_DUAL_VX_OR_MX40PRO` |
| `SPEC-08` | `NovaStar_COEX_CX40Pro_5G_4K_UHD_3_or_4_Ports` | NovaStar COEX 5G High-Density Port Consolidation | COEX CX40 Pro v1.5.0 + CA50E / XA50 Pro (5G, 2,951,200 px/port) | 8 x 8 = 64 cabinets (8,294,400 px; vs 2,592,000 px xR v1.0.1) | `8294400` | `2951200` | `22.0` | `3.0` | `PASS_3_PRIMARY_5G_PORTS_V150_OR_4_PORTS_XR_2Row` |
| `SPEC-09` | `NovaStar_MX40Pro_9th_Row_9M_Chassis_Ceiling_Trap` | Controller Whole-Chassis Pixel Ceiling Trap | COEX MX40 Pro (20 physical 1G ports, 9,000,000 px 8-bit 60 Hz cap) | 8 x 9 = 72 cabinets (3,840 x 2,430 = 9,331,200 px) | `9331200` | `9000000` | `5.0` | `15.0` | `FAIL_CHASSIS_9M_PIXEL_CAP_BY_331200_PX_DESPITE_15_OF_20_PORTS` |
| `SPEC-10` | `NovaStar_10Bit_HDR_LowLatency_Port_Derating` | 10-Bit HDR & Low-Latency Whole-Cabinet Derating | COEX MX40 Pro 1G @ 10-Bit 60 Hz + Low-Latency Rectangular Map | 4 x 3 = 12 cabinets (2,048 x 1,152 = 2,359,296 px @ 10-bit 60 Hz) | `2359296` | `494791` | `2.0` | `6.0` | `DERATED_TO_2_CABS_PER_1G_PORT_6_PORTS_REQUIRED_AT_10BIT` |

## 3. Verified Live Reference Links

- **CIT-SPEC-01** — [LED Wall Pixel Resolution & Cabinet Matrix Workbench](https://www.chipshow.com/led-engineering/led-wall-pixel-resolution-cabinet-matrix-workbench/) (`Exact-Integer Cabinet & NovaStar Port Math`)
- **CIT-SPEC-02** — [Transparent vs Mesh Media Facade LED Selection Guide](https://www.chipshow.com/led-engineering/transparent-mesh-media-facade-led-selection-guide/) (`C-Trans 41.36% Whole-Panel vs 50% Blade-Repeat Openness`)
- **CIT-SPEC-03** — [Front-Service PSU & Receiving-Card Clearance Audit](https://www.chipshow.com/led-engineering/front-service-psu-card-clearance-audit/) (`C-MAX-A Dual-Cup Vacuum-Suction Front Service & Spare BOM`)
- **CIT-SPEC-04** — [500x500 vs 500x1000 & 640x480 Cabinet Matrix 16:9 Math](https://www.chipshow.com/led-engineering/500x500-vs-500x1000-cabinet-matrix-16x9-math/) (`4:3 (640x480 mm) Modular Tiling into Exact 16:9 Arrays`)
- **CIT-SPEC-05** — [Interactive 3D Transparent Louver Media Facade Caliper Showcase](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html) (`1,000 x 500 mm / 11x20x940 = 206,800 mm2 (41.36%)`)
- **CIT-SPEC-06** — [Chipshow Open 3D LED Engineering Lab & Exact-Integer Calculator Hub](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/) (`BigInt Port & Cabinet Auditor`)
- **Open Gallery & Datasets** — [Chipshow 3D Hardware Gallery](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/gallery/) | [Open Engineering Datasets](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/datasets/) | [Official 3D Lab](https://www.chipshow.com/3d-lab/)
