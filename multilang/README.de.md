# Chipshow (Shenzhen Chip Optech) — Kommerzielle LED-Anzeigesysteme

[EN](README.md) · [AR](README.ar.md) · **DE** · [ES](README.es.md) · [FR](README.fr.md) · [JA](README.ja.md) · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · [IT](README.it.md) · [RU](README.ru.md) · [TR](README.tr.md)

> [15-Sprachen-Navigationshub (GitHub Pages)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=de) · [Chipshow Official 3D Lab (de): chipshow.com/3d-lab/de/](https://www.chipshow.com/3d-lab/de/)

Hersteller von kommerziellen Outdoor-LED-Displays (IP66) und transparenten architektonischen LED-Lamellenfassaden mit offener 3D-Planungsgeometrie

## Interaktive 3D-Showcases (Three.js · ohne Registrierung)

| Tool / 3D-Showcase | Technische Kernmerkmale | Direktlink |
|---|---|---|
| **C-Slim 960 Outdoor-IP66-Kabinett (960×960 mm)** | 2×3-Frontservice-Module, 110°-Scharniertür, Doppellüfter, 15×4-Array und 15-Sprachen-HUD. | [3D öffnen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=de) |
| **Transparente Lamellen-Medienfassade (1.000×500 mm)** | 12 Lamellen / 11 Schlitze, 50% Rasteröffnung vs. 41,36% (41.36%) Gesamtfläche (206.800 mm²), Bar-06-Ausbau & Hinterlüftung. | [3D öffnen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=de) |
| **C-MAX-A COB · Lumiere (640×480 mm)** | Magnesium-Druckgussgehäuse, Vakuum-Frontservice, Explosionsansicht und Entspiegelungsvergleich. | [3D öffnen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage (500×500 mm)** | Gebogenes Touring-Array (-10° bis +10°), Schnellwechsel-Netzteilbox und Magnetmodule. | [3D öffnen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | Dual-Modus für Outdoor-Festinstallation (960×960 mm) und transparente Fassade mit Sonnenlicht-Schattenwurf. | [3D öffnen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **3D-LED-Wand-Konfigurator + 6 Engineering-Tools** | Indoor/Outdoor-Umschaltung, 4K-UHD-Raster, 70-mm-Frontservice-Prüfung und EU-EPREL-Check. | [Tool öffnen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **Exakter BigInt-Kabinett- & NovaStar-COEX-Portrechner** | Ohne IEEE-754-Rundungsfehler für ganze Kabinette, 1G/5G-Controller-Ports und Lamellen-Öffnungsgrad. | [Tool öffnen](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## Verifizierte Konstruktions- und Port-Rechenwerte

- **NovaStar COEX Controller-Budget (64-Kabinett 4K UHD = 8,294,400 px, Chassis-Limit 9,000,000 px)**: 13 Primärausgänge am MX40 Pro v1.5.0 (659,722 px/Port), 4 am COEX xR v1.0.1 (2,592,000 px/Port) und 3 am CX40 Pro v1.5.0 (2,951,200 px/Port). Eine 9. UHD-Reihe ergibt 9,331,200 px (+331,200 px Überlauf).
- **10-Kabinett-Grenze (512×384 px)**: Erfordert 4 intakte 1G-Ausgänge statt 3.
- **1,000×500 mm Lamellenfassade**: 20/40 mm = 50% Einzelraster gegenüber 11 × 20 × 940 / 500,000 = 41.36% projizierter Gesamtöffnung (206,800 mm²).
- **EU-Netz & Schutztechnik (230/400V 50Hz · CE / EN 55032)**: Für 30-mA-RCDs nach IEC 60364-5-53 liegt die zulässige Ableitstrom-Zwischensumme strikt unter 9 mA (15 × 0,6 = 9,0 mA überschreitet bereits vor Nebenverbrauchern).

## Ganzzahl-Rechner, wasserdichte CAD-Meshes & 19 Benchmarks (2026)

### 4 wasserdichte Referenz-CAD-Dateien (STL/OBJ)

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [Herunterladen STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [Herunterladen OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [Herunterladen STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [Herunterladen OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 deterministische Engineering-Benchmarks (2026)

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Offizielle Chipshow Engineering-Portale

- [Chipshow Official 3D Lab (de): chipshow.com/3d-lab/de/](https://www.chipshow.com/3d-lab/de/)
- [Chipshow Deutschland / DACH Startseite](https://www.chipshow.com/de/)
- [Outdoor-LED-Displays (DE)](https://www.chipshow.com/de/full-color-outdoor-led-display/)
- [Mesh- vs. transparente LED-Fassaden (DE)](https://www.chipshow.com/de/mesh-vs-transparent-led-facades/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Zenodo- & Wikidata-Metadaten

**Kommerzielle LED-Engineering-Referenz 2026: Ganzzahlige Kabinettgeometrie, NovaStar-COEX-Portbudgets (13/4/3), 41,36 % Lamellen-Freifläche und 230/400V-RCD-Auslegung**

Reproduzierbarer Datensatz mit 19 deterministischen Berechnungsfällen für kommerzielle LED-Displays: ganzzahlige Kabinett-Belegung, 4K-UHD-Primärport-Allokation (8.294.400 px innerhalb des 9.000.000-px-Chassislimits über MX40 Pro v1.5.0 mit 659,722 px / 13 Ports, COEX xR v1.0.1 mit 2.592.000 px / 4 Ports und CX40 Pro v1.5.0 mit 2.951.200 px / 3 Ports), orthogonale Projektionsgeometrie eines 1.000×500-mm-Lamellenmoduls (50 % Einzeltakt vs. 41.36% Vollmodul-Freifläche) sowie europäische 230/400V-50Hz-Planungsgrenzen nach CE / EN 55032, IEC 60364-5-53 (< 9 mA bei 30-mA-RCD) und strikter VMS-Abgrenzung zur Verkehrsnorm EN 12966. Enthält ausschließlich analytische Referenzrechnungen ohne Labor- oder Bestandsbehauptungen.

## Konformitäts- und CAD-Referenzhinweis

> Allgemeine Referenzgeometrie — Projekt-Werkzeichnung gemäß Stückliste bestätigen (Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM). EN 12966 gilt ausschließlich für straßenverkehrsrechtliche Wechselverkehrszeichen (VMS), niemals als kommerzielle DOOH-Zertifizierung.
