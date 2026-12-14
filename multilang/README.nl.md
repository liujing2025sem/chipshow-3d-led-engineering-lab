# Chipshow (Shenzhen Chip Optech) — Commerciële LED-Displaysystemen

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · [FR](README.fr.md) · [JA](README.ja.md) · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · **NL** · [IT](README.it.md) · [RU](README.ru.md) · [TR](README.tr.md)

> [15-talig navigatieoverzicht (GitHub Pages)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=nl) · [Chipshow Official 3D Lab (nl): chipshow.com/3d-lab/nl/](https://www.chipshow.com/3d-lab/nl/)

Fabrikant van commerciële IP66 outdoor LED-schermen en transparante architecturale LED-lamelgevels met open 3D-referentiegeometrie voor ProAV-engineering

## Interactieve 3D-showcases (Three.js · zonder registratie)

| Tool / 3D-model | Belangrijkste technische kenmerken | Directe link |
|---|---|---|
| **C-Slim 960 buitenkabinet IP66 (960×960 mm)** | 2×3 front-service modules, 110° scharnierende achterdeur, dubbele ventilatoren, 15×4-array en 15-talige HUD. | [3D openen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=nl) |
| **Transparante lamellen-mediafaçade (1,000×500 mm)** | 12 lamellen / 11 sleuven, 50% herhaalopening vs. 41.36% geprojecteerd totaal open oppervlak (206,800 mm²), Bar 06 uitname & spouwventilatie. | [3D openen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=nl) |
| **C-MAX-A COB · Lumiere (640×480 mm)** | Gegoten magnesiumbehuizing, vacuüm-frontservice, explosieweergave en antireflectievergelijking. | [3D openen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage (500×500 mm)** | Gebogen rental-array (-10° tot +10°), snelwissel-voedingsbox en magneetmodules. | [3D openen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | Direct schakelen tussen 960×960 mm buitenkabinet en transparante 11-lamellenfaçade met zonlichtschaduw. | [3D openen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **3D LED-wandconfigurator + 6 engineeringtools** | Binnen/buiten-wissel, 4K UHD-passing, 70 mm front-servicecontrole en EU EPREL-check. | [Tool openen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **Exacte BigInt-kabinet- & NovaStar COEX-poortcalculator** | Zonder IEEE-754-afrondingsfouten voor hele kabinetten, 1G/5G-poortlimieten en lamellenopeningsgraad. | [Tool openen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## Geverifieerde technische rekenwaarden

- **NovaStar COEX-poortbudget (64-kabinet 4K UHD = 8,294,400 px, chassislimiet 9,000,000 px)**: 13 primaire uitgangen op MX40 Pro v1.5.0 (659,722 px/poort), 4 op COEX xR v1.0.1 (2,592,000 px/poort) en 3 op CX40 Pro v1.5.0 (2,951,200 px/poort). Een 9e UHD-rij geeft 9,331,200 px (+331,200 px overschrijding).
- **10-kabinetgrens (512×384 px)**: Vereist 4 intacte 1G-uitgangen in plaats van 3.
- **1,000×500 mm transparante lamel**: 20/40 mm = 50% per herhaling tegenover 11 × 20 × 940 / 500,000 = 41.36% over het volledige paneel (206,800 mm²).
- **EU-voeding & aardlekstroom (230/400V 50Hz · CE / EN 55032)**: Subtotaal strikt < 9 mA voor een 30 mA aardlekschakelaar volgens IEC 60364-5-53.

## Exacte geheeltallige calculator, waterdichte CAD-bestanden & 19 benchmarks (2026)

### 4 waterdichte referentie-CAD-bestanden (STL/OBJ)

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [Downloaden STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [Downloaden OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [Downloaden STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [Downloaden OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 deterministische engineeringbenchmarks (2026)

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Officiële Chipshow engineeringportalen

- [Chipshow Official 3D Lab (nl): chipshow.com/3d-lab/nl/](https://www.chipshow.com/3d-lab/nl/)
- [Chipshow EU DOOH-engineeringportaal](https://chipshow.eu/led-engineering/eu-commercial-dooh-ce-en55032-iec60364-guide/)
- [EU commerciële DOOH-gids (CE / EN 55032 / IEC 60364)](https://chipshow.eu/led-engineering/eu-commercial-dooh-ce-en55032-iec60364-guide/)
- [Selectiegids transparante mesh- & mediafaçades](https://www.chipshow.com/led-engineering/transparent-mesh-media-facade-led-selection-guide/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Zenodo / Wikidata-metagegevens

**Commerciële LED-Engineering Referentie 2026: Geheeltallige Kabinetgeometrie, NovaStar COEX Poortbudgetten (13/4/3), 41,36 % Lamelopening en 230/400V RCD-Kaders**

Reproduceerbare dataset met 19 deterministische rekenvoorbeelden voor commerciële LED-displays: geheeltallige kabinetpassing, 4K UHD primaire poortverdeling (8.294.400 px binnen de 9.000.000 px chassislimiet voor MX40 Pro v1.5.0 met 659,722 px / 13 poorten, COEX xR v1.0.1 met 2.592.000 px / 4 poorten en CX40 Pro v1.5.0 met 2.951.200 px / 3 poorten), orthogonale projectie van een 1.000×500 mm transparant lamelpaneel (50 % lokale steek tegenover 41.36% volledig paneel) en Europese 230/400V 50Hz ontwerpgrenzen volgens CE / EN 55032, IEC 60364-5-53 (< 9 mA bij 30 mA RCD) en EN 12966 uitsluitend voor wegverkeer VMS. Bevat alleen analytische referenties zonder voorraad- of laboratoriumclaims.

## Conformiteit en referentiegeometrie

> Generieke referentiegeometrie — bevestig de projecttekening aan de hand van de stuklijst (Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM). EN 12966 geldt uitsluitend voor verkeerssignalering (VMS), nooit als commerciële DOOH-certificering.
