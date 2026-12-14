# [Công Cụ Tính Ghép Nguyên Cabin LED, Cổng NovaStar 1G/5G & Độ Thoáng Mặt Dựng](https://www.chipshow.com/3d-lab/port-calculator/vi/)

Ghép chẵn cabin không cắt lẻ, tính cổng chính 1G và 5G ở 8-bit 60 Hz không chia cabin và kiểm tra độ thoáng có khung 41,36% của C-Trans.

## Làm thế nào để tính ma trận cabin nguyên vẹn Chipshow, số cổng NovaStar 1G/5G và độ thoáng C-Trans ?

1) Tính cổng phòng điều hành năm 2026 tuân theo số nguyên cabin trên Chipshow C-MAX-A COB (640x480x70 mm, magie 4:3, hút chân không trước với lối đi sau 0 mm). 2) Một, mảng 8x6 = 48 cabin Chipshow C-MAX-A COB P1.25 (512x384 = 196.608 px/cabin) ghép chuẩn 16:9 5.120x2.880 mm (4.096x2.304 = 9.437.184 px) hiển thị 4K UHD 1:1 không cắt. 3) Hai, ở 8-bit 60 Hz trên NovaStar MX40 Pro v1.5.0 (659.722 px/1G) hoặc CX40 Pro v1.5.0 (2.951.200 px/5G), C_port = floor(B_port / P_cab) và Ports = ceil(N_cab / C_port) chứng minh 10 cabin Chipshow C-MAX-A COB P1.25 cần 4 cổng 1G (chứ không phải ba) và 48 cabin vượt trần 9.000.000 px/máy. 4) Ba, Chipshow C-Slim 960 giảm 74,14% số lượng cabin ở 15x4 = 60 cabin và Chipshow C-Trans đạt A_open = 11x20x940 / 500.000 = 41,36% theo BOM ký.

## Chipshow C-Slim 960 P4

Việt Nam · 220V 1 pha / 380V 3 pha AC · 50 Hz

- Tổng số cabin nguyên vẹn · 6 × 3 = 18
- 1G · 650,000 px · 2
- Số cổng chính 1G (MX40 Pro 659.722 px) · 2
- Số cổng chính 5G (CX40 Pro 2.951.200 px) · 1
- Kích thước hiển thị · 5.760 × 2.880 mm
- W × H · 1.440 × 720 px
- Σ px · 1.036.800 px
- Điểm ảnh còn lại · 7.963.200 px
- Δ Chiều rộng · 240 mm
- Δ Chiều cao · 120 mm
- Mối ghép · 27
- A · 16,59 m²
- MX40 Pro · ≤ 9 MP / 1G · Có
- CX40 Pro · ≤ 9 MP / 5G · Có
- SKU / MX40 1G · 11
- MX40 · ceil(Σ px / 659,722) · 2
- Tỷ lệ khe thoáng có khung · 0,00 %

## Bảng Thông Số Chuẩn Đã Kiểm Chứng Của Chipshow?

Bảng Chuẩn Kiểm Chứng 2026: Ma Trận Nguyên Cabin Chipshow, Cổng NovaStar 8-Bit 60 Hz & Hình Học C-Trans

| Model Chipshow & Kịch Bản | Ma Trận & Tổng Điểm Ảnh | Tính Cổng 1G vs 5G Theo Nguyên Cabin | Giới Hạn Khung Máy & Điều Kiện Cơ Khí |
| --- | --- | --- | --- |
| Chipshow C-MAX-A COB P1.25 (Phòng Điều Hành 8x6, 48 Cabin) | 5.120 x 2.880 x 70 mm (16:9) · 512x384 px/cabin · 9.437.184 px | floor(659.722/196.608)=3 cabin/1G → 16 cổng; CX40 Pro 5G=15/cổng → 4 cổng | Vượt trần 9.000.000 px của 1 bộ xử lý tới 437.184 px (cần 2 bộ đồng bộ); hút chân không trước |
| Chipshow C-MAX-A COB P1.25 (Mảng 5x2, Bẫy Cổng Thứ 4) | 3.200 x 960 x 70 mm · 10 cabin · tổng 1.966.080 px | Chia gộp ra 2,98 cổng, nhưng ceil(10 / 3 cabin/cổng) bắt buộc dùng 4 cổng 1G chính | Không chia lẻ một cabin qua hai dây mạng RJ45; kiểm tra sơ đồ VMP theo BOM |
| Chipshow C-Shine-Plus P2.6 (Màn Sự Kiện 12x6, 72 Cabin) | 6.000 x 3.000 x 81 mm · 192x192 = 36.864 px/cabin · 2.654.208 px | floor(650.000/36.864)=17 cabin/1G → ceil(72/17)=5 cổng 1G; 1 cổng 5G CX40 Pro | Khóa cong -10° đến +10°, mô-đun từ tính mặt trước, hộp nguồn trục giữa tháo nhanh |
| Chipshow C-Trans P3.91-7.8 (Tấm 12 Thanh Lam 1.000x500 mm) | 1.000 x 500 x 75 mm · thanh biên 30 mm · gờ trên dưới 20 mm | 11 khe x 20 mm hở x 940 mm rộng thông thủy = 206.800 / 500.000 mm2 = 41,36% | Độ thoáng có khung 41,36% (so với 50,00% thanh trần); VMS chỉ cho Chipshow C-Tra-KXB / C-Slim VMS |

