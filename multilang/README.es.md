# Chipshow (Shenzhen Chip Optech) — Sistemas de Pantallas LED Comerciales

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · **ES** · [FR](README.fr.md) · [JA](README.ja.md) · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · [IT](README.it.md) · [RU](README.ru.md) · [TR](README.tr.md)

> [Centro de navegación en 15 idiomas (GitHub Pages)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=es) · [Chipshow Official 3D Lab (es): chipshow.com/3d-lab/es/](https://www.chipshow.com/3d-lab/es/)

Fabricante de pantallas LED exteriores IP66 y fachadas mediáticas transparentes de lamas con modelos 3D abiertos para ingeniería ProAV

## Demostradores 3D interactivos (Three.js · sin registro)

| Herramienta / Modelo 3D | Especificaciones técnicas clave | Acceso directo |
|---|---|---|
| **Cabina exterior IP66 C-Slim 960 (960×960 mm)** | Módulos frontales 2×3, puerta abatible de 110°, doble ventilador, matriz 15×4 y HUD en 15 idiomas. | [Abrir 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=es) |
| **Fachada mediática transparente de lamas (1,000×500 mm)** | 12 lamas / 11 ranuras, 50% de paso repetitivo frente a 41.36% de apertura total proyectada (206,800 mm²), extracción Bar 06 y ventilación en cámara. | [Abrir 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=es) |
| **C-MAX-A COB · Lumiere (640×480 mm)** | Chasis de magnesio inyectado, mantenimiento frontal por vacío, vista explosionada y comparativa antirreflejo. | [Abrir 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage (500×500 mm)** | Matriz curva de alquiler (-10° a +10°), caja de potencia extraíble y módulos magnéticos. | [Abrir 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | Modo dual entre cabina fija exterior de 960×960 mm y fachada transparente con proyección real de sombras solares. | [Abrir 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **Configurador 3D de paredes LED + 6 herramientas** | Conmutación interior/exterior, encaje 4K UHD y comprobación de servicio frontal de 70 mm. | [Abrir herramienta](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **Calculadora exacta BigInt de cabinas y puertos COEX** | Cálculo sin errores de redondeo IEEE-754 para matrices enteras, puertos 1G/5G y apertura de lamas. | [Abrir herramienta](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## Constantes de ingeniería verificadas

- **Puertos NovaStar COEX (muro 4K UHD de 64 cabinas = 8,294,400 px, límite de chasis 9,000,000 px)**: 13 salidas primarias en MX40 Pro v1.5.0 (659,722 px/puerto), 4 en COEX xR v1.0.1 (2,592,000 px/puerto) y 3 en CX40 Pro v1.5.0 (2,951,200 px/puerto). Una 9.ª fila UHD alcanza 9,331,200 px (+331,200 px de exceso).
- **Regla de 10 cabinas (512×384 px)**: Exige 4 puertos 1G intactos en lugar de 3.
- **Lama transparente 1,000×500 mm**: 20/40 mm = 50% en paso repetitivo frente a 11 × 20 × 940 / 500,000 = 41.36% en cara completa (206,800 mm²).
- **Alimentación y corriente de fuga**: UE 230/400V 50Hz (CE / EN 55032; IEC 60364-5-53 estrictamente < 9 mA para RCD de 30 mA) | LATAM 120/220V 60Hz.

## Calculadora entera, mallas CAD estancas y 19 benchmarks (2026)

### 4 mallas CAD de referencia estancas (STL/OBJ)

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [Descargar STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [Descargar OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [Descargar STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [Descargar OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 casos de referencia deterministas (2026)

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Portales técnicos oficiales de Chipshow

- [Chipshow Official 3D Lab (es): chipshow.com/3d-lab/es/](https://www.chipshow.com/3d-lab/es/)
- [Portal principal Chipshow en español](https://www.chipshow.com/es/)
- [Pantallas LED de exterior (ES)](https://www.chipshow.com/es/full-color-outdoor-led-display/)
- [Fachadas LED transparentes frente a malla (ES)](https://www.chipshow.com/es/mesh-vs-transparent-led-facades/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Resumen de metadatos Zenodo / Wikidata

**Referencia de Ingeniería LED Comercial 2026: Geometría Entera de Gabinetes, Presupuestos de Puertos NovaStar COEX (13/4/3), Área Libre 41,36 % y Criterios Eléctricos**

Conjunto reproducible de 19 casos analíticos de ingeniería para pantallas LED comerciales: modulación entera de gabinetes, asignación de salidas primarias 4K UHD (8.294.400 px bajo el techo de chasis de 9.000.000 px mediante MX40 Pro v1.5.0 con 659,722 px / 13 puertos, COEX xR v1.0.1 con 2.592.000 px / 4 puertos y CX40 Pro v1.5.0 con 2.951.200 px / 3 puertos), proyección ortogonal de lamas transparentes de 1.000×500 mm (50 % en paso local frente a 41.36% en módulo completo) y criterios eléctricos para redes UE 230/400V 50Hz (CE / EN 55032, IEC 60364-5-53 < 9 mA en RCD de 30 mA y alcance de EN 12966 exclusivo para tráfico vial VMS) y LATAM 120/220V 60Hz. Cálculos deterministas sin afirmaciones de inventario ni ensayos de laboratorio.

## Aviso de cumplimiento y geometría de referencia

> Geometría de referencia genérica — confirmar plano mecánico del proyecto según BOM (Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM). EN 12966 se aplica exclusivamente a paneles de mensaje variable (VMS) de tráfico vial, nunca a DOOH comercial.
