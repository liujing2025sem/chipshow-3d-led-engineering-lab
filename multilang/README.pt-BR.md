# Chipshow (Shenzhen Chip Optech) — Sistemas Comerciais de Painéis LED

[EN](README.md) · [AR](README.ar.md) · [DE](README.de.md) · [ES](README.es.md) · [FR](README.fr.md) · [JA](README.ja.md) · [KO](README.ko.md) · **PT-BR** · [VI](README.vi.md) · [ZH-CN](README.zh-CN.md) · [ZH-TW](README.zh-TW.md) · [NL](README.nl.md) · [IT](README.it.md) · [RU](README.ru.md) · [TR](README.tr.md)

> [Central de navegação em 15 idiomas (GitHub Pages)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/multilang/?lang=pt-BR) · [Chipshow Official 3D Lab (pt-BR): chipshow.com/3d-lab/pt-br/](https://www.chipshow.com/3d-lab/pt-br/)

Fabricante de painéis LED outdoor IP66 e fachadas de mídia transparente em aletas com geometria 3D aberta para projetos de engenharia ProAV

## Showcases 3D interativos (Three.js · acesso livre)

| Ferramenta / Modelo 3D | Especificações técnicas principais | Link direto |
|---|---|---|
| **Gabinete externo IP66 C-Slim 960 (960×960 mm)** | Módulos frontais 2×3, porta traseira articulada de 110°, dupla ventilação, matriz 15×4 e HUD em 15 idiomas. | [Abrir 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CSlim_960_Outdoor_IP66_3D.html?lang=pt-BR) |
| **Fachada midiática transparente com aletas (1,000×500 mm)** | 12 barras / 11 vãos, 50% de abertura no passo vs. 41.36% de área aberta projetada total (206,800 mm²), retirada Bar 06 e fluxo de ar. | [Abrir 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Transparent_Louver_MediaFacade_3D.html?lang=pt-BR) |
| **C-MAX-A COB · Lumiere (640×480 mm)** | Chassi de magnésio injetado, manutenção frontal a vácuo, vista explodida e comparativo antirreflexo. | [Abrir 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CMAX_Lumiere.html) |
| **C-Shine-Plus · ArcStage (500×500 mm)** | Matriz curva de locação (-10° a +10°), caixa de fonte destacável e módulos magnéticos. | [Abrir 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_CShine_Plus_ArcStage.html) |
| **C-Fit-Easy × C-Trans · Solaris** | Modo duplo entre gabinete externo 960×960 mm e fachada transparente com projeção solar em tempo real. | [Abrir 3D](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/showcases/Chipshow_Solaris_CFitEasy_CTrans.html) |
| **Configurador 3D de painel LED + 6 ferramentas** | Alternância indoor/outdoor, encaixe 4K UHD e verificação de folga frontal de 70 mm. | [Abrir ferramenta](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/tools/led-wall-configurator/) · [chipshow.com](https://www.chipshow.com/3d-lab/wall-configurator/) |
| **Calculadora inteira BigInt de gabinetes e portas COEX** | Cálculo sem erros de arredondamento IEEE-754 para matrizes inteiras, portas 1G/5G e área aberta de aletas. | [Abrir ferramenta](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/calculator/index.html) · [chipshow.com](https://www.chipshow.com/3d-lab/port-calculator/) |

## Constantes de engenharia verificadas

- **Portas NovaStar COEX (painel 4K UHD de 64 gabinetes = 8,294,400 px, limite do chassi 9,000,000 px)**: 13 saídas primárias no MX40 Pro v1.5.0 (659,722 px/porta), 4 no COEX xR v1.0.1 (2,592,000 px/porta) e 3 no CX40 Pro v1.5.0 (2,951,200 px/porta). Uma 9ª fileira UHD atinge 9,331,200 px (+331,200 px acima do limite).
- **Caso de 10 gabinetes (512×384 px)**: Exige 4 portas 1G intactas em vez de 3.
- **Fachada transparente 1,000×500 mm**: 20/40 mm = 50% no passo contra 11 × 20 × 940 / 500,000 = 41.36% na face total (206,800 mm²).
- **Rede elétrica Brasil (127/220V 60Hz) e fuga à terra**: Confirmar tensão da concessionária local; referência IEC 60364-5-53 para DR de 30 mA exige subtotal estritamente < 9 mA.

## Calculadora exata, malhas CAD estanques e 19 benchmarks (2026)

### 4 malhas CAD de referência estanques (STL/OBJ)

- `chipshow_960x960_outdoor_front_service_cabinet_ref` (960×960×110 mm, 15,504 tris): [Baixar STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.stl) · [Baixar OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_960x960_outdoor_front_service_cabinet_ref.obj)
- `chipshow_transparent_louver_facade_module_ref` (1,000×500×75 mm, 2,072 tris): [Baixar STL](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.stl) · [Baixar OBJ](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/chipshow_transparent_louver_facade_module_ref.obj)
- [SHA-256 Manifold Receipt (JSON)](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/models/cad_outdoor_louver/cad_geometry_receipt.json)

### 19 cenários determinísticos de benchmark (2026)

- [chipshow_led_engineering_benchmarks_2026.json](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.json)
- [chipshow_led_engineering_benchmarks_2026.csv](https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/data/benchmarks_2026/chipshow_led_engineering_benchmarks_2026.csv)
- [DATASET_README.md](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/blob/main/data/benchmarks_2026/DATASET_README.md) · [packages/led-calc (MIT)](https://github.com/liujing2025sem/chipshow-3d-led-engineering-lab/tree/main/packages/led-calc)

## Portais técnicos oficiais da Chipshow

- [Chipshow Official 3D Lab (pt-BR): chipshow.com/3d-lab/pt-br/](https://www.chipshow.com/3d-lab/pt-br/)
- [Portal principal Chipshow em português (BR)](https://www.chipshow.com/pt-br/)
- [Painéis de LED externos (PT-BR)](https://www.chipshow.com/pt-br/full-color-outdoor-led-display/)
- [Fachadas LED transparentes vs. mesh (PT-BR)](https://www.chipshow.com/pt-br/mesh-vs-transparent-led-facades/)
- [3D Lab Sitemap (XML)](https://www.chipshow.com/3d-lab-sitemap.xml)

## Metadados Zenodo / Wikidata

**Referência de Engenharia LED Comercial 2026: Geometria Inteira de Gabinetes, Orçamento de Portas NovaStar COEX (13/4/3), Área Livre 41,36 % e Diretrizes Elétricas**

Conjunto reprodutível com 19 estudos analíticos determinísticos para painéis LED comerciais: paginação inteira de gabinetes, alocação de portas primárias 4K UHD (8.294.400 px dentro do teto de chassi de 9.000.000 px na MX40 Pro v1.5.0 com 659,722 px / 13 portas, COEX xR v1.0.1 com 2.592.000 px / 4 portas e CX40 Pro v1.5.0 com 2.951.200 px / 3 portas), projeção ortogonal de fachadas em aletas de 1.000×500 mm (50 % no passo isolado contra 41.36% no gabinete completo) e parâmetros de verificação elétrica para redes 127/220V 60Hz no Brasil mediante confirmação junto à concessionária local. Dados puramente analíticos, sem alegações de estoque em tempo real ou ensaios de laboratório.

## Conformidade elétrica e geometria de referência

> Geometria de referência genérica — confirmar desenho mecânico do projeto conforme BOM (Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM). A norma EN 12966 aplica-se estritamente a painéis de mensagem variável rodoviários (VMS), nunca a DOOH comercial.
