# 2026 EU & UK Commercial DOOH CE EN 55032, IEC 60364-5-53 30 mA RCD (< 9 mA) Earth-Leakage, UKCA Boundary, Eurostat 5-Year TCO & Strict EN 12966 VMS Separation Benchmark

- **Dataset ID**: `eu_ce_en55032_rcd_tco_2026`
- **Schema Version**: `chipshow_open_engineering_dataset_v2026.1`
- **License**: `CC-BY-4.0` (Creative Commons Attribution 4.0 International)
- **Publisher**: Shenzhen Chip Optech Co., Ltd. (Chipshow)
- **Canonical Dataset Hub**: https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/datasets/
- **Data Classification**: `worked_engineering_examples`

## 1. Four Non-Negotiable European & UK Engineering Rules

1. **Strict `< 9 mA` Planning Limit on `30 mA` RCD Circuits (`IEC 60364-5-53 §531.2.3.2`)**: To prevent nuisance tripping across damp European mornings and capacitive EMI filter transients, steady protective-conductor earth-leakage current on a conditional `30 mA` RCD / RCBO branch must stay strictly **`< 9 mA`** (`0.30 × 30 mA`). At a typical `0.60 mA` PSU earth leakage, **`14` PSUs (`8.40 mA`)** pass with `0.60 mA` filter allowance, whereas **`15` PSUs (`9.00 mA`)** and **`16` PSUs (`9.60 mA`)** fail strict `< 9 mA` planning and must be split across separate RCBO sub-circuits (`Verify PSU leakage datasheet on project BOM`).
2. **CE `EN 55032` Class A vs. Class B Site Zoning**: Commercial highway and stadium displays (`> 30 m` from residential broadcast receivers) typically follow `EN 55032` Class A with mandatory Class A technical documentation warning; retail high-street facades directly integrated into residential apartments (`< 30 m`) frequently require `EN 55032` Class B radiated/conducted screening (`Verify on project BOM`).
3. **UKCA vs. CE Jurisdictional Split**: Great Britain (`England, Scotland, Wales`) maintains indefinite recognition of `CE` marking alongside `UKCA` across covered EMC (`2014/30/EU`), LVD (`2014/35/EU`), and RoHS regulations; **Northern Ireland** requires `CE` (or `CE + UKNI` when a UK body is mandated, never `UKCA` alone).
4. **STRICT `EN 12966` Traffic VMS-Only Firewall**: `EN 12966:2014+A1:2018` under Construction Products Regulation `(EU) No 305/2011` applies **exclusively** to statutory roadway/highway Variable Message Traffic Signs (**Chipshow `C-TRA-VMS` series ONLY**). Commercial advertising billboards, retail mall displays, and architectural facades (`C-Slim`, `C-Fit-Easy`, `C-Smart`, `C-Trans`) are **NEVER** within `EN 12966` scope—even when visible from a public road.

## 2. Eurostat Commercial kWh 5-Year (`1,825`-Day) TCO Formula

Using the deterministic 24-hour commercial outdoor DOOH duty profile on `230/400 V 50 Hz`:
- **Daytime Peak (`10 h`)**: `3.2 kW × 10 h = 32.0 kWh`
- **Evening Dimmed (`6 h`)**: `1.2 kW × 6 h = 7.2 kWh`
- **Overnight Standby / Telemetry (`8 h`)**: `0.1 kW × 8 h = 0.8 kWh`
- **Totals**: **`40.0 kWh/day`** = **`14,600 kWh/year`** = **`73,000 kWh` over 5 years** (`€146/year` or `€730` 5-year OPEX sensitivity per `€0.01/kWh`).

## 3. Structured 11-Row Benchmark Table (`rows` Mirror)

