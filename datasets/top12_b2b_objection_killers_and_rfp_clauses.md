# LED display procurement questions and RFP clauses

CC BY 4.0 · Shenzhen Chip Optech Co., Ltd.

## OBJ-01 · How do we prevent nuisance trips on a 30 mA RCD?

### Engineering evidence

Under IEC 60364-5-53:2019/AMD1:2020 §531.2.3.2, a circuit protected by a 30 mA RCD must keep aggregate steady-state protective-conductor leakage current strictly below 0.3 x IΔn (< 9 mA). With an illustrative 0.6 mA steady leakage per switching PSU, both 15 PSUs (9.0 mA) and 16 PSUs (9.6 mA) fail strict < 9 mA even before auxiliary EMI filters and controllers. High-power arrays (C-Slim 960, C-Fit-Easy, C-Smart) must be split across balanced 230/400 V 50 Hz RCBO circuits sized from project-BOM PSU datasheets and verified by the licensed electrical designer.

### Copy-ready RFP clause (STE-100)

> For every LED display branch circuit protected by a 30 mA residual current device (RCD/RCBO), the supplier shall declare the maximum steady-state protective-conductor leakage current per power supply unit (PSU) from the PSU manufacturer datasheet. The electrical distribution schedule shall limit total steady-state leakage per 30 mA circuit to strictly less than 9 mA (0.3 x IΔn per IEC 60364-5-53 §531.2.3.2), including controllers, auxiliary fans, and line filters. The contractor shall split cabinets across dedicated RCBO branches and confirm the applicable national wiring edition before energization.

