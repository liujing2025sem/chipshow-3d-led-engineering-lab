# 2026 US & Canada Outdoor DOOH Permitting, UL 48 / FCC Part 15 / NEC Article 600 & ASCE 7 Structural Wind-Load PE Handoff Benchmark

- **Dataset ID**: `us_ul48_fcc_asce7_dooh_2026`
- **Schema Version**: `chipshow_open_engineering_dataset_v2026.1`
- **License**: `CC-BY-4.0` (Creative Commons Attribution 4.0 International)
- **Publisher**: Shenzhen Chip Optech Co., Ltd. (Chipshow)
- **Canonical Dataset Hub**: https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/datasets/
- **Data Classification**: `worked_engineering_examples` (Deterministic engineering benchmarks + verified hardware parameters)

## 1. Executive Scope & Honest Engineering Boundaries

North American commercial Digital Out-of-Home (DOOH) sign projects stall during Authority Having Jurisdiction (AHJ) permitting when bids blur three distinct engineering boundaries:
1. **Whole-Sign UL 48 / cETL Scope vs. Internal PSU Component Recognition**: Submitting an internal switching power supply's `UL 62368-1` component recognition (`UR`) does **not** satisfy an AHJ mandate for a **UL 48** (`CSA C22.2 No. 207` in Canada) listed finished electric sign or NRTL field-evaluated assembly. Always match listing route and nameplate markings (`Volts`, `Amps`, `Hz`) before factory release (`Verify on project BOM`).
2. **120V / 208V / 240V Direct Mains vs. 480Y/277V Highway Feeds**: Verified Chipshow outdoor cabinets operate across `100–240 VAC, 50/60 Hz` power supplies. Connecting a `277 V` line-to-neutral highway lighting leg directly to a `100–240 VAC` cabinet destroys internal front-end stages; `480Y/277 V` highway monopoles require a dry-type step-down transformer (`208Y/120 V` or `240/120 V`) plus an external within-sight or lockable service disconnect per **NFPA 70 / NEC §600.6**.
3. **ASCE 7 Wind-Load & Local State-Licensed Structural PE Handoff**: Display manufacturers supply verified cabinet geometry (`960 × 960 mm` or `640 × 320 mm`), net cabinet mass (`29.0 kg`, `34.0 kg`, or `5.24 kg`), and attachment boss coordinates. The buyer's State-Licensed Structural Professional Engineer (PE) calculates site-specific wind pressures (`ASCE/SEI 7-22` Risk Category, wind speed `V`, Exposure `B/C/D`, `GCp`), secondary steel framing, anchor bolts, and foundation overturning.
4. **Honest Lead-Time & Inventory Disclosure**: Conditional US stock dispatch runs `5–10` business days subject to real-time order confirmation (zero fabricated warehouse stock numbers); custom factory production runs `28–38` calendar days (`Verify on project BOM`).

## 2. Verified Chipshow North American Outdoor Hardware Baselines

| Series | Cabinet Envelope (W × H × D) | Unit Area | Net Mass | Surface Density | Verified Pitches | Ingress & Luminance Baseline |
|---|---|---:|---:|---:|---|---|
| **C-Slim (Ma) / C-Slim CA** | `960 × 960 × 95 mm` | `0.9216 m²` | `29.0 kg` | `31.47 kg/m²` | `P4, P5, P6.67, P8, P10` | `IP65` front/rear (`IP66` sealed option per BOM); `6,500 nits` baseline (`6,000–11,000 nits` range) |
| **C-Fit-Easy** | `960 × 960 × 130 mm` | `0.9216 m²` | `34.0 kg` | `36.89 kg/m²` | `P4, P5, P6.67, P8, P10, P16` | `IP65` outdoor fixed front/rear slide-out module bay; `6,500 nits` baseline |
| **C-Smart** | `640 × 320 × 65 mm` | `0.2048 m²` | `5.24 kg` | `25.59 kg/m²` | `P2.96, P3.91, P5.95` | `IP67` potted cabinet-free monoblock module (`TUV-CE / ETL` scope per BOM) |

