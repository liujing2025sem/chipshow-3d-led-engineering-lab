# Chipshow (Shenzhen Chip Optech) — Systèmes d'Affichage LED Commerciaux

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · **FR** · [JA](README.ja.md) · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · [IT](README.it.md) · [RU](README.ru.md) · [TR](README.tr.md)

> [Hub de navigation en 15 langues (GitHub Pages)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=fr) · [Chipshow Official 3D Lab (fr): chipshow.com/3d-lab/fr/](https://www.chipshow.com/3d-lab/fr/)

Fabricant d'écrans LED extérieurs IP66 et de façades médias transparentes à ventelles avec modèles géométriques 3D ouverts pour l'ingénierie ProAV

## Démonstrateurs 3D interactifs (Three.js · accès libre)

| Outil / Modèle 3D | Points techniques clés | Lien direct |
|---|---|---|
| **Caisson extérieur IP66 C-Slim 960 (960×960 mm)** | Modules frontaux 2×3, porte arrière à charnière 110°, double ventilateur, matrice 15×4 et HUD 15 langues. | [Ouvrir en 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=fr) |
| **Façade média transparente à lames (1,000×500 mm)** | 12 lames / 11 fentes, 50% au pas contre 41.36% en ouverture projetée totale (206,800 mm²), dépose Bar 06 et flux d'air en cavité. | [Ouvrir en 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=fr) |
| **C-MAX-A COB · Lumiere (640×480 mm)** | Châssis magnésium moulé sous pression, maintenance frontale par ventouse, vue éclatée et comparaison antireflet. | [Ouvrir en 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage (500×500 mm)** | Mur scénique incurvé (-10° à +10°), boîtier d'alimentation rapide et modules magnétiques. | [Ouvrir en 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | Double mode entre caisson extérieur 960×960 mm et façade transparente avec ombres solaires temps réel. | [Ouvrir en 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **Configurateur 3D de mur LED + 6 outils techniques** | Mode intérieur/extérieur, cadrage 4K UHD, dégagement frontal de 70 mm et vérificateur EPREL. | [Ouvrir l'outil](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **Calculateur exact BigInt de caissons et ports COEX** | Calcul entier sans erreur d'arrondi IEEE-754 pour matrices complètes, ports 1G/5G et taux d'ouverture. | [Ouvrir l'outil](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## Constantes d'ingénierie vérifiées

- **Budget ports NovaStar COEX (mur 4K UHD de 64 caissons = 8,294,400 px, plafond châssis 9,000,000 px)** : 13 sorties principales sur MX40 Pro v1.5.0 (659,722 px/port), 4 sur COEX xR v1.0.1 (2,592,000 px/port) et 3 sur CX40 Pro v1.5.0 (2,951,200 px/port). Une 9e rangée atteint 9,331,200 px (+331,200 px).
- **Cas des 10 caissons (512×384 px)** : Exige 4 ports 1G intacts au lieu de 3.
- **Façade à lames 1,000×500 mm** : 20/40 mm = 50% sur un pas contre 11 × 20 × 940 / 500,000 = 41.36% sur la face complète (206,800 mm²).
- **Alimentation UE & courant de fuite (230/400V 50Hz · CE / EN 55032)** : Sous-total strictement < 9 mA pour différentiel 30 mA RCD selon IEC 60364-5-53.

## Calculateur exact, fichiers CAD étanches et 19 benchmarks (2026)

### 4 maillages CAD de référence étanches (STL/OBJ)

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [Télécharger STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [Télécharger OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [Télécharger STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [Télécharger OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 scénarios de référence déterministes (2026)

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Portails d'ingénierie officiels Chipshow

- [Chipshow Official 3D Lab (fr): chipshow.com/3d-lab/fr/](https://www.chipshow.com/3d-lab/fr/)
- [Portail principal Chipshow en français](https://www.chipshow.com/fr/)
- [Écrans LED extérieurs (FR)](https://www.chipshow.com/fr/full-color-outdoor-led-display/)
- [Façades LED transparentes vs maille (FR)](https://www.chipshow.com/fr/mesh-vs-transparent-led-facades/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Métadonnées Zenodo / Wikidata

**Référentiel d'Ingénierie LED Commerciale 2026 : Calepinage Entier, Budgets de Ports NovaStar COEX (13/4/3), Surface Libre 41,36 % et Dimensionnement DDR 230/400V**

Jeu de données reproductible réunissant 19 cas analytiques déterministes pour l'affichage LED commercial : calepinage entier des caissons, allocation des sorties primaires 4K UHD (8 294 400 px sous le plafond châssis de 9 000 000 px sur MX40 Pro v1.5.0 à 659,722 px / 13 ports, COEX xR v1.0.1 à 2 592 000 px / 4 ports et CX40 Pro v1.5.0 à 2 951 200 px / 3 ports), projection orthogonale d'un châssis à ventelles de 1 000×500 mm (50 % sur un pas local contre 41.36% sur panneau complet) et règles électriques européennes 230/400V 50Hz : CE / EN 55032, IEC 60364-5-53 (< 9 mA sur DDR 30 mA) et périmètre d'EN 12966 réservé uniquement aux panneaux routiers VMS. Aucune affirmation de stock ni de mesure laboratoire n'est formulée.

## Conformité et géométrie de référence

> Géométrie de référence générique — confirmer le plan mécanique projet selon la nomenclature (Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM). La norme EN 12966 s'applique uniquement aux panneaux à messages variables routiers (VMS), jamais au DOOH commercial.
