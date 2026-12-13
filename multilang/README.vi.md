# Tủ cabinet màn hình LED mô-đun ngoài trời và mặt dựng kiến trúc (Chipshow)

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · [FR](README.fr.md) · [JA](README.ja.md) · [KO](README.ko.md) · [PT-BR](README.pt-BR.md) · **VI** · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · [IT](README.it.md) · [RU](README.ru.md) · [TR](README.tr.md)

> [Trung tâm điều hướng 15 ngôn ngữ (GitHub Pages)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=vi) · [Chipshow Official 3D Lab (vi): chipshow.com/3d-lab/vi/](https://www.chipshow.com/3d-lab/vi/)

Hệ khung cabinet kết cấu tiêu chuẩn hóa dùng để lắp ghép ma trận màn hình hiển thị số ngoài trời và mặt dựng truyền thông kiến trúc xuyên sáng

## Mô hình 3D tương tác trực tiếp (Three.js · không cần đăng nhập)

| Công cụ / Mô hình 3D | Điểm kỹ thuật nổi bật | Liên kết trực tiếp |
|---|---|---|
| **Cabin ngoài trời IP66 C-Slim 960 (960×960 mm)** | Mô-đun bảo trì trước 2×3, cửa sau bản lề 110°, quạt kép, mảng 15×4 và giao diện 15 ngôn ngữ. | [Mở mô hình 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=vi) |
| **Mặt dựng LED nan trong suốt (1,000×500 mm)** | 12 thanh nan / 11 khe, độ thoáng lặp 50% so với độ thoáng toàn mặt chiếu 41.36% (206,800 mm²), tháo thanh Bar 06 và luồng gió khoang sau. | [Mở mô hình 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=vi) |
| **C-MAX-A COB · Lumiere (640×480 mm)** | Khung magie đúc áp lực, bảo trì mặt trước bằng giác hút chân không, tách lớp cấu tạo và so sánh chống chói. | [Mở mô hình 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage (500×500 mm)** | Màn hình sân khấu uốn cong (-10° đến +10°), hộp nguồn tháo nhanh và mô-đun nam châm. | [Mở mô hình 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | Chuyển đổi tức thì giữa cabin ngoài trời 960×960 mm và mặt dựng nan trong suốt có mô phỏng bóng nắng. | [Mở mô hình 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **Trình cấu hình tường LED 3D + 6 công cụ kỹ thuật** | Chuyển đổi trong nhà/ngoài trời, khớp khung 4K UHD và kiểm tra khoảng hở bảo trì trước 70 mm. | [Mở công cụ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **Bộ tính BigInt số nguyên cho cabin và cổng NovaStar COEX** | Không sai số làm tròn IEEE-754 cho lưới cabin nguyên, cổng 1G/5G và tỷ lệ thông thoáng mặt dựng. | [Mở công cụ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## Thông số tính toán kỹ thuật đã xác minh

- **Cổng bộ xử lý NovaStar COEX (tường 4K UHD 64 cabin = 8,294,400 px, giới hạn khung máy 9,000,000 px)**: 13 cổng chính trên MX40 Pro v1.5.0 (659,722 px/cổng), 4 cổng trên COEX xR v1.0.1 (2,592,000 px/cổng) và 3 cổng trên CX40 Pro v1.5.0 (2,951,200 px/cổng). Hàng thứ 9 đạt 9,331,200 px, vượt giới hạn khung máy 331,200 px.
- **Trường hợp 10 cabin (512×384 px)**: Cần 4 cổng 1G nguyên cabin thay vì 3.
- **Mặt dựng nan 1,000×500 mm**: Tỷ lệ bước lặp 20/40 mm = 50% so với mặt chiếu toàn khung 11 × 20 × 940 / 500,000 = 41.36% (206,800 mm²).
- **Nguồn điện & dòng rò (220/380V 50Hz)**: Tham chiếu IEC 60364-5-53 cho RCD 30 mA yêu cầu tổng phụ dòng rò nhỏ hơn nghiêm ngặt 9 mA.

## Công cụ tính số nguyên, tệp CAD kín khối & 19 bộ kiểm chuẩn (2026)

### 4 tệp CAD tham chiếu kín khối (STL/OBJ)

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [Tải xuống STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [Tải xuống OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [Tải xuống STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [Tải xuống OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 kịch bản kiểm chuẩn kỹ thuật tất định (2026)

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Cổng tài liệu kỹ thuật chính thức của Chipshow

- [Chipshow Official 3D Lab (vi): chipshow.com/3d-lab/vi/](https://www.chipshow.com/3d-lab/vi/)
- [Cổng chính Chipshow tiếng Việt](https://www.chipshow.com/vi/)
- [Màn hình LED ngoài trời (VI)](https://www.chipshow.com/vi/full-color-outdoor-led-display/)
- [So sánh mặt dựng LED lưới và trong suốt (VI)](https://www.chipshow.com/vi/mesh-vs-transparent-led-facades/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Tóm tắt siêu dữ liệu Zenodo / Wikidata

**Chuẩn tham chiếu kỹ thuật màn hình LED thương mại 2026: Xếp lưới cabinet số nguyên, ngân sách cổng điều khiển và diện tích mở mặt dựng Louver**

Bộ dữ liệu gồm 19 bài toán kỹ thuật tất định và mô hình hình học 3D tham chiếu cho cabinet LED nhôm đúc ngoài trời 960×960 mm (IP66) cùng tấm mặt dựng louver trong suốt 1000×500 mm. Tài liệu xác lập phép tính số nguyên phân bổ cổng Ethernet chính (13 / 4 / 3 cổng ứng với 659,722 / 2,592,000 / 2,951,200 px/port) cho màn hình 4K UHD (8,294,400 px dưới trần máy 9,000,000 px) và chứng minh tỷ lệ mở vuông góc toàn tấm 41.36% (206,800 / 500,000 mm²) so với chu kỳ thanh đơn 50%.

## Lưu ý tiêu chuẩn điện và hình học tham chiếu

> Hình học tham chiếu chung — xác nhận bản vẽ cơ khí dự án theo BOM (Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM). Tiêu chuẩn EN 12966 chỉ áp dụng cho biển báo giao thông biến đổi (VMS), không phải chứng nhận DOOH thương mại.
