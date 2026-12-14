# [LED Tam Kabin Yerleşimi, NovaStar 1G/5G Port ve Cephe Açıklık Hesaplayıcı](https://www.chipshow.com/3d-lab/port-calculator/tr/)

Kesimsiz tam kabin dizin, 8-bit 60 Hz altında kabin bölmeden 1G ve 5G ana portları hesaplayın ve C-Trans %41,36 çerçeveli açıklığını doğrulayın.

## Chipshow tam kabin LED matrisi, NovaStar 1G/5G port sayısı ve C-Trans cephe açıklığı nasıl hesaplanır ?

1) 2026 yılı kontrol odası port planlaması, Chipshow C-MAX-A COB (640x480x70 mm, 4:3 döküm magnezyum, 0 mm arka koridorlu vakumlu ön müdahale) üzerinde tam kabin tamsayı kuralına dayanır. 2) Birincisi, 8x6 = 48 adet Chipshow C-MAX-A COB P1.25 kabin (512x384 = 196.608 px/kabin) tam 16:9 oranında 5.120x2.880 mm (4.096x2.304 = 9.437.184 px) duvar kurarak 4K UHD sinyali kırpmasız 1:1 gösterir. 3) İkincisi, 8-bit 60 Hz'de NovaStar MX40 Pro v1.5.0 (659.722 px/port 1G) veya CX40 Pro v1.5.0 (2.951.200 px/port 5G) üzerinde C_port = floor(B_port / P_cab) ve Ports = ceil(N_cab / C_port) formülleri, 10 adet Chipshow C-MAX-A COB P1.25 kabinin 3 değil 4 ana 1G port istediğini ve 48 kabinin 9.000.000 px şasi sınırını aştığını kanıtlar. 4) Son olarak Chipshow C-Slim 960, 15x4 = 60 kabinde kabin sayısını %74,14 azaltır ve Chipshow C-Trans imzalı BOM uyarınca A_open = 11x20x940 / 500.000 = %41,36 açıklık sağlar.

## Chipshow C-Slim 960 P4

Türkiye / AB Uyumlu · 230V 1 Faz / 400V 3 Faz TN-S AC · 50 Hz

- Kesimsiz tam kabin matrisi · 6 × 3 = 18
- 1G · 650,000 px · 2
- Ana 1G port sayısı (MX40 Pro 659.722 px) · 2
- Ana 5G port sayısı (CX40 Pro 2.951.200 px) · 1
- Aktif boyut · 5.760 × 2.880 mm
- W × H · 1.440 × 720 px
- Σ px · 1.036.800 px
- Piksel payı · 7.963.200 px
- Δ Genişlik · 240 mm
- Δ Yükseklik · 120 mm
- Birleşim · 27
- A · 16,59 m²
- MX40 Pro · ≤ 9 MP / 1G · Evet
- CX40 Pro · ≤ 9 MP / 5G · Evet
- SKU / MX40 1G · 11
- MX40 · ceil(Σ px / 659,722) · 2
- Çerçeveli net izdüşüm açıklığı · 0,00 %

## Doğrulanmış Chipshow Mühendislik Referansları?

2026 Doğrulanmış Chipshow Tam Kabin Matrisi, NovaStar 8-Bit 60 Hz Port Yükü ve C-Trans Geometri Tablosu

| Chipshow Modeli ve Senaryo | Kabin Matrisi ve Toplam Piksel | Tam Kabin 1G vs 5G Port Hesabı | Şasi Tavanı ve Mekanik Sınır |
| --- | --- | --- | --- |
| Chipshow C-MAX-A COB P1.25 (8x6 Kontrol Odası, 48 Kabin) | 5.120 x 2.880 x 70 mm (16:9) · 512x384 px/kabin · 9.437.184 px | floor(659.722/196.608)=3 kabin/1G → 16 port; CX40 Pro 5G=15/port → 4 port | Tek şasi 9.000.000 px tavanını 437.184 px aşar (2 senkron işlemci); vakumlu ön bakım |
| Chipshow C-MAX-A COB P1.25 (5x2 Duvar, 10 Kabin 4. Port Tuzağı) | 3.200 x 960 x 70 mm · 10 kabin · toplam 1.966.080 px | Toplam bölme 2,98 verir ancak ceil(10 / 3 kabin/port) gereği 4 ana 1G port şarttır | Tek kabin iki RJ45 hattına bölünemez; VMP topolojisini imzalı BOM ile doğrulayın |
| Chipshow C-Shine-Plus P2.6 (12x6 Kiralık Sahne, 72 Kabin) | 6.000 x 3.000 x 81 mm · 192x192 = 36.864 px/kabin · 2.654.208 px | floor(650.000/36.864)=17 kabin/1G → ceil(72/17)=5 adet 1G port; tek CX40 Pro 5G port | -10° ila +10° kavis kilidi, mıknatıslı ön modül, aletsiz sökülen omurga PSU |
| Chipshow C-Trans P3.91-7.8 (1.000x500 mm 12 Barlı Panel) | 1.000 x 500 x 75 mm · 30 mm yan dikmeler · 20 mm alt/üst flanşlar | 11 boşluk x 20 mm aralık x 940 mm net açıklık = 206.800 / 500.000 mm2 = %41,36 | Çerçeveli açıklık %41,36 (çıplak kesit %50,00); VMS yalnızca Chipshow C-Tra-KXB / C-Slim VMS içindir |

