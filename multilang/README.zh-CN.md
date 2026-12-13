# 户外与建筑媒体立面模块化LED显示屏箱体 (Chipshow / 齐普光电)

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · [FR](README.fr.md) · [JA](README.ja.md) · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · **ZH-CN** · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · [IT](README.it.md) · [RU](README.ru.md) · [TR](README.tr.md)

> [15语种工程导航总台（GitHub Pages）](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=zh-CN) · [Chipshow Official 3D Lab (zh-CN): chipshow.com/3d-lab/zh-cn/](https://www.chipshow.com/3d-lab/zh-cn/)

用于组装大型户外数字显示阵列及半通透建筑幕墙媒体立面的标准化模块结构箱体系统

## 交互式 3D 工程展厅（Three.js · 零登录门槛）

| 工具 / 3D 展品 | 核心工程特征 | 直达链接 |
|---|---|---|
| **C-Slim 960 户外 IP66 箱体（960×960 mm）** | 2×3 前维护模组、110° 铰链后门、双散热风扇、15×4 整墙阵列与 15 语种实时界面。 | [打开 3D 展厅](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=zh-CN) |
| **1,000×500 mm 格栅透明媒体立面** | 12 根灯条 / 11 道缝隙，单节距通透率 50% 对比整框投影开孔率 41.36%（206,800 mm²），支持 Bar 06 抽拉与幕墙空腔气流观察。 | [打开 3D 展厅](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=zh-CN) |
| **C-MAX-A COB · Lumiere（640×480 mm）** | 压铸镁合金箱体、真空吸盘前维护、连续爆炸层视图与防眩光对比。 | [打开 3D 展厅](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage（500×500 mm）** | -10° 至 +10° 弧形锁、快拆电源盒、磁吸模组与防撞护角。 | [打开 3D 展厅](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | 一键切换 960×960 mm 户外固装箱体与 11 格栅透明立面，支持实时日光投影。 | [打开 3D 展厅](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **3D LED 屏墙配置器 + 6 项工程选型工具** | 室内外切换、4K UHD 整箱匹配、70 mm 前维护净空检查与 EPREL 能效核查。 | [打开工具](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **BigInt 精确整数箱体与 NovaStar COEX 网口计算器** | 杜绝 IEEE-754 浮点误差，精确核算整箱排布、1G/5G 控卡带载与格栅通透率。 | [打开工具](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## 已核验的核心工程算例锁值

- **NovaStar COEX 网口带载（64 箱 4K UHD = 8,294,400 px，整机上限 9,000,000 px）**：MX40 Pro v1.5.0（单口 659,722 px）需 13 路主输出；COEX xR v1.0.1（单口 2,592,000 px）需 4 路；CX40 Pro v1.5.0（单口 2,951,200 px）需 3 路。增加第 9 行 UHD 将达 9,331,200 px，超出整机上限 331,200 px。
- **10 箱体 4 网口临界点（512×384 px）**：为保证整箱不跨口拆分，实际需 4 路 1G 主输出而非 3 路。
- **1,000×500 mm 格栅透明屏开孔率**：单节距 20/40 mm = 50%，计入上下边框后整板投影开孔率为 11 × 20 × 940 / 500,000 = 41.36%（206,800 mm²）。
- **配电与漏电流校核（220/380V 50Hz，依项目出口地确认）**：参照 IEC 60364-5-53，30 mA RCD 回路漏电流小计须严格低于 9 mA。

## 精确整数计算器、4 套水密 CAD 与 19 组基准数据集（2026）

### 4 套水密参考 CAD 模型（STL/OBJ）

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [下载 STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [下载 OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [下载 STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [下载 OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 组确定性工程基准算例（2026）

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## 齐普光电（Chipshow）官方多语种工程入口

- [Chipshow Official 3D Lab (zh-CN): chipshow.com/3d-lab/zh-cn/](https://www.chipshow.com/3d-lab/zh-cn/)
- [Chipshow 简体中文官网入口](https://www.chipshow.com/zh-cn/)
- [户外全彩 LED 显示屏（ZH-CN）](https://www.chipshow.com/zh-cn/full-color-outdoor-led-display/)
- [透明网格 LED 媒体立面（ZH-CN）](https://www.chipshow.com/zh-cn/product-category/transparent-mesh-led-display/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Zenodo / Wikidata 实体与数据集摘要

**商业LED显示屏工程基准数据集 2026：整箱排布几何、控制器网口预算与百叶幕墙正投影开口率计算**

本工程数据集收录了960×960 mm户外IP66压铸LED箱体与1000×500 mm透明百叶媒体立面箱体的三维参考几何及19组确定性工程算例。内容涵盖4K UHD（8,294,400 px，机箱上限9,000,000 px）在三种NovaStar COEX单口容量（659,722 / 2,592,000 / 2,951,200 px/port）下的主以太网口整箱分配（13 / 4 / 3口），以及单灯条周期50%开口率与扣除边框遮挡后41.36%（206,800 / 500,000 mm²）整箱有效开口率的解析推导。

## 合规边界与参考几何声明

> 通用参考几何——请按项目 BOM 确认最终签核机械图纸（Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM）。EN 12966 仅适用于道路交通可变情报板（VMS），不可作为商业 DOOH 认证。