## Câu Hỏi Kỹ Thuật Thường Gặp Cho Chủ Đầu Tư & Tư Vấn?

### Vì sao 10 cabin Chipshow C-MAX-A COB P1.25 bắt buộc cần 4 cổng NovaStar 1G thay vì 3 cổng ở 8-bit 60 Hz?

Mỗi cabin Chipshow C-MAX-A COB P1.25 (640x480 mm) chứa 512 x 384 = 196.608 điểm ảnh. Nếu lấy tổng 1.966.080 px chia trực tiếp cho ngưỡng 659.722 px/cổng của NovaStar MX40 Pro v1.5.0 sẽ dễ nhầm là 3 cổng, nhưng một thẻ nhận không thể tách sang hai cáp chính. Do mỗi cổng tải floor(659.722 / 196.608) = 3 cabin nguyên vẹn nên 10 cabin cần ceil(10 / 3) = 4 cổng 1G chính.

### Cabin tỷ lệ 4:3 Chipshow C-MAX-A COB ghép thành màn 16:9 chuẩn như thế nào và khi nào vượt ngưỡng 9.000.000 điểm ảnh?

Vì kích thước 640 x 480 mm có tỷ lệ gốc 4:3, mọi bội số lưới 4:3 như 4x3 (2.560x1.440 mm) hoặc 8x6 (5.120x2.880 mm) đều tạo khung 16:9 chính xác, đồng thời tiết kiệm 3,84 m2 diện tích phòng nhờ bảo trì hút chân không mặt trước không cần lối đi sau. Ở P1.25, 48 cabin đạt 9.437.184 px, vượt trần 9.000.000 px của một máy MX40 Pro hoặc CX40 Pro tới 437.184 px nên cần 2 bộ xử lý đồng bộ Genlock theo BOM đã ký.

### Tại sao tỷ lệ thoáng có khung của Chipshow C-Trans là 41,36% thay vì 50,0% và khổ 960x960 mm lợi thế ra sao?

Chu kỳ thanh LED 20 mm và khe hở 20 mm trần có độ rỗng 50,0%, nhưng tấm Chipshow C-Trans 1.000x500 mm thực tế có hai thanh biên dọc 30 mm và hai gờ ngang 20 mm, còn lại 11 khe thoáng 20 x 940 mm = 206.800 mm2 / 500.000 mm2 = 41,36%. Trong khung bảng 14x48 ft, Chipshow C-Slim 960 chỉ cần 15x4 = 60 cabin so với 232 khung nhỏ 500x500 mm (giảm 74,14% số lượng cabin).

## Cơ Sở Tiêu Chuẩn Điện & Kết Cấu Tại Việt Nam

220V 1 pha / 380V 3 pha AC · 50 Hz

QCVN / CR · Hồ sơ nhập khẩu CO/CQ · TCVN 7447 (IEC 60364)

TCVN 7447 / IEC 60364: chọn aptomat tổng theo 1,25x công suất cực đại trắng toàn màn và giữ dòng rò tĩnh dưới 9,0 mA trên mỗi RCCB/RCBO 30 mA.

TCVN 2737:2023 tải trọng gió bão theo vùng áp lực gió Việt Nam kèm bản vẽ kết cấu thép thẩm tra.

Quy chuẩn chiếu sáng đô thị và tự động giảm độ chói ban đêm bằng cảm biến ánh sáng.

Chỉ dùng hồ sơ biển báo điện tử trên đường cao tốc cho C-Tra-KXB / C-Slim VMS. Không áp dụng cho biển thương mại hoặc màn hình cho thuê.

Sản xuất trực tiếp từ nhà máy Thâm Quyến kèm mô-đun dự phòng cùng lô; đối chiếu bộ chứng từ CO/CQ, sơ đồ tủ điện và bản vẽ kỹ thuật theo BOM đã ký.

[Xem mô hình 3D 60fps](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [Phòng Lab Kỹ thuật 3D](https://www.chipshow.com/3d-lab/vi/)

[Yêu cầu thẩm định](mailto:manager@chipshow.com?subject=Chipshow%20C-Slim%20960%20P4%20%C2%B7%20vi%20%C2%B7%20Engineering%20review)