[Engineering reference](https://chipshow.eu/led-engineering/eu-30ma-rcd-earth-leakage-circuit-sizing/) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=rcd-leakage)

## OBJ-02 · What does our local engineer need to sign off on wind loads?

### Engineering evidence

An LED manufacturer never substitutes for a locally licensed Professional Engineer (PE) on site-specific ASCE 7 wind, seismic, ice, steel, and foundation calculations. Chipshow accelerates PE sign-off by supplying verified mechanical data: C-Slim (Ma)/CA (960 x 960 x 95 mm, 29.0 kg), C-Fit-Easy (960 x 960 x 130 mm, 34.0 kg, forged top lifting eye-bolts), and C-Smart (640 x 320 x 65 mm, 5.24 kg). On a standard 48 x 14 ft (14,630.4 x 4,267.2 mm) US bulletin, 15 x 4 = 60 intact 960 x 960 mm cabinets fit cleanly (14.40 x 3.84 m active face, 230.4 x 427.2 mm trim) versus 29 x 8 = 232 intact 500 x 500 mm cabinets; always confirm final fasteners on the project mechanical drawing.

### Copy-ready RFP clause (STE-100)

> The LED manufacturer shall supply a project-specific mechanical submittal showing exact cabinet outer dimensions (mm and inches), typical net mass per cabinet (kg and lb), mounting-boss coordinates, fastener thread/grade specifications, rear or front service access envelope, and projected solid or open face area. A locally licensed Professional Engineer (PE) retained by the buyer or sign contractor shall perform all site-specific ASCE 7 wind, seismic, ice, sub-frame, and foundation calculations and issue the stamped permit drawings prior to fabrication.

[Engineering reference](https://www.chipshowledusa.com/led-engineering/us-billboard-asce7-wind-load-structural-pe-handoff/) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=asce7-wind-pe)

## OBJ-03 · Can the screen stay readable in direct sun without exceeding our power budget?

### Engineering evidence

Direct-sunlight DOOH readability requires calibrated white-balance luminance of at least 6,500 nits paired with matte-black UV-stabilized anti-glare louvers. Chipshow C-Slim (Ma)/CA and C-Fit-Easy offer 6,000-11,000 nits typical/configurable daylight tiers with automatic ambient-light dimming sensors to comply with night luminance limits. In a deterministic Eurostat sensitivity example ((3.2 kW x 10 h) + (1.2 kW x 6 h) + (0.1 kW x 8 h) = 40 kWh/day = 14,600 kWh/year), annual electricity cost equals EUR 2,774 / 2,920 / 3,066 at EUR 0.19 / 0.20 / 0.21 per kWh; verify project-specific peak and average W/m2 on the quoted BOM.

### Copy-ready RFP clause (STE-100)

> Outdoor direct-sunlight displays shall deliver a minimum calibrated white-balance luminance of 6,500 nits (or higher project-specified tier up to 10,000+ nits for unshaded south/west exposure) measured after white-balance calibration at D65. Each module shall incorporate matte-black UV-resistant anti-glare louvers. The control system shall include an automatic ambient-light dimming sensor and programmable time schedule to meet local nighttime luminance limits, and the supplier shall state both maximum and typical average power density (W/m2) on the quotation BOM.

[Engineering reference](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=6500-nit-daylight)

## OBJ-04 · Can we replace modules, power supplies and receiving cards without rear access?

### Engineering evidence

True serviceability must verify extraction clearance for all three field-replaceable units (LED modules, switching PSUs, and receiving cards). C-MAX-A COB (640 x 480 x 70 mm, 7.5 kg) uses dual-cup vacuum-suction front service for modules. Technicians can also reach the receiving cards and PSUs from the front without a rear catwalk. Outdoors, C-Fit-Easy (960 x 960 x 130 mm, 34.0 kg) exposes internal PSU and receiving card through a weatherproof 4 x 4 slide-out front-service module bay on stainless guide rails, while C-Slim 960 (960 x 960 x 95 mm, 29.0 kg) combines front module pull, a slide-out PSU/receiver tray, and a 110-degree hinged rear service door where rear walkways exist.

### Copy-ready RFP clause (STE-100)

> The supplier shall specify whether LED modules, power supplies, and receiving cards are each serviceable from the front, rear, or both. For zero-rear-access wall mounts, all three component classes shall be replaceable from the front face without removal of adjacent cabinets. For C-MAX-A COB, the supplier shall provide a dual-cup vacuum-suction tool for front module removal. For rear-serviced outdoor structures, the mechanical submittal shall state exact rear-door swing radius, clear walkway depth, and module extraction travel before steel fabrication begins.

[Engineering reference](https://www.chipshow.com/led-engineering/front-service-psu-card-clearance-audit/) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=front-rear-service)

## OBJ-05 · How do COB, GOB and SMD compare for damage, repairs and spare parts?

### Engineering evidence

Flip-Chip COB (C-MAX-A COB P1.25 / P1.53 / P1.86, 640 x 480 x 70 mm native 4:3 cabinet tiling cleanly into 16:9 arrays such as 4 x 3 = 2,560 x 1,440 mm, 7.5 kg) delivers seamless matte optical resin encapsulation rated Front IP54 / Rear IP40 for high impact, moisture, and wipe-clean resistance. Technicians remove modules from the front with a dual-cup vacuum-suction tool and send them to a repair depot. GOB adds protective epoxy over SMD for high-touch edges (e.g., C-Shine-Plus rental options), while standard SMD (P2.5) allows field single-LED soldering at lower collision resistance. Mandating 3%-5% same-batch spare modules plus spare PSUs and receiving cards in the initial BOM eliminates repair downtime.

### Copy-ready RFP clause (STE-100)

> For indoor fine-pitch installations mounted below 2.0 m finished floor height or in public corridors, the supplier shall quote Flip-Chip COB (minimum front IP54 surface protection) or GOB-encapsulated modules and state the exact field-swap versus depot-repair workflow. Every bid shall itemize 3% to 5% same-batch spare LED modules (minimum 2 modules per wall), plus spare power supplies and receiving cards, manufactured from the identical LED wavelength/luminance bin and pre-loaded with factory calibration data.

[Engineering reference](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/mip-vs-cob-vs-smd-selector/) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=cob-gob-smd-spares)

## OBJ-06 · Why does a louver panel rated at 50% openness measure 41.36% across the full frame?

### Engineering evidence

On the C-Trans Facade P10.41 IP65 aluminum louver module (1,000 x 500 mm = 500,000 mm2 bounding face; 75 mm 3D coordination envelope vs 80 mm brochure depth, confirm on project mechanical drawing; 12.0 kg), 12 horizontal LED bars on a 40 mm vertical pitch leave 11 clear 20 mm slots. The center vertical repeat ratio is 20 / 40 = 50.0% nominal openness, whereas subtracting the 30 mm structural side rails (940 mm clear slot width) and top/bottom mounting flanges yields an exact whole-panel geometric open area of 11 x 20 x 940 = 206,800 mm2 / 500,000 mm2 = 41.36%. Keep C-Mesh strictly indoor IP20; geometric open area does not replace optical transmission tests or PE wind drag coefficients.

### Copy-ready RFP clause (STE-100)

> For transparent louver or media-facade LED systems, the supplier shall report both (1) center-section bar-repeat openness and (2) net whole-panel projected geometric open area after deducting perimeter rails, power boxes, and mounting brackets, expressed as clear area (mm2) divided by total cabinet bounding area (mm2). For 1,000 x 500 mm louver modules with 30 mm side rails and eleven 20 x 940 mm slots, the verifiable full-panel geometric baseline is 41.36% (206,800 / 500,000 mm2). Geometric openness shall not be cited as a substitute for PE-stamped aerodynamic drag coefficients or glazing daylight testing.

[Engineering reference](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=transparent-louver-openness)

## OBJ-07 · How many whole cabinets can a NovaStar port drive in low-latency mode?

### Engineering evidence

Exact-integer whole-cabinet accounting eliminates controller under-quoting at 8-bit 60 Hz full width. On NovaStar MX40 Pro v1.5.0 + A10s Pro (1G tabulated ceiling 659,722 px/port; 650,000 px conservative baseline), 10 cabinets of 512 x 384 = 196,608 px (1,966,080 px total) require 4 primary 1G ports rather than 3 (3 ports hold at most 3 x 3 = 9 intact cabinets). On a 64-cabinet 4K UHD wall (8 x 8 of 480 x 270 = 8,294,400 px), primary outputs are 13 on MX40 Pro (1G), 4 on COEX xR CX40 Pro/CA50E (5G, 2,592,000 px/port), or 3 on CX40 Pro v1.5.0 (5G, 2,951,200 px/port). Adding a 9th UHD row (72 cabinets = 9,331,200 px) fits 15 of 20 MX40 Pro ports yet breaches the 9,000,000 px chassis cap by 331,200 px; 10-bit/low-latency modes reduce per-port limits further per OEM manual.

### Copy-ready RFP clause (STE-100)

> The supplier shall submit an exact-integer signal topology diagram verified against the published controller manual for the required bit depth (8-bit or 10-bit), frame rate (50/60/120 Hz), and latency mode. Port allocation shall enforce whole-cabinet mapping with zero cabinet splitting across ports (e.g., 659,722 px/port tabulated 8-bit 60 Hz 1G ceiling on MX40 Pro v1.5.0, or 650,000 px planning cap) and shall independently verify both per-port pixel load and total controller chassis capacity (e.g., 9,000,000 px max on MX40 Pro), plus dedicated redundant backup ports where specified.

[Engineering reference](https://www.chipshow.com/3d-lab/port-calculator/) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=novastar-port-load)

## OBJ-08 · Which US electrical and FCC documents do we need for a billboard permit?

### Engineering evidence

A UL-Recognized power supply (UL 60950-1 / UL 62368-1 component mark) does not satisfy an AHJ demanding a UL 48 / ETL Listed Electric Sign assembly nameplate. US electric signs follow locally adopted NFPA 70 / NEC Article 600 including mandatory disconnect switches within sight (§600.6). Where site power is 480Y/277 V AC 60 Hz and outdoor cabinet PSUs (C-Slim, C-Fit-Easy, C-Smart) are rated 100-240 VAC, a listed step-down transformer and signed electrical one-line are required. FCC Part 15 Subpart B distinguishes Class A (commercial/industrial) from Class B (residential/mixed-use) and requires a US SDoC responsible party; always verify exact certificates against the project BOM.

### Copy-ready RFP clause (STE-100)

> Before shipment to a United States installation site, the supplier shall confirm in writing on the project BOM: (1) whether the complete display assembly carries UL 48 / ETL electric-sign listing (distinguished explicitly from component-only PSU recognition) and matching nameplate data; (2) exact cabinet AC input voltage and frequency range (confirming whether a locally supplied step-down transformer is required for 480Y/277 V feeds) and compatibility with NEC Article 600 including §600.6 disconnects; and (3) applicable FCC Part 15 Class A or Class B compliance documentation with a designated US SDoC responsible party.

[Engineering reference](https://www.chipshowledusa.com/led-engineering/us-outdoor-led-ul48-fcc-electrical-permitting-guide/) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=us-ul48-fcc-permitting)

## OBJ-09 · Does EN 12966 apply to a commercial billboard in Europe?

### Engineering evidence

EN 12966:2014+A1:2018 applies strictly and exclusively to road-traffic Variable Message Signs (VMS-only, such as dedicated traffic C-TRA-VMS systems) and NEVER governs commercial roadside, retail, or facade DOOH advertising screens; road visibility alone does not bring commercial DOOH under EN 12966. Commercial EU DOOH (230/400 V 50 Hz) follows CE directives EMC 2014/30/EU (EN 55032 Class A or B emission, EN 55035 immunity), LVD 2014/35/EU (EN IEC 62368-1), and RoHS, while UK deliveries distinguish Great Britain (sector CE recognition or UKCA) from Northern Ireland (CE or CE + UKNI) verified per project BOM.

### Copy-ready RFP clause (STE-100)

> For commercial advertising and architectural DOOH installations in the EU/EEA (230/400 V, 50 Hz), the supplier shall provide a product-specific EU Declaration of Conformity referencing EMC Directive 2014/30/EU (EN 55032 Class A or B as dictated by site zoning, plus EN 55035), LVD 2014/35/EU (EN IEC 62368-1), and RoHS; UK projects shall specify Great Britain (CE recognition or UKCA) or Northern Ireland (CE / CE+UKNI) conformity separately. EN 12966:2014+A1:2018 shall be mandated strictly and exclusively for road-traffic Variable Message Signs (VMS-only) and shall not be applied to commercial DOOH advertising displays.

[Engineering reference](https://chipshow.eu/led-engineering/uk-eu-transit-signage-ce-ukca-en12966-scope/) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=eu-ce-en55032-en12966)

## OBJ-10 · How will the display handle 55°C heat, sand and coastal exposure?

### Engineering evidence

Switching PSUs typically derate above 45-50°C ambient, so continuous 55°C desert DOOH operation requires sizing peak display load within the PSU manufacturer's 55°C derating curve paired with die-cast magnesium/aluminum thermal dissipation (C-Slim 960 x 960 x 95 mm, 29.0 kg, IP65 front/rear baseline and IP66 sealed enclosure architecture) or fanless cabinet-free IP67 silicone-potted monoblocks (C-Smart 640 x 320 x 65 mm, 5.24 kg, waterproof aviation pigtails, TUV-CE / ETL per BOM). Coastal sites within 5 km of seawater require PCB conformal coating, UV silicone gaskets, and corrosion-resistant fasteners; Arabic tender sheets enforce dir="rtl" with <bdi> isolation on IP66/IP67/55°C/6,500 nits.

### Copy-ready RFP clause (STE-100)

> For desert and coastal installations with ambient temperatures up to 55°C, the supplier shall submit the PSU temperature-derating curve confirming continuous operation at full rated daytime white brightness without thermal shutdown or external air-conditioning unless explicitly scoped. Enclosures shall provide minimum IP65/IP66 weather sealing (or IP67 silicone-potted cabinet-free modules such as 640 x 320 mm monoblocks for exposed coastal/sandstorm zones), PCB conformal coating, UV-stabilized silicone gaskets, and corrosion-resistant exterior fasteners verified on the project BOM.

[Engineering reference](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=ar) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=mena-55c-ip66-ip67)

## OBJ-11 · How can we match colours across production batches and future repairs?

### Engineering evidence

Preventing visible chromaticity patches requires synchronizing three controls: (1) locking active display modules and 3%-5% Day-1 spares to a single LED manufacturing lot and narrow wavelength/chromaticity/luminance bin; (2) storing factory pixel-by-pixel brightness and chroma calibration coefficients inside both on-module non-volatile memory (EEPROM) and receiving cards plus handing over archived calibration files so field swaps restore instant uniformity; and (3) verifying high-refresh driver performance (>= 3,840 Hz typical for camera-facing C-MAX-A COB and C-Shine-Plus stage walls) across dimmed operating states.

### Copy-ready RFP clause (STE-100)

> All LED modules for the active display and the accompanying 3% to 5% spare inventory shall be populated from a single synchronized LED manufacturing lot and matching wavelength, chromaticity, and luminous-intensity bins. The factory shall perform full-wall brightness and chromaticity calibration prior to shipment, store calibration coefficients in both on-module non-volatile memory and receiving cards, and deliver a digital archive of all calibration files plus the exact LED bin-code certificate with the commissioning handover package.

[Engineering reference](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-supplier-rfq-audit-checklist/) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=batch-binning-calibration)

## OBJ-12 · Can we check the cabinet design and calculations before paying a deposit?

### Engineering evidence

Chipshow eliminates pre-deposit black-box risk by offering zero-gate, login-free access to interactive 3D hardware verifiers across 15 languages (www.chipshow.com/3d-lab/ v3.0 and 5 Three.js mechanical showcases covering C-MAX-A COB, C-Shine-Plus -10..+10 deg arc locks, C-Slim 960 110-deg rear door & 15x4 array, C-Fit-Easy cutaway, and C-Trans 12-bar louver), open-source MIT BigInt port/cabinet math, watertight neutral STL/OBJ reference meshes, and 12 Blender Cycles 3D hardware renders. Every preview carries honest provenance labeling ('Chipshow 3D Hardware Visualization — Confirm final mechanical BOM on project drawing'), followed by formal signed mechanical drawing approval before mass production.

### Copy-ready RFP clause (STE-100)

> Prior to purchase-order release, the supplier shall provide zero-gate access to millimeter-scale 3D reference geometry (interactive viewer or neutral STL/OBJ envelope) and deterministic pixel, cabinet, power, and port-load calculations for engineering coordination. Release of factory mass production shall require written buyer approval of the project-specific mechanical drawing, electrical one-line BOM, LED bin sheet, and stated dispatch schedule; 3D visualizations serve coordination purposes only and shall never override the signed project mechanical drawing.

[Engineering reference](https://www.chipshow.com/3d-lab/) · [Request an engineering BOM](https://www.chipshow.com/contact/?source=rfp-suite&topic=zero-gate-3d-verification)
