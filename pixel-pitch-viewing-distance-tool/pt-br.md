# [Seletor Chipshow de Pixel Pitch LED, Acuidade Visual e Obturador de Câmera](https://www.chipshow.com/3d-lab/pixel-pitch-viewing-distance-tool/pt-br/)

Cruze a menor e maior distância do público com matrizes inteiras 1080p/4K, câmeras IMAG 3.840–7.680 Hz e gabinetes fechados vs brise 41,36%.

## Como escolher pixel pitch, distancia de visualizacao, taxa de refresh e fachada transparente nos paineis Chipshow ?

1) A escolha do pixel pitch em projetos ProAV de 2026 equilibra linha de visão e obturador de câmera usando quatro linhas determinísticas da Chipshow. 2) Primeiro, P_mm ≤ D_nearest_m / k (k = 1.5, 2) (fusão retiniana D_retina = 3,44 x P_mm; altura mínima de texto H_BDM_mm = D_farthest_m × 5 mm) direciona salas de controle de 1,0-5,0 m ao Chipshow C-MAX-A COB (P0.93 (BOM)/P1.25/P1.53/P1.86, 640x480x70 mm, sucção frontal a vácuo economizando 100% do corredor traseiro). 3) Segundo, igrejas com transmissão IMAG, palcos e estúdios a 2,6-20 m combinam o Chipshow C-Shine-Plus (P2.6/P2.97/P3.91, 500x500x81 mm, curvas -10° a +10°) com PWM de 3.840-7.680 Hz + Genlock para obturadores de 1/50 a 1/250 s. 4) Por fim, áreas externas de 4-50 m usam Chipshow C-Slim 960 ou Chipshow C-Fit-Easy 960 (P4-P10, 960x960 mm, NBR 5410) e peles de vidro usam Chipshow C-Trans (41,36% aberto), mantendo a VMS restrita ao Chipshow C-Tra-KXB / C-Slim VMS conforme BOM assinado.

## Chipshow C-MAX-A COB P1.25

Brasil · 127V / 220V / 380V CA trifásico · 60 Hz

- P max · 1,50 mm
- Distância suave / fusão retina 20/20 · 4,30 m
- Snellen · 20/20 · 11,64 mm
- DISCAS · BDM · 40 mm
- Pitch e linha Chipshow recomendada · 1,25 mm
- P ≤ P max · Sim
- D · 1 × P · 1,25 m
- D · 1.5 × P · 1,88 m
- Matriz de gabinetes inteiros · 4 × 3 = 12
- HD / UHD · 1080p
- Dimensões úteis · 2.560 × 1.440 mm
- W × H · 2.048 × 1.152 px
- Σ px · 2.359.296 px
- Margem de pixels · 6.640.704 px
- Δ W · 128 px
- Δ H · 72 px
- X₀ · 64 px
- Y₀ · 36 px
- 1G / MX40 / CX40 · 4 / 4 / 1
- ≤ 9 MP · Sim
- Velocidade do obturador da câmera (1/s) · 1/50 s
- Área aberta projetada com moldura · —
- PWM · 3,840 Hz · 76,8
- PWM · 7,680 Hz · 153,6
- 3,840 Hz · Δ PWM ≠ 0 · Sim
- 7,680 Hz · Δ PWM ≠ 0 · Sim

## Benchmarks de Engenharia Verificados Chipshow?

Matriz Verificada 2026 Chipshow: Seleção de Pixel Pitch, Acuidade Visual, PWM de Câmera e Fechamento

| Linha Chipshow e Formato | Faixa de Pitch e Janela Visual | Regra de Acuidade, 4K e PWM Broadcast | Manutenção e Conformidade no Brasil |
| --- | --- | --- | --- |
| Chipshow C-MAX-A COB (640x480x70 mm · Magnésio 4:3) | P0.93 (BOM) / P1.25 / P1.53/P1.86 · Próximo 0,9-5,0 m (Retina 3,2-6,4 m) | 8x6 P1.25 = 4.096x2.304 px (4K nativo); ≥3.840 Hz PWM; H_char = 5 mm/m (BDM) | Extração frontal a vácuo (0 mm corredor traseiro); rede 127V/220V 60 Hz NBR 5410 |
| Chipshow C-Shine-Plus (500x500x81 mm · Quadro Rental) | P2.6 / P2.97 / P3.91 · Distância 2,6-20 m (Igrejas IMAG e TV) | 3.840-7.680 Hz PWM + Genlock pode reduzir faixas escuras em 1/50-1/250 s | Módulos magnéticos frontais, fonte central rápida e travas curvas -10° a +10° |
| Chipshow C-Slim 960 / Chipshow C-Fit-Easy 960 (960x960 mm) | P4 / P6.67 / P8 / P10 · Distância 4,0-60+ m (DOOH e Estádios) | D_min = 4-10 m; H_char ≥200 mm a 40 m; D65 ≥5.500-6.500 nits | IP66/IP65, disjuntor 1,25x NBR 5410 / NR-10 em 220V/380V 60 Hz e ART NBR 6123 |
| Chipshow C-Trans (1.000x500x75 mm · Brise 12 Aletas) | P3.91-7.8 · Distância 4,0-35 m (Peles de Vidro e Átrios) | 11 x 20 x 940 / 500.000 = 41,36% de área aberta preserva luz natural interna | Sem desconto 1:1 de vento; norma VMS exclusiva de PMVs rodoviários Chipshow C-Tra-KXB / C-Slim VMS |

