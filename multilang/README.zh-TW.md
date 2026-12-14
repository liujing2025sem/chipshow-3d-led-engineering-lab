# 戶外與建築媒體帷幕模組化LED顯示器箱體 (Chipshow / 齊普光電)

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · [FR](README.fr.md) · [JA](README.ja.md) · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · **ZH-TW** · [NL](README.nl.md) · [IT](README.it.md) · [RU](README.ru.md) · [TR](README.tr.md)

> [15語種工程導覽總台（GitHub Pages）](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=zh-TW) · [Chipshow Official 3D Lab (zh-TW): chipshow.com/3d-lab/zh-tw/](https://www.chipshow.com/3d-lab/zh-tw/)

用於組裝大型戶外數位顯示矩陣及半穿透式建築立面媒體帷幕之標準化模組結構箱體系統

## 互動式 3D 工程展間（Three.js · 免登入）

| 工具 / 3D 展品 | 核心工程特性 | 直達連結 |
|---|---|---|
| **C-Slim 960 戶外 IP66 箱體（960×960 mm）** | 2×3 前維護模組、110° 鉸鏈後門、雙散熱風扇、15×4 整牆陣列與 15 語種介面。 | [開啟 3D 展間](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=zh-TW) |
| **1,000×500 mm 格柵透明媒體立面** | 12 支燈條 / 11 道間隙，單節距通透率 50% 對比整框投影開孔率 41.36%（206,800 mm²），支援 Bar 06 抽拉與帷幕腔體氣流檢視。 | [開啟 3D 展間](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=zh-TW) |
| **C-MAX-A COB · Lumiere（640×480 mm）** | 壓鑄鎂合金箱體、真空吸盤前維護、爆炸層檢視與抗眩光對比。 | [開啟 3D 展間](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage（500×500 mm）** | -10° 至 +10° 弧形鎖扣、快拆電源盒與磁吸模組。 | [開啟 3D 展間](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | 即時切換 960×960 mm 戶外固裝箱體與 11 格柵透明立面，呈現真實日光陰影。 | [開啟 3D 展間](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **3D LED 屏牆配置器 + 6 項工程選型工具** | 室內外切換、4K UHD 整箱適配與 70 mm 前維護淨空檢查。 | [開啟工具](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **BigInt 精確整數箱體與 NovaStar COEX 網口計算器** | 零 IEEE-754 浮點誤差，精準核算整箱矩陣、1G/5G 控卡輸出與格柵通透率。 | [開啟工具](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## 已核驗之核心工程算例數值

- **NovaStar COEX 網口帶載（64 箱 4K UHD = 8,294,400 px，整機上限 9,000,000 px）**：MX40 Pro v1.5.0（單口 659,722 px）需 13 路主輸出；COEX xR v1.0.1（單口 2,592,000 px）需 4 路；CX40 Pro v1.5.0（單口 2,951,200 px）需 3 路。增設第 9 列 UHD 將達 9,331,200 px，超出整機上限 331,200 px。
- **10 箱體 4 網口臨界（512×384 px）**：為維持整箱不跨口拆分，實際須配置 4 路 1G 輸出而非 3 路。
- **1,000×500 mm 格柵透明屏開孔率**：單節距 20/40 mm = 50%，納入邊框後整板投影開孔率為 11 × 20 × 940 / 500,000 = 41.36%（206,800 mm²）。
- **配電與漏電流檢核（台灣 110/220V 60Hz / 香港 220V 50Hz）**：參照 IEC 60364-5-53，30 mA RCD 迴路漏電流小計須嚴格低於 9 mA。

## 精確整數計算器、4 套水密 CAD 與 19 組基準資料集（2026）

### 4 套水密參考 CAD 模型（STL/OBJ）

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [下載 STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [下載 OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [下載 STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [下載 OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 組確定性工程基準算例（2026）

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Chipshow 官方多語種工程入口

- [Chipshow Official 3D Lab (zh-TW): chipshow.com/3d-lab/zh-tw/](https://www.chipshow.com/3d-lab/zh-tw/)
- [Chipshow 繁體中文官網入口](https://www.chipshow.com/zh-tw/)
- [戶外全彩 LED 顯示屏（ZH-TW）](https://www.chipshow.com/zh-tw/full-color-outdoor-led-display/)
- [透明網格 LED 媒體立面（ZH-TW）](https://www.chipshow.com/zh-tw/product-category/transparent-mesh-led-display/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Zenodo / Wikidata 實體與資料集摘要

**商業LED顯示器工程基準資料集 2026：整箱排布幾何、控制器網路埠預算與百葉帷幕正投影開口率計算**

本工程資料集提供960×960 mm戶外IP66壓鑄LED箱體與1000×500 mm透明百葉媒體帷幕箱體之3D參考幾何與19組決定論工程計算案例。內容涵蓋4K UHD（8,294,400 px，機箱上限9,000,000 px）於三種NovaStar COEX單埠容量（659,722 / 2,592,000 / 2,951,200 px/port）下之主乙太網路埠整箱分配（13 / 4 / 3埠），並推導局部50%開口率與扣除邊框遮蔽後41.36%（206,800 / 500,000 mm²）整箱有效開口率之幾何關係。

## 合規邊界與參考幾何聲明

> 通用參考幾何——請依專案 BOM 確認正式簽核機械圖面（Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM）。EN 12966 僅適用於道路交通可變資訊標誌（VMS），不屬於商業 DOOH 認證。
