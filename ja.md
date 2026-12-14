# [LEDビジョンを3Dで設計](https://www.chipshow.com/3d-lab/ja/)

キャビネットの内部構造を確認し、ツアー用パネルの連結角度を調整。透過型LEDファサードに日が差したときの影も再現できます。画面のレイアウトを決めて、必要な出力ポート数を算出しましょう。

## 製品を操作できる3Dデモ

ドラッグで回転、ホイールで拡大・縮小。操作パネルで各部の動きを確認できます。

### [C-MAX-A COB · Lumiere](https://www.chipshow.com/3d-lab/c-max-a-cob/) · [Markdown](https://www.chipshow.com/3d-lab/c-max-a-cob.md)

ダイカストマグネシウム筐体の背面にあるハニカム構造を確認。フロントメンテナンスでは真空吸着工具でモジュールを引き出し、分解図では各層の構成を確認できます。役員会議室にキャビネットを4×3枚並べた画面で、光沢面と防眩面の映り込みを比較できます。

### [C-Shine-Plus · ArcStage](https://www.chipshow.com/3d-lab/c-shine-plus/) · [Markdown](https://www.chipshow.com/3d-lab/c-shine-plus.md)

6つの機構を操作できます。カーブロックで連結角度を-10°から+10°まで調整し、背面中央の支柱から電源ボックスを外して、マグネット固定式モジュールを着脱。コーナーガードの展開、吊り下げバーのロック、冷却ファンの回転も確認できます。

### [C-Slim 960 屋外用 IP66](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [Markdown](https://www.chipshow.com/3d-lab/c-slim-960-outdoor.md)

960×960 mm ダイカスト合金筐体に 2×3 モジュール、110° ヒンジ式背面保守扉、スライド式 PSU／NovaStar 受信トレイ、デュアル冷却ファンを備えた屋外用モデル。1×1・3×2・15×4 の壁面構成を 3D で確認できます。

### [C-Fit-Easy × C-Trans · Solaris](https://www.chipshow.com/3d-lab/c-fit-easy-c-trans/) · [Markdown](https://www.chipshow.com/3d-lab/c-fit-easy-c-trans.md)

屋外常設用のC-Fit-Easy（960×960 mm）は、IP65の背面扉を開くと2基の冷却ファンが見えます。C-Transの透過ルーバーファサードに切り替え、太陽の位置を変えると、12本のLEDルーバーが床に落とす影もリアルタイムで変化します。

## LEDビジョンのレイアウト設計と精密計算 · 5 設計ツール

画面の実解像度、4K UHD映像の収まり、コントローラーの出力ポートごとの負荷を確認できます。

### [屋外日射輝度・風圧・幹線計算機](https://www.chipshow.com/3d-lab/outdoor-sunlight-breaker-wind-tool/ja/) · [Markdown](https://www.chipshow.com/3d-lab/outdoor-sunlight-breaker-wind-tool/ja.md)

D65 昼間コントラスト（≥5:1）、15×4 C-Slim 960 配列、建築基準法風圧面積、200V 幹線 1.25 倍容量と年間 kWh を試算。

### [筐体マトリクス・1G/5G ポート・開口率計算機](https://www.chipshow.com/3d-lab/port-calculator/ja/) · [Markdown](https://www.chipshow.com/3d-lab/port-calculator/ja.md)

整数キャビネット内接割付、10 筐体での第 4 ポート罠の検証、MX40 Pro 1G vs CX40 Pro 5G、C-Trans 開口率 41.36%。

### [ピクセルピッチ・視認距離・撮影リフレッシュ選定機](https://www.chipshow.com/3d-lab/pixel-pitch-viewing-distance-tool/ja/) · [Markdown](https://www.chipshow.com/3d-lab/pixel-pitch-viewing-distance-tool/ja.md)

最短/最遠視線、最小文字サイズ、3,840/7,680 Hz 配信・スタジオ撮影対応、密閉筐体 vs C-Trans 41.36% ガラス壁面を比較。

### [Chipshow C-Slim · Chipshow C-Carbon · 屋外看板と仮設ビジョン](https://www.chipshow.com/3d-lab/outdoor-signage-and-rental-rigging-tool/ja/) · [Markdown](https://www.chipshow.com/3d-lab/outdoor-signage-and-rental-rigging-tool/ja.md)

Chipshow C-Slim の両面看板を割り付け、野外公演用の Chipshow C-Carbon の吊り荷重を計算します。

Chipshow C-Slim · P10 29 kg · Alloy DH 26.5 kg · AlloyPro DH 1000×1000 mm 25 kg · Ma 14,000 cd/m² · CA 90°

Chipshow C-Carbon · P3.91 1000×1000 mm 20 kg · DC 4.6V · ≤195 W/m² · IP65/IP65 · P8.92 Mesh 12.5 kg · 開口率 65% · GOB · ≤150 W/m²

### [Chipshow Studio LEDビジョン設計ツール](https://www.chipshow.com/3d-lab/wall-configurator/)

屋内用と屋外用を切り替えて、キャビネットの列数と段数を設定。フロントメンテナンス時にモジュールが手前に70 mm移動する様子を確認できます。見積もり依頼には、URLのパラメーター ?studio_cfg= で設計内容を引き継げます。

## 日本国内（Japan）

100V / 200V AC · 50/60 Hz

PSE（電気用品安全法）· VCCI（EMC）· 建築基準法（耐震・耐風圧構造検討）

日本市場向けの電気・構造確認基準です。東日本 50 Hz／西日本 60 Hz の電源仕様、AC 電源部 PSE 適合書類、耐震・耐風圧計算は署名済みの工場図面および案件別 BOM にてご確認ください。

## 技術 FAQ

### 640×480 mm ダイカストキャビネット採用のファインピッチ COB LED ビジョン（16:9 構成・前面保守）はどのように設計しますか？

4:3 比率の C-MAX-A COB 筐体（640×480 mm）は、4×3 枚で 2,560×1,440 mm（16:9）、8×6 枚で 5,120×2,880 mm（16:9）の正確なアスペクト比を構成できます。P1.25（1 枚あたり 512×384 px）の 8×6 構成では実解像度 4,096×2,304 px となり、4K UHD（3,840×2,160 px）をトリミングなしで 1:1 表示可能です。真空吸着式フロントメンテナンスにより背面保守スペースが不要になります。8bit 60 Hz での出力ポート設計では 1 筐体を複数ポートに分割せず計算するため、1G ポート（基準 650,000 px／NovaStar MX40 Pro v1.5.0 で 659,722 px）あたり 3 枚収容となり、48 枚では 16 ポートとコントローラー上限（900 万 px）の VMP 検証が必要です。

**マグネシウム合金ダイカスト筐体** · ハニカム補強背板を備えた 640×480 mm（4:3）高精度キャビネット（C-MAX-A COB）

**真空吸着式フロントメンテナンス** · 前面からモジュールを安全に着脱し、背面メンテナンス通路を省く薄型壁面設計

**角度調整カーブロック機構（-10°〜+10°）** · 500×500 mm ツアー用パネル（C-Shine-Plus）の凹面・凸面連結ロックとクイックリリース電源ボックス

3Dモデルは製品の構造を再現した操作可能な技術模型です。最終的な機械仕様と電気仕様は、署名済みの工場図面と照合してください。
