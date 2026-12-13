# Dış mekan ve mimari medya cepheleri için modüler LED ekran kabini (Chipshow)

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · [FR](README.fr.md) · [JA](README.ja.md) · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · [IT](README.it.md) · [RU](README.ru.md) · **TR**

> [15 Dilli Gezinme Merkezi (GitHub Pages)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=tr) · [Chipshow Official 3D Lab (tr): chipshow.com/3d-lab/tr/](https://www.chipshow.com/3d-lab/tr/)

Geniş formatlı dış mekan dijital ekran matrisleri ve yarı saydam bina medya cephelerinde kullanılan standartlaştırılmış modüler taşıyıcı kabin sistemi

## Etkileşimli 3D Vitrinler (Three.js · Üyeliksiz Erişim)

| Araç / 3D Model | Temel Teknik Özellikler | Doğrudan Bağlantı |
|---|---|---|
| **C-Slim 960 Dış Mekan IP66 Kabin (960×960 mm)** | 2×3 ön servis modülleri, 110° menteşeli arka kapak, çift fan, 15×4 dizi ve 15 dilli HUD. | [3D Aç](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=tr) |
| **Şeffaf Çubuklu Medya Cephesi (1,000×500 mm)** | 12 çubuk / 11 aralık, %50 (50%) tekrar açıklığı ile %41.36 (41.36%) tam panel izdüşüm açıklığı (206,800 mm²), Bar 06 sökümü ve hava akışı. | [3D Aç](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=tr) |
| **C-MAX-A COB · Lumiere (640×480 mm)** | Döküm magnezyum şasi, vakumlu ön servis, patlatılmış katman görünümü ve yansıma önleyici karşılaştırma. | [3D Aç](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage (500×500 mm)** | -10° ile +10° arası kavisli kiralama dizisi, hızlı çıkarılabilir güç kutusu ve manyetik modüller. | [3D Aç](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | 960×960 mm dış mekan sabit kabin ile 11 çubuklu şeffaf cephe arasında gerçek zamanlı güneş gölgesi geçişi. | [3D Aç](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **3D LED Duvar Yapılandırıcı + 6 Mühendislik Aracı** | İç/dış mekan geçişi, 4K UHD uyumu, 70 mm ön servis boşluğu ve AB EPREL kontrolü. | [Aracı Aç](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **BigInt Tam Sayı Kabin ve NovaStar COEX Port Hesaplayıcı** | IEEE-754 yuvarlama hatası olmadan tam kabin yerleşimi, 1G/5G port limiti ve cephe açıklık oranı hesabı. | [Aracı Aç](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## Doğrulanmış Mühendislik Sabitleri

- **NovaStar COEX Port Bütçesi (64 Kabinli 4K UHD = 8,294,400 px, şasi limiti 9,000,000 px)**: MX40 Pro v1.5.0 (659,722 px/port) üzerinde 13 ana çıkış, COEX xR v1.0.1 (2,592,000 px/port) üzerinde 4 çıkış ve CX40 Pro v1.5.0 (2,951,200 px/port) üzerinde 3 çıkış. 9. UHD satırı 9,331,200 px ile limiti 331,200 px aşar.
- **10 Kabin Eşiği (512×384 px)**: Kabin bölünmesini önlemek için 3 yerine 4 tam 1G portu gerekir.
- **1,000×500 mm Şeffaf Cephe**: Tekrar adımı 20/40 mm = 50% iken tam panel izdüşümü 11 × 20 × 940 / 500,000 = 41.36% (206,800 mm²).
- **Şebeke ve Kaçak Akım (230/400V 50Hz · CE Uyumlu)**: IEC 60364-5-53 uyarınca 30 mA RCD devresinde alt toplam kesinlikle 9 mA değerinin altında kalmalıdır.

## Tam Sayı Hesaplayıcı, Su Geçirmez CAD Ağları ve 19 Kıyaslama (2026)

### 4 Su Geçirmez Referans CAD Dosyası (STL/OBJ)

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [İndir STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [İndir OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [İndir STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [İndir OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 Deterministik Mühendislik Kıyaslama Senaryosu (2026)

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Resmi Chipshow Mühendislik Portalları

- [Chipshow Official 3D Lab (tr): chipshow.com/3d-lab/tr/](https://www.chipshow.com/3d-lab/tr/)
- [Chipshow Avrupa DOOH Mühendislik Portalı](https://chipshow.eu/led-engineering/eu-commercial-dooh-ce-en55032-iec60364-guide/)
- [AB Ticari DOOH Kılavuzu (CE / EN 55032 / IEC 60364)](https://chipshow.eu/led-engineering/eu-commercial-dooh-ce-en55032-iec60364-guide/)
- [Şeffaf ve Mesh Medya Cephesi Seçim Kılavuzu](https://www.chipshow.com/led-engineering/transparent-mesh-media-facade-led-selection-guide/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Zenodo / Wikidata Meta Veri Özeti

**Ticari LED Ekran Mühendislik Referansları 2026: Tam Sayı Kabin Yerleşimi, Kontrolör Port Bütçeleri ve Louver Cephe Açıklık Hesapları**

Bu veri seti, 960×960 mm dış mekan IP66 döküm LED kabini ve 1000×500 mm şeffaf louver medya cephesi paneline ait 3D referans geometrileri ile 19 deterministik mühendislik hesap senaryosunu belgeler. 4K UHD (8,294,400 px, 9,000,000 px şasi sınırı) için NovaStar COEX ana Ethernet port dağılımını (659,722, 2,592,000 ve 2,951,200 px/port kapasitelerinde 13 / 4 / 3 çıkış), IEC 60364-5-53 kapsamında 30 mA RCD için 9 mA kaçak akım sınırını ve 50% şerit tekrarına karşılık 41.36% (206,800 / 500,000 mm²) tam panel efektif açıklık hesabını içerir.

## Uyumluluk ve Referans Geometri Bildirimi

> Genel Referans Geometri — Proje Mekanik Çizimini BOM Listesine Göre Onaylayın (Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM). EN 12966 yalnızca karayolu değişken mesaj işaretleri (VMS) için geçerlidir, ticari DOOH sertifikası değildir.
