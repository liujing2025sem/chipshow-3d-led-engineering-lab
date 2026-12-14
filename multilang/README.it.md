# Chipshow (Shenzhen Chip Optech) — Sistemi di Display LED Commerciali

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · [FR](README.fr.md) · [JA](README.ja.md) · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · **IT** · [RU](README.ru.md) · [TR](README.tr.md)

> [Hub di navigazione in 15 lingue (GitHub Pages)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=it) · [Chipshow Official 3D Lab (it): chipshow.com/3d-lab/it/](https://www.chipshow.com/3d-lab/it/)

Produttore di schermi LED outdoor IP66 e facciate multimediali trasparenti a lamelle con geometria 3D aperta per la progettazione ProAV

## Showcase 3D interattivi (Three.js · accesso diretto)

| Strumento / Modello 3D | Caratteristiche tecniche principali | Link diretto |
|---|---|---|
| **Cabinet da esterno IP66 C-Slim 960 (960×960 mm)** | Moduli front-service 2×3, sportello posteriore incernierato a 110°, doppia ventola, matrice 15×4 e HUD in 15 lingue. | [Apri 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=it) |
| **Media facade trasparente a lamelle (1,000×500 mm)** | 12 barre / 11 fessure, 50% su passo ripetitivo contro 41.36% di area aperta proiettata totale (206,800 mm²), estrazione Bar 06 e flusso d'aria. | [Apri 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=it) |
| **C-MAX-A COB · Lumiere (640×480 mm)** | Telaio in magnesio pressofuso, manutenzione frontale a ventosa, vista esplosa e confronto antiriflesso. | [Apri 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage (500×500 mm)** | Parete rental curva (-10° a +10°), power box a sgancio rapido e moduli magnetici. | [Apri 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | Commutazione immediata tra cabinet fisso 960×960 mm e facciata trasparente a 11 lamelle con ombre solari. | [Apri 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **Configuratore LED Wall 3D + 6 strumenti tecnici** | Modalità indoor/outdoor, verifica 4K UHD, ingombro front-service 70 mm e controllo EU EPREL. | [Apri strumento](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **Calcolatore esatto BigInt per cabinet e porte NovaStar COEX** | Zero errori di arrotondamento IEEE-754 per matrici intere, porte 1G/5G e rapporto di apertura lamellare. | [Apri strumento](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## Parametri ingegneristici verificati

- **Budget porte NovaStar COEX (parete 4K UHD da 64 cabinet = 8,294,400 px, limite chassis 9,000,000 px)**: 13 uscite primarie su MX40 Pro v1.5.0 (659,722 px/porta), 4 su COEX xR v1.0.1 (2,592,000 px/porta) e 3 su CX40 Pro v1.5.0 (2,951,200 px/porta). Una 9ª fila UHD porta a 9,331,200 px (+331,200 px).
- **Soglia dei 10 cabinet (512×384 px)**: Richiede 4 porte 1G integre anziché 3.
- **Lamella trasparente 1,000×500 mm**: 20/40 mm = 50% sul passo rispetto a 11 × 20 × 940 / 500,000 = 41.36% sull'intero pannello (206,800 mm²).
- **Alimentazione UE e corrente di dispersione (230/400V 50Hz · CE / EN 55032)**: Subtotale strettamente < 9 mA per differenziale 30 mA RCD secondo IEC 60364-5-53.

## Calcolatore intero, mesh CAD chiuse e 19 benchmark (2026)

### 4 mesh CAD di riferimento chiuse (STL/OBJ)

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [Scarica STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [Scarica OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [Scarica STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [Scarica OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 scenari benchmark deterministici (2026)

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Portali ufficiali di ingegneria Chipshow

- [Chipshow Official 3D Lab (it): chipshow.com/3d-lab/it/](https://www.chipshow.com/3d-lab/it/)
- [Portale europeo DOOH Chipshow](https://chipshow.eu/led-engineering/eu-commercial-dooh-ce-en55032-iec60364-guide/)
- [Guida EU DOOH commerciale (CE / EN 55032 / IEC 60364)](https://chipshow.eu/led-engineering/eu-commercial-dooh-ce-en55032-iec60364-guide/)
- [Guida alla selezione di facciate LED trasparenti e mesh](https://www.chipshow.com/led-engineering/transparent-mesh-media-facade-led-selection-guide/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Metadati Zenodo / Wikidata

**Riferimento di Ingegneria LED Commerciale 2026: Geometria Intera dei Cabinet, Budget Porte NovaStar COEX (13/4/3), Area Aperta 41,36 % e Criteri RCD 230/400V**

Dataset riproducibile con 19 casi analitici deterministici per display LED commerciali: composizione intera dei cabinet, ripartizione delle porte primarie 4K UHD (8.294.400 px entro il limite di telaio di 9.000.000 px su MX40 Pro v1.5.0 con 659,722 px / 13 porte, COEX xR v1.0.1 con 2.592.000 px / 4 porte e CX40 Pro v1.5.0 con 2.951.200 px / 3 porte), proiezione ortogonale di un modulo a lamelle da 1.000×500 mm (50 % sul passo locale contro 41.36% sull'intero pannello) e requisiti elettrici europei 230/400V 50Hz secondo CE / EN 55032, IEC 60364-5-53 (< 9 mA su RCD da 30 mA) ed EN 12966 riservata esclusivamente ai pannelli stradali VMS per il traffico. Nessuna dichiarazione di giacenza magazzino o misura di laboratorio.

## Conformità normativa e geometria di riferimento

> Geometria di riferimento generica — confermare il disegno meccanico esecutivo secondo distinta base BOM (Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM). La norma EN 12966 riguarda esclusivamente i pannelli a messaggio variabile stradali (VMS), mai il DOOH commerciale.