## 3. Structured 10-Row Benchmark Table (`rows` Mirror)

| Row ID | Scenario | Chipshow Series | Envelope (mm) | Array Matrix | Active Area (m²) | Bare LED Mass (kg) | Mains Check | Governing Standard | Evaluation Result |
|---|---|---|---|---|---:|---:|---|---|---|
| `US-DOOH-01` | `14x48ft_Bulletin_CSlim_Envelope` | C-Slim (Ma) / C-Slim CA | `960 x 960 x 95` | 15 x 4 (60 intact cabinets) | `55.296` | `1740.0` | `208V / 240V AC 60Hz` | ASCE/SEI 7-22 Chapter 29 Signs & Local PE Stamp | `PASS_ZERO_CABINET_CUT_PE_WIND_CALC_REQUIRED` |
| `US-DOOH-02` | `14x48ft_Bulletin_CFitEasy_Envelope` | C-Fit-Easy | `960 x 960 x 130` | 15 x 4 (60 intact cabinets) | `55.296` | `2040.0` | `208V / 240V AC 60Hz` | ASCE/SEI 7-22 Wind Exposure B/C/D & Local PE Stamp | `PASS_BILLBOARD_ENVELOPE_PE_WIND_CALC_REQUIRED` |
| `US-DOOH-03` | `Retrofit_Monoblock_CSmart_IP67` | C-Smart | `640 x 320 x 65` | 10 x 6 (60 monoblock modules) | `12.288` | `314.4` | `120V / 208V / 240V AC 60Hz` | IEC 60529 IP67 Monoblock & UL 48 / ETL Scope | `PASS_CABINET_FREE_LOW_MASS_RETROFIT` |
| `US-DOOH-04` | `UL48_Finished_Sign_vs_Component_UR` | C-Slim / C-Fit-Easy / C-Smart | `960 x 960 x 95..130` | 1 x 1 Reference Assembly | `0.9216` | `29.0` | `120V / 208V / 240V AC 60Hz` | UL 48 (US) / CSA C22.2 No. 207 (Canada) vs UL 62368-1 UR | `REJECT_COMPONENT_UR_ALONE_REQUIRE_SIGN_SCOPE` |
| `US-DOOH-05` | `Mains_120V_SinglePhase_Small_Sign` | C-Smart / C-Slim | `640 x 320 x 65` | 5 x 3 (15 monoblock modules) | `3.072` | `78.6` | `120V AC 60Hz (1P+N+PE)` | NFPA 70 / NEC Article 600 (§600.5 & §210.20(A)) | `PASS_DIRECT_120V_DEDICATED_BRANCH` |
| `US-DOOH-06` | `Mains_208V_240V_Commercial_DOOH` | C-Slim / C-Fit-Easy | `960 x 960 x 95` | 15 x 4 (60 intact cabinets) | `55.296` | `1740.0` | `208Y/120V 3-Phase or 240/120V Split-Phase 60Hz` | NFPA 70 / NEC Article 600 (§600.4 Nameplate & Balanced Phases) | `PASS_DIRECT_208V_240V_DISTRIBUTION` |
| `US-DOOH-07` | `Mains_480Y_277V_Highway_Overvoltage_Guard` | C-Slim / C-Fit-Easy | `960 x 960 x 95..130` | 15 x 4 (60 intact cabinets) | `55.296` | `2040.0` | `480Y/277V AC 60Hz Highway Feed` | NFPA 70 / NEC Article 450 & Article 600 | `REQUIRE_DRY_TYPE_STEP_DOWN_TRANSFORMER_TO_208Y_120V` |
| `US-DOOH-08` | `NEC_600_6_Within_Sight_Disconnect` | C-Slim / C-Fit-Easy / C-Smart | `960 x 960 x 130` | 15 x 4 (60 intact cabinets) | `55.296` | `2040.0` | `120V / 208V / 240V AC 60Hz` | NFPA 70 / NEC §600.6 & §600.7 Bonding | `MANDATORY_FIELD_INSPECTION_CHECKPOINT` |
| `US-DOOH-09` | `FCC_Part15_ClassA_vs_ClassB_Zoning` | C-Slim / C-Fit-Easy / C-Smart | `960 x 960 x 95` | Project-Specific Zoning | `55.296` | `1740.0` | `120V / 208V / 240V AC 60Hz` | 47 CFR FCC Part 15 Subpart B & Canada ICES-003 | `CONFIRM_CLASS_A_VS_CLASS_B_BEFORE_PO` |
| `US-DOOH-10` | `Daylight_6500Nits_Night_Footcandle_Cap` | C-Slim / C-Fit-Easy | `960 x 960 x 95` | 15 x 4 (60 intact cabinets) | `55.296` | `1740.0` | `208V / 240V AC 60Hz` | Municipal Sign Code / OAAA & IES Nighttime Illuminance | `PASS_WITH_REDUNDANT_PHOTOCELL_DIMMING_CURVE` |