| Row ID | Scenario Code | Category | Hardware Scope | Input (`Qty` or `kW`) | Rate (`mA` or `€/kWh`) | Subtotal (`mA` or `kWh/yr`) | Limit (`mA`) or 5-Yr `€` | Compliance Verdict |
|---|---|---|---|---:|---:|---:|---:|---|
| `EU-DOOH-01` | `RCD_30mA_12PSU_Conservative_Pass` | IEC 60364-5-53 30 mA RCD Earth Leakage | Commercial DOOH Branch (C-Slim / C-Fit-Easy) | `12.0` | `0.6` | `7.2` | `9.0` | `PASS_7.20mA_STRICTLY_BELOW_9mA_LIMIT` |
| `EU-DOOH-02` | `RCD_30mA_14PSU_Upper_Safe_Pass` | IEC 60364-5-53 30 mA RCD Earth Leakage | Commercial DOOH Branch (C-Slim / C-Fit-Easy) | `14.0` | `0.6` | `8.4` | `9.0` | `PASS_8.40mA_STRICTLY_BELOW_9mA_LIMIT` |
| `EU-DOOH-03` | `RCD_30mA_15PSU_9mA_Boundary_Fail` | IEC 60364-5-53 30 mA RCD Earth Leakage | Commercial DOOH Branch (15 PSUs on single 30 mA RCD) | `15.0` | `0.6` | `9.0` | `9.0` | `FAIL_9.00mA_VIOLATES_STRICT_LT_9mA_RULE` |
| `EU-DOOH-04` | `RCD_30mA_16PSU_9_6mA_Nuisance_Trip` | IEC 60364-5-53 30 mA RCD Earth Leakage | Commercial DOOH Branch (16 PSUs on single 30 mA RCD) | `16.0` | `0.6` | `9.6` | `9.0` | `FAIL_9.60mA_SPLIT_ACROSS_MULTIPLE_RCBOS` |
| `EU-DOOH-05` | `CE_EN55032_ClassA_Commercial_vs_ClassB_Residential` | CE EMC & LVD Conformity Scope | C-Slim / C-Fit-Easy / C-Smart / C-Trans Commercial DOOH | `3.2` | `0.0` | `0.0` | `30.0` | `MATCH_CLASS_A_GT_30M_VS_CLASS_B_RESIDENTIAL` |
| `EU-DOOH-06` | `UK_GB_CE_or_UKCA_vs_Northern_Ireland_CE_UKNI` | UK Post-Brexit Conformity Boundary | Commercial DOOH & Indoor COB Displays | `3.2` | `0.0` | `0.0` | `0.0` | `PASS_GB_ACCEPTS_CE_OR_UKCA_NI_REQUIRES_CE` |
| `EU-DOOH-07` | `EN12966_Strict_Traffic_VMS_Only_Separation` | Statutory Traffic VMS vs Commercial DOOH Firewall | C-TRA-VMS Dedicated Road Traffic VMS ONLY (NEVER commercial billboards) | `0.0` | `0.0` | `0.0` | `0.0` | `STRICT_VMS_ONLY_NEVER_APPLY_TO_COMMERCIAL_DOOH` |
| `EU-DOOH-08` | `Eurostat_5Yr_TCO_Band_Low_019_EUR` | Eurostat Commercial Electricity 5-Year TCO | Reference 40.0 kWh/day Outdoor Commercial DOOH Array | `3.2` | `0.19` | `14600.0` | `13870.0` | `MODEL_2774_EUR_YR_13870_EUR_5YR` |
| `EU-DOOH-09` | `Eurostat_5Yr_TCO_Band_Baseline_020_EUR` | Eurostat Commercial Electricity 5-Year TCO | Reference 40.0 kWh/day Outdoor Commercial DOOH Array | `3.2` | `0.2` | `14600.0` | `14600.0` | `MODEL_2920_EUR_YR_14600_EUR_5YR` |
| `EU-DOOH-10` | `Eurostat_5Yr_TCO_Band_MidHigh_021_EUR` | Eurostat Commercial Electricity 5-Year TCO | Reference 40.0 kWh/day Outdoor Commercial DOOH Array | `3.2` | `0.21` | `14600.0` | `15330.0` | `MODEL_3066_EUR_YR_15330_EUR_5YR` |
| `EU-DOOH-11` | `Eurostat_5Yr_TCO_Metro_028_EUR_AutoLux_15pct_Save` | Eurostat Commercial Electricity 5-Year TCO | 34.0 kWh/day Optimized Auto-Dimming & High-Efficiency Binning | `2.72` | `0.28` | `12410.0` | `17374.0` | `SAVES_3066_EUR_OVER_5YRS_VS_UNOPTIMIZED_20440_EUR` |

## 4. Verified Live Reference Links

- **CIT-EU-01** — [EU Commercial DOOH CE EN 55032 & IEC 60364 Compliance Guide](https://chipshow.eu/led-engineering/eu-commercial-dooh-ce-en55032-iec60364-guide/) (`EMC 2014/30/EU EN 55032 / LVD 2014/35/EU EN IEC 62368-1`)
- **CIT-EU-02** — [EU 30 mA RCD Earth-Leakage (< 9 mA) Circuit Sizing Benchmark](https://chipshow.eu/led-engineering/eu-30ma-rcd-earth-leakage-circuit-sizing/) (`IEC 60364-5-53:2019/AMD1:2020 §531.2.3.2`)
- **CIT-EU-03** — [UK & EU Transit Signage CE / UKCA & Strict EN 12966 Traffic VMS-Only Scope](https://chipshow.eu/led-engineering/uk-eu-transit-signage-ce-ukca-en12966-scope/) (`EN 12966:2014+A1:2018 (Traffic VMS-Only, C-TRA-VMS)`)
- **CIT-EU-04** — [EU Commercial DOOH Eurostat 2026 Energy Audit & Tariff Sensitivity](https://chipshow.eu/led-engineering/eu-commercial-dooh-eurostat-2026-energy-audit/) (`40 kWh/day (14,600 kWh/yr) Eurostat Commercial Tariff Model`)
- **CIT-EU-05** — [Chipshow Official 3D Engineering Lab Hub](https://www.chipshow.com/3d-lab/) (`15-Language European & Global 3D Showcases`)
- **Open Datasets & Multilang Hub** — [Open Engineering Datasets](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/datasets/) | [15-Language Engineering Hub](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/) | [3D Hardware Gallery](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/gallery/)