## Perguntas Frequentes de Engenharia e Especificação?

### Como calcular o pixel pitch ideal e a altura mínima das letras pela menor e maior distância do público?

Defina o passo máximo pela primeira fileira via P_max_mm ≤ D_nearest_m / k (k = 1.5, 2) para vídeo contínuo (ou D_nearest_m / 3,44 para fusão retiniana 20/20) e calcule a altura mínima de texto para o último assento por H_BDM_mm = D_farthest_m × 5. Assim, uma sala de controle a 3 m pede Chipshow C-MAX-A COB P1.25 (640x480 mm), enquanto um placar esportivo a 15-40 m pede Chipshow C-Slim 960 P6.67 ou P10 com caracteres ≥200 mm.

### Qual a diferença entre taxa de atualização de 3.840 Hz vs 7.680 Hz e efeito moiré em cultos transmitidos e estúdios?

O PWM de alta frequência (3.840 Hz padrão; 7.680 Hz + Genlock no Chipshow C-Shine-Plus e Chipshow C-MAX-A COB) pode reduzir barras horizontais escuras de varredura em câmeras operando entre 1/50 s e 1/250 s. Já o moiré é interferência espacial entre o sensor CMOS da câmera e a grade de LEDs: reduza-o especificando pitch mais fino (P1.25-P2.6), abrindo a íris da lente e posicionando o apresentador 1,2-1,8 m à frente do painel conforme BOM assinado.

### Quando escolher o brise transparente Chipshow C-Trans (41,36% aberto) em vez do gabinete fechado Chipshow C-Slim 960?

Especifique o gabinete fechado Chipshow C-Slim 960 (960x960x94 mm, IP66 frontal / IP65 traseiro) em empenas cegas, totens rodoviários e arenas esportivas que exigem máscara preta de máximo contraste. Escolha o Chipshow C-Trans (1.000x500x75 mm, P3.91-7.8, 12 aletas horizontais) em fachadas cortina envidraçadas e shoppings onde preservar 41,36% de passagem de luz natural (206.800 / 500.000 mm2) e visão interna para a rua é indispensável.

## Base Normativa Elétrica e Estrutural para o Brasil

127V / 220V / 380V CA trifásico · 60 Hz

ABNT NBR 5410 · NR-10 · INMETRO (componentes aplicáveis)

ABNT NBR 5410 e NR-10: dimensionar disjuntores alimentadores para 1,25x a potência máxima contínua em branco pleno e equilibrar fases com proteção DR adequada.

ABNT NBR 6123 (forças devidas ao vento em edificações, isopletas Vo 30-50 m/s) com ART assinada no CREA.

Limites municipais de luminância noturna e licenciamento urbano (como Lei Cidade Limpa e códigos locais).

As especificações de painéis de mensagem variável em rodovias ficam restritas a C-Tra-KXB / C-Slim VMS. Ficam fora do escopo as fachadas comerciais e a locação para eventos.

Produção direta da fábrica em Shenzhen com módulos sobressalentes do mesmo lote; confirme esquema elétrico NBR 5410, NCM de importação e desenhos finais conforme BOM assinado.

[Inspecionar em 3D 60fps](https://www.chipshow.com/3d-lab/c-max-a-cob/) · [Laboratório 3D](https://www.chipshow.com/3d-lab/pt-br/)

[Solicitar análise](mailto:manager@chipshow.com?subject=Chipshow%20C-MAX-A%20COB%20P1.25%20%C2%B7%20pt-BR%20%C2%B7%20Engineering%20review)
