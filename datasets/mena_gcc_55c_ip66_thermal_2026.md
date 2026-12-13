# 2026 MENA & GCC 55°C Desert Ambient Thermal Derating, IP66 / IP67 Ingress Protection, Coastal Salt-Spray Checklist & Arabic RTL BDI Tender Clause Benchmark

- **Dataset ID**: `mena_gcc_55c_ip66_thermal_2026`
- **Schema Version**: `chipshow_open_engineering_dataset_v2026.1`
- **License**: `CC-BY-4.0` (Creative Commons Attribution 4.0 International)
- **Publisher**: Shenzhen Chip Optech Co., Ltd. (Chipshow)
- **Canonical Dataset Hub**: https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/datasets/
- **Data Classification**: `worked_engineering_examples`

## 1. MENA / GCC Desert Thermal & Coastal Engineering Baseline

Outdoor DOOH installations across Riyadh, Jeddah, Dubai, Abu Dhabi, Doha, Kuwait City, Manama, and Muscat encounter simultaneous extremes: **`50°C–55°C` shaded dry-bulb ambient temperatures**, **`950–1,050 W/m²` direct solar irradiance**, fine **Haboob** silica dust storms, and **`85%–95%` relative humidity saline aerosol** along the Arabian Gulf and Red Sea coastlines.

1. **55°C Thermal Derating Curve vs. Hard Breaker Trips**: Standard industrial switching PSUs begin linear output derating above `45°C–50°C` (typically `70%` rated output capacity at `55°C` ambient). By sizing PSU load at `<= 75%` during `6,500 nits` daytime peak and pairing die-cast magnesium passive fin conduction (`C-Slim`, `960 × 960 mm`, `29.0 kg`) or cabinet-free silicone-potted conduction (`C-Smart`, `640 × 320 mm`, `5.24 kg`, `IP67`) with closed-loop auto-brightness derating (`80%` = `5,200 nits` at `55°C` peak), displays remain legible in direct sun without thermal shutdown or fragile closed-loop HVAC cabinets (`Verify PSU derating curve on project BOM`).
2. **IP66 vs. IP67 Ingress Selection (`IEC 60529`)**: Specify **`IP66`** dust-tight + high-pressure water-jet sealing on enclosed die-cast cabinets (`C-Slim 960 Outdoor`) or **`IP67`** full potted monoblock sealing (`C-Smart`) for exposed coastal promenades and zero-fan sandstorm immunity (`Verify exact IP option on project BOM`).
3. **Coastal Salt-Spray Corrosion Checklist (`< 5 km` Shoreline)**: Require `A4 / AISI 316` stainless fasteners, double-sided conformal-coated PCBs, UV-stable silicone potting, locking waterproof aviation connectors, and salt-mist coating qualification per `ISO 9227` / `ASTM B117` (`Verify required exposure duration hours on project BOM` — zero fabricated certificate claims).

## 2. Copy-Ready Arabic `dir="rtl"` + `<bdi>` Protected Tender Clauses

All Arabic tender snippets below enforce strict `dir="rtl"` layout with `<bdi>` bidirectional isolation around `<bdi>IP66</bdi>`, `<bdi>IP67</bdi>`, `<bdi>6,500 nits</bdi>`, `<bdi>960 × 960 mm</bdi>`, and `<bdi>55°C</bdi>` so technical numbers and units never invert inside Word, PDF, or web portals:

### AR-RFP-01 — 55°C Desert Thermal Derating & 6,500 nits Direct-Sunlight Luminance

```html
<div dir="rtl" lang="ar">يجب أن تُصمَّم خزائن العرض الخارجية بمقاس <bdi>960 × 960 mm</bdi> من سبائك المغنيسيوم أو الألمنيوم المصبوب بتبديد حراري مباشر بدون الاعتماد على وحدات تكييف خارجية مغلقة، مع تحقيق سطوع نهاري معاير قدره <bdi>6,500 nits</bdi> وتفعيل منحنى خفض حراري تلقائي آمن عند درجة حرارة محيطة تصل إلى <bdi>55°C</bdi> ودرجة حماية <bdi>IP66</bdi>.</div>
```

