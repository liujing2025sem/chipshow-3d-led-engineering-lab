# 옥외 및 건축 미디어파사드용 모듈형 LED 디스플레이 캐비닛 (Chipshow)

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · [FR](README.fr.md) · [JA](README.ja.md) · **KO** · [PT-BR](README.pt-BR.md) · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · [IT](README.it.md) · [RU](README.ru.md) · [TR](README.tr.md)

> [15개 언어 내비게이션 허브 (GitHub Pages)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=ko) · [Chipshow Official 3D Lab (ko): chipshow.com/3d-lab/ko/](https://www.chipshow.com/3d-lab/ko/)

대형 옥외 디지털 전광판 배열 및 반투과형 건축 외벽 미디어파사드 구현에 사용되는 표준화된 모듈형 구조 유닛

## 인터랙티브 3D 쇼케이스 (Three.js · 로그인 불필요)

| 도구 / 3D 쇼케이스 | 핵심 기술 사양 | 바로가기 |
|---|---|---|
| **C-Slim 960 옥외 IP66 캐비닛 (960×960 mm)** | 2×3 전면 유지보수 모듈, 110° 힌지 후면 도어, 듀얼 냉각 팬, 15×4 배열 및 15개 언어 HUD 지원. | [3D 열기](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=ko) |
| **투명 루버 미디어 파사드 (1,000×500 mm)** | 12개 루버 바 / 11개 슬롯, 단위 피치 개구율 50% 대비 패널 전체 투영 개구율 41.36% (206,800 mm²), Bar 06 탈착 및 통기 확인. | [3D 열기](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=ko) |
| **C-MAX-A COB · Lumiere (640×480 mm)** | 다이캐스팅 마그네슘 프레임, 진공 흡착 전면 보수, 분해도 및 저반사 비교. | [3D 열기](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage (500×500 mm)** | -10° ~ +10° 곡면 잠금 다이얼, 퀵 릴리스 전원 박스, 자석식 모듈. | [3D 열기](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | 960×960 mm 옥외 고정형 캐비닛과 11-루버 투명 파사드 실시간 전환 및 일조 그림자 시뮬레이션. | [3D 열기](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **3D LED 월 컨피규레이터 + 6종 설계 도구** | 실내/옥외 전환, 4K UHD 배열 검토 및 70 mm 전면 보수 공간 확인. | [도구 열기](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **BigInt 정확 정수 캐비닛 및 NovaStar COEX 포트 계산기** | IEEE-754 부동소수점 오차 없이 정수 캐비닛 배치, 1G/5G 포트 한계 및 루버 개구율을 산출. | [도구 열기](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## 검증된 엔지니어링 계산 상수

- **NovaStar COEX 포트 예산 (64캐비닛 4K UHD = 8,294,400 px, 섀시 상한 9,000,000 px)**: MX40 Pro v1.5.0 (659,722 px/포트) 13개 출력, COEX xR v1.0.1 (2,592,000 px/포트) 4개 출력, CX40 Pro v1.5.0 (2,951,200 px/포트) 3개 출력. 9번째 UHD 행 추가 시 9,331,200 px로 섀시 한계를 331,200 px 초과합니다.
- **10캐비닛(512×384 px) 규칙**: 캐비닛 분할을 막기 위해 3개가 아닌 4개의 1G 포트가 필요합니다.
- **1,000×500 mm 루버 개구율**: 반복 피치 20/40 mm = 50% 대비 전체 면적 투영 개구율 11 × 20 × 940 / 500,000 = 41.36% (206,800 mm²).
- **전원 및 누설전류 기준**: 한국 220/380V 60Hz (프로젝트 BOM별 KC 적용 범위 확인). IEC 60364-5-53 30 mA RCD 참조 계산은 소계 9 mA 미만 기준을 적용합니다.

## 정확 정수 계산기, 수밀 CAD 메시 & 19개 벤치마크 (2026)

### 수밀 참조 CAD 메시 4종 (STL/OBJ)

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [다운로드 STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [다운로드 OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [다운로드 STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [다운로드 OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19개 결정론적 엔지니어링 벤치마크 (2026)

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Chipshow 공식 엔지니어링 포털

- [Chipshow Official 3D Lab (ko): chipshow.com/3d-lab/ko/](https://www.chipshow.com/3d-lab/ko/)
- [Chipshow 한국어 포털](https://www.chipshow.com/ko/)
- [옥외 풀컬러 LED 전광판 (KO)](https://www.chipshow.com/ko/full-color-outdoor-led-display/)
- [메시 vs 투명 LED 파사드 비교 (KO)](https://www.chipshow.com/ko/mesh-vs-transparent-led-facades/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Zenodo / Wikidata 메타데이터 요약

**상업용 LED 디스플레이 엔지니어링 벤치마크 2026: 정수 캐비닛 배열, 컨트롤러 포트 예산 및 루버 개구 투영 계산**

본 데이터셋은 960×960 mm 옥외용 IP66 다이캐스팅 LED 캐비닛과 1000×500 mm 투명 루버 미디어파사드 패널의 3D 참조 형상 및 19개 결정론적 엔지니어링 계산 시나리오를 문서화한다. 4K UHD(8,294,400 px, 섀시 한계 9,000,000 px) 신호 전송을 위한 NovaStar COEX 주 출력 이더넷 포트 분할(659,722 / 2,592,000 / 2,951,200 px/port 기준 13 / 4 / 3 포트)과 단일 스트립 반복 개구율 50% 대비 프레임 차폐를 반영한 전체 패널 정면 개구율 41.36%(206,800 / 500,000 mm²) 산출 기준을 포함한다.

## 규격 적합성 및 참조 CAD 안내

> 일반 참조 형상 — 프로젝트 BOM 기준 승인 기계 도면을 반드시 확인하십시오 (Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM). EN 12966은 도로 교통 가변정보표지(VMS) 전용 규격이며 상업용 DOOH 인증이 아닙니다.
