# Модульный кабинет светодиодного экрана для уличных инсталляций и медиафасадов (Chipshow)

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · [FR](README.fr.md) · [JA](README.ja.md) · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · [IT](README.it.md) · **RU** · [TR](README.tr.md)

> [Навигационный хаб на 15 языках (GitHub Pages)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=ru) · [Chipshow Official 3D Lab (ru): chipshow.com/3d-lab/ru/](https://www.chipshow.com/3d-lab/ru/)

Унифицированная несущая модульная секция для сборки широкоформатных уличных видеоэкранов и светопрозрачных архитектурных медиафасадов

## Интерактивные 3D-модели (Three.js · без регистрации)

| Инструмент / 3D-модель | Ключевые технические параметры | Прямая ссылка |
|---|---|---|
| **Уличный кабинет IP66 C-Slim 960 (960×960 мм)** | Фронтальные модули 2×3, распашная задняя дверца 110°, два вентилятора, массив 15×4 и 15-язычный HUD. | [Открыть 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=ru) |
| **Прозрачный ламельный медиафасад (1,000×500 мм)** | 12 ламелей / 11 просветов, 50% по шагу против 41.36% полной проекционной прозрачности (206,800 мм²), снятие Bar 06 и воздушный зазор. | [Открыть 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=ru) |
| **C-MAX-A COB · Lumiere (640×480 мм)** | Литой магниевый корпус, вакуумное фронтальное обслуживание, взрыв-схема и сравнение антиблика. | [Открыть 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage (500×500 мм)** | Изогнутый прокатный экран (-10° до +10°), быстросъёмный блок питания и магнитные модули. | [Открыть 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | Переключение между уличным кабинетом 960×960 мм и 11-ламельным фасадом с расчётом солнечных теней. | [Открыть 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **3D-конфигуратор LED-экрана + 6 инженерных инструментов** | Переключение indoor/outdoor, расчёт 4K UHD и проверка зазора фронтального доступа 70 мм. | [Открыть инструмент](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **Точный BigInt-калькулятор кабинетов и портов NovaStar COEX** | Расчёт без погрешностей IEEE-754 для целых кабинетов, портов 1G/5G и коэффициента открытой площади. | [Открыть инструмент](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## Проверенные инженерные константы

- **Бюджет портов NovaStar COEX (экран 4K UHD из 64 кабинетов = 8,294,400 px, лимит шасси 9,000,000 px)**: 13 основных выходов на MX40 Pro v1.5.0 (659,722 px/порт), 4 на COEX xR v1.0.1 (2,592,000 px/порт) и 3 на CX40 Pro v1.5.0 (2,951,200 px/порт). Добавление 9-го ряда даёт 9,331,200 px (+331,200 px превышения).
- **Порог 10 кабинетов (512×384 px)**: Требуется 4 целых 1G-порта вместо 3.
- **Прозрачный модуль 1,000×500 мм**: 20/40 мм = 50% по шагу против 11 × 20 × 940 / 500,000 = 41.36% по полной площади панели (206,800 мм²).
- **Сеть и ток утечки (230/400V 50Hz)**: Подтверждайте локальные требования соответствия по BOM; для УЗО 30 mA по IEC 60364-5-53 промежуточная сумма тока утечки строго < 9 mA.

## Целочисленный калькулятор, герметичные CAD-сетки и 19 бенчмарков (2026)

### 4 герметичные справочные CAD-сетки (STL/OBJ)

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [Скачать STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [Скачать OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [Скачать STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [Скачать OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 детерминированных инженерных сценариев (2026)

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Официальные инженерные порталы Chipshow

- [Chipshow Official 3D Lab (ru): chipshow.com/3d-lab/ru/](https://www.chipshow.com/3d-lab/ru/)
- [Главный инженерный портал Chipshow](https://www.chipshow.com/)
- [Рабочая матрица разрешения и кабинетов LED](https://www.chipshow.com/led-engineering/led-wall-pixel-resolution-cabinet-matrix-workbench/)
- [Руководство по выбору прозрачных и реечных медиафасадов](https://www.chipshow.com/led-engineering/transparent-mesh-media-facade-led-selection-guide/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Сводка метаданных Zenodo / Wikidata

**Инженерные эталоны коммерческих LED-дисплеев 2026: целочисленная укладка кабинетов, бюджеты портов и световой проем реечных фасадов**

Набор из 19 детерминированных инженерных расчетов и референсных 3D-моделей уличного литого LED-кабинета 960×960 мм (IP66) и прозрачной реечной фасадной секции 1000×500 мм. Документирует целочисленное распределение основных Ethernet-выходов (13 / 4 / 3 порта при лимитах 659,722, 2,592,000 и 2,951,200 px/port) для массива 4K UHD (8,294,400 px при лимите шасси 9,000,000 px) и геометрический вывод эффективной открытости полной панели 41.36% (206,800 / 500,000 мм²) относительно локального шага 50%. Все расчеты аналитические без заявлений о стендовых испытаниях.

## Уведомление о соответствии и справочной геометрии

> Универсальная справочная геометрия — подтвердите проектный чертёж по спецификации BOM (Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM). Стандарт EN 12966 относится исключительно к дорожным табло переменной информации (VMS), а не к коммерческому DOOH.
