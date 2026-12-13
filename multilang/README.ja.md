# 屋外および建築メディアファサード用モジュール式LEDディスプレイ筐体 (Chipshow)

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · [FR](README.fr.md) · **JA** · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · [IT](README.it.md) · [RU](README.ru.md) · [TR](README.tr.md)

> [15言語ナビゲーションハブ（GitHub Pages）](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=ja) · [Chipshow Official 3D Lab (ja): chipshow.com/3d-lab/ja/](https://www.chipshow.com/3d-lab/ja/)

大型屋外デジタルサイネージ配列および透過型建築メディアファサードの構成に用いられる規格化モジュール構造キャビネット

## インタラクティブ3Dショーケース（Three.js・ログイン不要）

| ツール / 3Dモデル | 主な技術仕様 | 直接リンク |
|---|---|---|
| **C-Slim 960 屋外IP66キャビネット（960×960 mm）** | 2×3フロント保守モジュール、110°ヒンジ背面ドア、デュアルファン、15×4配列、15言語HUD対応。 | [3Dを開く](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=ja) |
| **透過ルーバー・メディアファサード（1,000×500 mm）** | 12本ルーバー／11スロット、単ピッチ開口率50% 対 パネル全体投影開口率41.36%（206,800 mm²）、Bar 06引出しとキャビティ通気確認。 | [3Dを開く](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=ja) |
| **C-MAX-A COB · Lumiere（640×480 mm）** | ダイカストマグネシウム筐体、バキューム式前面保守、分解レイヤー表示、低反射比較。 | [3Dを開く](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage（500×500 mm）** | -10°〜+10°曲面ロック機構、クイックリリース電源ボックス、マグネットモジュール。 | [3Dを開く](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | 960×960 mm屋外固定筐体と11本ルーバー透過ファサード（太陽光影シミュレーション）の切替表示。 | [3Dを開く](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **3D LEDビジョン構成ツール＋6種の設計ガイド** | 屋内/屋外切替、4K UHD適合確認、70 mm前面保守クリアランス検証。 | [ツールを開く](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **BigInt厳密整数キャビネット＆NovaStar COEXポート計算ツール** | IEEE-754丸め誤差ゼロで整数キャビネット配置、1G/5Gポート上限、ルーバー開口率を算出。 | [ツールを開く](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## 検証済みエンジニアリング計算定数

- **NovaStar COEX ポート算出（64台 4K UHD = 8,294,400 px、筐体上限 9,000,000 px）**: MX40 Pro v1.5.0（659,722 px/ポート）で13出力、COEX xR v1.0.1（2,592,000 px/ポート）で4出力、CX40 Pro v1.5.0（2,951,200 px/ポート）で3出力。9段目を追加すると9,331,200 pxとなり上限を331,200 px超過します。
- **10キャビネット（512×384 px）制約**: キャビネット分割を防ぐため3本ではなく4本の1G出力が必要です。
- **1,000×500 mm ルーバー開口率**: 単ピッチ比 20/40 mm = 50% に対し、全面投影開口率は 11 × 20 × 940 / 500,000 = 41.36%（206,800 mm²）。
- **電源・漏電設計**: 日本国内は 100/200V 50/60Hz（案件BOMごとのPSEおよび現地電源確認が必須）。IEC 60364-5-53 の 30 mA RCD 参考ケースでは小計 9 mA 未満を基準とします。

## 厳密整数計算ツール・水密CADメッシュ・19件ベンチマーク（2026）

### 水密参照CADデータ 4種（STL/OBJ）

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [ダウンロード STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [ダウンロード OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [ダウンロード STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [ダウンロード OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 決定的エンジニアリング・ベンチマーク 19ケース（2026）

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Chipshow 公式エンジニアリングポータル

- [Chipshow Official 3D Lab (ja): chipshow.com/3d-lab/ja/](https://www.chipshow.com/3d-lab/ja/)
- [Chipshow 日本語ポータル](https://www.chipshow.com/ja/)
- [屋外フルカラーLEDディスプレイ（JA）](https://www.chipshow.com/ja/full-color-outdoor-led-display/)
- [メッシュ対透過LEDファサード比較（JA）](https://www.chipshow.com/ja/mesh-vs-transparent-led-facades/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Zenodo / Wikidata メタデータ概要

**商業用LEDディスプレイ工学ベンチマーク 2026：整数キャビネット配列・コントローラポート容量・ルーバー開口投影計算**

屋外用960×960 mm IP66ダイカストLED筐体および1000×500 mm透過型ルーバー筐体の3D参照形状と、19件の決定論的エンジニアリング計算例を収録したデータセット。UHD 4K（8,294,400 px、装置上限9,000,000 px）駆動時のNovaStar COEX主出力イーサネット割当（659,722 / 2,592,000 / 2,951,200 px/portにおける13 / 4 / 3系統）と、単一バー反復開口率50%に対するフレーム遮蔽込み正面投影開口率41.36%（206,800 / 500,000 mm²）の幾何学的導出を検証可能に文書化している。

## 法規整合および参照CADに関する注記

> 汎用参照ジオメトリ — 案件BOMに基づき承認機械図面を確認してください（Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM）。EN 12966 は道路交通用可変情報板（VMS）専用規格であり、商業DOOH認証ではありません。