## 4. Copy-Ready US / Canada RFP Pre-Submittal Checklist

- **UL 48 / CSA C22.2 No. 207 Route**: Specify whether AHJ requires finished-sign NRTL listing mark on external sign nameplate or field-evaluation label (`Verify on project BOM`).
- **Mains & NEC Article 600**: Verify site voltage (`120V`, `208V`, `240V`, or `480Y/277V` with step-down transformer), size continuous branch circuits at `<= 80%` breaker rating (`NEC §600.5`), and provide external lockable/within-sight disconnect (`NEC §600.6`).
- **FCC Part 15 Class A vs. Class B**: Confirm commercial/highway Class A SDoC vs. residential-adjacent mixed-use Class B radiated limits prior to procurement.
- **14 × 48 ft Bulletin Exact Inside-Fit**: `15 × 4 = 60` intact `960 × 960 mm` cabinets yield `14,400 × 3,840 mm` (`47.24 × 12.60 ft`) inside `14,630.4 × 4,267.2 mm` (`48 × 14 ft`) with zero field cabinet cutting and `1,740.0 kg` (`C-Slim`) or `2,040.0 kg` (`C-Fit-Easy`) bare LED dead load for PE structural design.

## 5. Verified Live Reference Links

- **CIT-US-01** — [US Outdoor LED UL 48, FCC Part 15 & NEC Article 600 Electrical Permitting Guide](https://www.chipshowledusa.com/led-engineering/us-outdoor-led-ul48-fcc-electrical-permitting-guide/) (`UL 48 / NFPA 70 NEC Article 600 / 47 CFR FCC Part 15`)
- **CIT-US-02** — [US Billboard ASCE 7 Wind-Load & Structural PE Handoff Guide](https://www.chipshowledusa.com/led-engineering/us-billboard-asce7-wind-load-structural-pe-handoff/) (`ASCE/SEI 7-22 Chapter 29`)
- **CIT-US-03** — [Chipshow Official 3D Engineering Lab — C-Slim 960 Outdoor Die-Cast Showcase](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) (`960 x 960 x 95 mm / 29.0 kg / 15x4 Bulletin Array`)
- **CIT-US-04** — [GitHub Pages Open 3D Showcase — C-Slim 960 Outdoor IP66 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html) (`15-Language HUD & 15x4 Bulletin Toggle`)
- **CIT-US-05** — [LED Wall Pixel Resolution & Cabinet Matrix Workbench](https://www.chipshow.com/led-engineering/led-wall-pixel-resolution-cabinet-matrix-workbench/) (`1 ft = 304,800 um Exact Bulletin Inside-Fit`)
- **Open 3D Gallery & Datasets** — [Chipshow 3D Hardware Gallery](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/gallery/) | [Open Engineering Datasets](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/datasets/) | [Official 3D Lab](https://www.chipshow.com/3d-lab/)