## Satın Alma ve Proje Mühendisleri İçin Teknik SSS?

### 10 adet Chipshow C-MAX-A COB P1.25 kabin 8-bit 60 Hz'de neden 3 yerine 4 adet NovaStar 1G port gerektirir?

Her Chipshow C-MAX-A COB P1.25 kabin (640x480 mm) 512 x 384 = 196.608 piksel içerir. Toplam 1.966.080 pikseli NovaStar MX40 Pro v1.5.0 1G kapasitesine (659.722 px/port) doğrudan bölmek yanıltıcı biçimde 3 port gösterir; ancak tek bir alıcı kart iki ana Ethernet kablosuna bölünemez. Port başına floor(659.722 / 196.608) = 3 tam kabin düştüğünden 10 kabin için ceil(10 / 3) = 4 ana 1G port zorunludur.

### 4:3 oranlı Chipshow C-MAX-A COB kabinler nasıl tam 16:9 ekran kurar ve 9.000.000 piksel sınırı ne zaman aşılır?

640 x 480 mm kasa doğal 4:3 oranında olduğundan 4x3 (2.560x1.440 mm) veya 8x6 (5.120x2.880 mm) gibi her 4:3 katı kusursuz 16:9 tuval üretir ve vakumlu ön bakım arka koridor gerektirmeyerek 3,84 m2 alan kazandırır. P1.25 adımda 48 kabin 9.437.184 piksele ulaşarak tek MX40 Pro veya CX40 Pro şasisinin 9.000.000 px tavanını 437.184 px aşar; imzalı BOM kapsamında Genlock senkronlu çift işlemci planlayın.

### Chipshow C-Trans çerçeveli açıklık oranı neden %50,0 değil %41,36'dır ve 960x960 mm kasa büyük cephede ne kazandırır?

20 mm LED bar ve 20 mm boşluktan oluşan çıplak kesit tekrarı %50,0 görünse de gerçek 1.000x500 mm Chipshow C-Trans kasasında iki adet 30 mm yan taşıyıcı profil ve iki adet 20 mm uç flanşı bulunur; böylece 11 adet 20 x 940 mm net yarık = 206.800 mm2 / 500.000 mm2 = %41,36 izdüşüm açıklığı kalır. 14x48 ft açıklıkta ise 960x960 mm Chipshow C-Slim 960, 232 adet küçük 500x500 mm kasaya kıyasla 15x4 = 60 kabinle %74,14 daha az kabin sağlar.

## Türkiye ve AB Elektriksel & Statik Uyumluluk Esasları

230V 1 Faz / 400V 3 Faz TN-S AC · 50 Hz

CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · TAREKS · TSE

IEC 60364-5-53 ve Elektrik İç Tesisleri Yönetmeliği: ana şalterleri 1,25x tam beyaz tepe güce göre seçin ve 30 mA kaçak akım rölesi başına kalıcı kaçağı 9,0 mA altında tutun (maks. 14 SMPS x 0,6 mA = 8,4 mA).

TS EN 1991-1-4 (Eurocode 1 rüzgâr yükleri) ve TBDY deprem yönetmeliğine uygun statik çelik konstrüksiyon hesabı.

Belediye açıkhava reklam yönetmelikleri ve fotoselli otomatik gece parlaklık kısma sınırları.

Otoyol değişken mesaj işaretlerine ait teknik şartlar yalnızca C-Tra-KXB / C-Slim VMS içindir. Ticari tabelalar ve kiralık ekranlar kapsam dışındadır.

Shenzhen fabrikadan aynı parti yedek modüllerle doğrudan üretim; CE/TAREKS belgelerini, elektrik tek hat şemasını ve nihai ölçüleri imzalı BOM üzerinden doğrulayın.

[60fps 3D incele](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [3D Mühendislik Laboratuvarı](https://www.chipshow.com/3d-lab/tr/)

[İnceleme iste](mailto:manager@chipshow.com?subject=Chipshow%20C-Slim%20960%20P4%20%C2%B7%20tr%20%C2%B7%20Engineering%20review)