### AR-RFP-02 — IP66 / IP67 Sandstorm (Haboob) & Monsoon Water-Jet Sealing

```html
<div dir="rtl" lang="ar">تخضع الواجهة الأمامية والخلفية لخزانة <bdi>C-Slim</bdi> بمقاس <bdi>960 × 960 mm</bdi> لدرجة إحكام <bdi>IP66</bdi> ضد العواصف الرملية ونفث المياه القوي وفق <bdi>IEC 60529</bdi>، أو وحدة <bdi>C-Smart</bdi> المصبوبة بالكامل بدرجة <bdi>IP67</bdi> ومقاس <bdi>640 × 320 mm</bdi> في المواقع المكشوفة عالية الرطوبة.</div>
```

### AR-RFP-03 — Red Sea & Arabian Gulf Coastal Salt-Spray Corrosion Protection

```html
<div dir="rtl" lang="ar">في المواقع الساحلية الواقعة ضمن نطاق <bdi>5 km</bdi> من الخليج العربي أو البحر الأحمر وعند حرارة محيطة تبلغ <bdi>55°C</bdi>، يُشترط استخدام براغي فولاذ مقاوم للصدأ <bdi>A4 / AISI 316</bdi> وطلاء واقٍ للوحات الإلكترونية ومواصفة مقاومة رذاذ الملح وفق <bdi>ISO 9227 / ASTM B117</bdi> مع التحقق من ساعات الاختبار في جدول الكميات.</div>
```

## 3. Structured 10-Row Thermal, Ingress & Coastal Benchmark Table (`rows` Mirror)

| Row ID | Scenario | Ambient (°C) | Solar (W/m²) | Series | Envelope | IP Rating | PSU Cap (%) | Sustained (nits) | Arabic RTL `<bdi>` Clause |
|---|---|---:|---:|---|---|---|---:|---:|---|
| `MENA-01` | `Thermal_35C_Baseline_Full_6500Nits` | `35` | `800` | C-Slim 960 Outdoor / C-Fit-Easy | `960 × 960 mm` | `IP66` | `100.0` | `6500` | <span dir="rtl" lang="ar">تشغيل قياسي بسطوع <bdi>6,500 nits</bdi> ومقاس <bdi>960 × 960 mm</bdi> وحماية <bdi>IP66</bdi> عند <bdi>35°C</bdi>.</span> |
| `MENA-02` | `Thermal_45C_PreSummer_Headroom_Hold` | `45` | `950` | C-Slim 960 Outdoor | `960 × 960 mm` | `IP66` | `92.0` | `6500` | <span dir="rtl" lang="ar">ثبات السطوع عند <bdi>6,500 nits</bdi> لخزانة <bdi>960 × 960 mm</bdi> بدرجة <bdi>IP66</bdi> حتى <bdi>45°C</bdi>.</span> |
| `MENA-03` | `Thermal_50C_Direct_Sun_Magnesium_Fin` | `50` | `1000` | C-Slim (Ma) / C-Slim CA | `960 × 960 mm` | `IP66` | `80.0` | `5850` | <span dir="rtl" lang="ar">خفض حراري متدرج إلى <bdi>5,850 nits</bdi> لخزانة المغنيسيوم <bdi>960 × 960 mm</bdi> عند <bdi>50°C</bdi>.</span> |
| `MENA-04` | `Thermal_55C_GCC_Peak_Auto_Derating` | `55` | `1050` | C-Slim 960 Outdoor | `960 × 960 mm` | `IP66` | `70.0` | `5200` | <span dir="rtl" lang="ar">حماية حرارية تلقائية عند <bdi>55°C</bdi> لخزانة <bdi>960 × 960 mm</bdi> بمعيار <bdi>IP66</bdi> وسطوع مرجعي <bdi>6,500 nits</bdi>.</span> |
| `MENA-05` | `Thermal_55C_Monoblock_CSmart_IP67` | `55` | `1050` | C-Smart Monoblock | `640 × 320 mm` | `IP67` | `70.0` | `5200` | <span dir="rtl" lang="ar">وحدة <bdi>C-Smart</bdi> بدون خزانة بمقاس <bdi>640 × 320 mm</bdi> وإحكام <bdi>IP67</bdi> عند حرارة <bdi>55°C</bdi>.</span> |
| `MENA-06` | `Internal_65C_Overtemp_LimpHome_Guard` | `60` | `1050` | C-Slim / C-Fit-Easy / C-Smart | `960 × 960 mm` | `IP66` | `50.0` | `3250` | <span dir="rtl" lang="ar">حماية طوارئ عند تجاوز الحرارة الداخلية <bdi>65°C</bdi> مع إنذار مراقبة فوري لخزانة <bdi>960 × 960 mm</bdi>.</span> |
| `MENA-07` | `Ingress_Haboob_FineSilica_IP66_Gasket` | `55` | `1000` | C-Slim 960 Outdoor | `960 × 960 mm` | `IP66` | `70.0` | `5200` | <span dir="rtl" lang="ar">إحكام كامل ضد الغبار والعواصف الرملية بدرجة <bdi>IP66</bdi> ومقاس <bdi>960 × 960 mm</bdi> وسطوع <bdi>5,200 nits</bdi> حتى <bdi>55°C</bdi>.</span> |
| `MENA-08` | `Coastal_SaltSpray_5km_Marine_Shoreline` | `50` | `950` | C-Slim / C-Smart Coastal Spec | `960 × 960 mm` | `IP66 / IP67` | `80.0` | `5850` | <span dir="rtl" lang="ar">مواصفة مقاومة رذاذ الملح الساحلي <bdi>ISO 9227</bdi> وبراغي <bdi>AISI 316</bdi> مع حماية <bdi>IP66</bdi> / <bdi>IP67</bdi>.</span> |
| `MENA-09` | `GCC_Mains_KSA_60Hz_vs_UAE_Qatar_50Hz` | `55` | `1000` | C-Slim / C-Fit-Easy / C-Smart | `960 × 960 mm` | `IP66` | `70.0` | `5200` | <span dir="rtl" lang="ar">توافق تغذية كهربائية <bdi>220–240V 50/60Hz</bdi> مع مانع صواعق <bdi>SPD Type 2</bdi> عند <bdi>55°C</bdi>.</span> |
| `MENA-10` | `Glazing_Louver_41_36pct_Atrium_Airflow` | `50` | `950` | C-Trans Facade P10.41 | `1,000 × 500 mm` | `IP65` | `80.0` | `5500` | <span dir="rtl" lang="ar">واجهة شفافة بمقاس <bdi>1,000 × 500 mm</bdi> ونسبة نفاذية هندسية فعلية <bdi>41.36%</bdi> مقابل <bdi>50%</bdi> اسمية.</span> |

## 4. Verified Live Reference Links

- **CIT-MENA-01** — [Chipshow Arabic Outdoor Full-Color LED Display Hub (RTL)](https://www.chipshow.com/ar/full-color-outdoor-led-display/) (`MENA / GCC Outdoor LED Specifications (ar)`)
- **CIT-MENA-02** — [Chipshow Arabic Mesh vs Transparent LED Facades Engineering Guide (RTL)](https://www.chipshow.com/ar/mesh-vs-transparent-led-facades/) (`Curtain-Wall Daylight & Wind Permeability (ar)`)
- **CIT-MENA-03** — [Interactive 3D C-Slim 960 Outdoor IP66 Showcase (Arabic RTL + BDI HUD)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=ar) (`960 × 960 mm / IP66 / ?lang=ar RTL HUD`)
- **CIT-MENA-04** — [Interactive 3D Transparent Louver Media Facade Showcase (Arabic RTL + BDI HUD)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=ar) (`1,000 × 500 mm / 41.36% Measured Openness / ?lang=ar`)
- **CIT-MENA-05** — [Chipshow Official 3D Lab — C-Slim 960 Outdoor](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) (`Die-Cast Outdoor Cabinet Mechanical Inspection`)
- **Arabic CSM Home & 15-Lang Hubs** — [Chipshow Arabic Home](https://www.chipshow.com/ar/) | [15-Language Engineering Hub](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/) | [Open Engineering Datasets](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/datasets/)
