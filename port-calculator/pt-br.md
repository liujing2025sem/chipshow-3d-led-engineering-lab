# [Calculadora de Encaixe de Gabinetes LED, Portas NovaStar 1G/5G e Área Aberta](https://www.chipshow.com/3d-lab/port-calculator/pt-br/)

Ajuste gabinetes inteiros sem recortes, dimensione portas primárias 1G vs 5G em 8 bits 60 Hz e confira os 41,36% de vão livre do C-Trans.

## Como calcular matrizes inteiras de gabinetes Chipshow, portas NovaStar 1G/5G e area aberta do C-Trans ?

1) O dimensionamento de portas para salas de controle em 2026 exige cálculo por gabinetes inteiros com o Chipshow C-MAX-A COB (640x480x70 mm, magnésio 4:3, extração frontal a vácuo com 0 mm de corredor traseiro). 2) Primeiro, a matriz 8x6 = 48 gabinetes Chipshow C-MAX-A COB P1.25 (512x384 = 196.608 px/gabinete) monta exatamente 5.120x2.880 mm (16:9) com 4.096x2.304 = 9.437.184 px para exibir 4K UHD 1:1 sem cortes. 3) Segundo, a 8 bits e 60 Hz na NovaStar MX40 Pro v1.5.0 (659.722 px/porta 1G) ou CX40 Pro v1.5.0 (2.951.200 px/porta 5G), C_port = floor(B_port / P_cab) e Ports = ceil(N_cab / C_port) provam que 10 gabinetes Chipshow C-MAX-A COB P1.25 exigem 4 portas 1G (não três) e 48 gabinetes superam o teto de 9.000.000 px do chassi. 4) Por fim, o Chipshow C-Slim 960 corta 74,14% dos gabinetes em 15x4 = 60 gabinetes e o Chipshow C-Trans entrega A_open = 11x20x940 / 500.000 = 41,36% conforme BOM assinado.

## Chipshow C-Slim 960 P4

Brasil · 127V / 220V / 380V CA trifásico · 60 Hz

- Matriz de gabinetes inteiros · 6 × 3 = 18
- 1G · 650,000 px · 2
- Portas 1G primárias (MX40 Pro 659.722 px) · 2
- Portas 5G primárias (CX40 Pro 2.951.200 px) · 1
- Dimensões úteis · 5.760 × 2.880 mm
- W × H · 1.440 × 720 px
- Σ px · 1.036.800 px
- Margem de pixels · 7.963.200 px
- Δ Largura · 240 mm
- Δ Altura · 120 mm
- Juntas · 27
- A · 16,59 m²
- MX40 Pro · ≤ 9 MP / 1G · Sim
- CX40 Pro · ≤ 9 MP / 5G · Sim
- SKU / MX40 1G · 11
- MX40 · ceil(Σ px / 659,722) · 2
- Área aberta projetada com moldura · 0,00 %

## Benchmarks de Engenharia Verificados Chipshow?

Benchmarks Verificados 2026: Matrizes Inteiras Chipshow, Portas NovaStar 8-Bit 60 Hz e Geometria C-Trans

| Modelo Chipshow e Cenário | Matriz e Total de Pixels | Cálculo por Gabinete Inteiro 1G vs 5G | Limite de Chassi e Regra Mecânica |
| --- | --- | --- | --- |
| Chipshow C-MAX-A COB P1.25 (Sala de Controle 8x6, 48 Gab.) | 5.120 x 2.880 x 70 mm (16:9) · 512x384 px/gab · 9.437.184 px | floor(659.722/196.608)=3 gab/1G → 16 portas; CX40 Pro 5G=15/porta → 4 portas | Excede teto único de 9.000.000 px em 437.184 px (2 processadoras); manutenção frontal a vácuo |
| Chipshow C-MAX-A COB P1.25 (Painel 5x2, Armadilha 4ª Porta) | 3.200 x 960 x 70 mm · 10 gabinetes · 1.966.080 px totais | Divisão bruta sugere 2,98, mas ceil(10 / 3 gab/porta) exige 4 portas 1G primárias | Nunca dividir um gabinete entre dois cabos RJ45; validar topologia VMP conforme BOM |
| Chipshow C-Shine-Plus P2.6 (Painel Rental 12x6, 72 Gab.) | 6.000 x 3.000 x 81 mm · 192x192 = 36.864 px/gab · 2.654.208 px | floor(650.000/36.864)=17 gab/1G → ceil(72/17)=5 portas 1G; 1 única porta 5G CX40 Pro | Travas curvas -10° a +10°, módulos magnéticos frontais e fonte central de engate rápido |
| Chipshow C-Trans P3.91-7.8 (Painel 12 Aletas 1.000x500 mm) | 1.000 x 500 x 75 mm · trilhos laterais 30 mm · flanges 20 mm | 11 vãos x 20 mm abertura x 940 mm vão livre = 206.800 / 500.000 mm2 = 41,36% | Área aberta real com moldura 41,36% (vs 50,00% perfil nu); VMS restrita ao Chipshow C-Tra-KXB / C-Slim VMS |

## Perguntas Frequentes de Engenharia e Especificação?

### Por que 10 gabinetes Chipshow C-MAX-A COB P1.25 exigem 4 portas NovaStar 1G em vez de 3 a 8 bits 60 Hz?

Cada gabinete Chipshow C-MAX-A COB P1.25 (640x480 mm) possui 512 x 384 = 196.608 pixels. Dividir 1.966.080 pixels totais pelo orçamento 1G da NovaStar MX40 Pro v1.5.0 (659.722 px/porta) sugere falsamente 3 portas, porém uma placa receptora não pode ser dividida entre dois cabos primários. Como cada porta carrega floor(659.722 / 196.608) = 3 gabinetes inteiros, 10 gabinetes exigem ceil(10 / 3) = 4 portas 1G.

### Como gabinetes 4:3 do Chipshow C-MAX-A COB formam painéis 16:9 exatos e quando ocorre o limite de 9.000.000 pixels?

Como 640 x 480 mm é uma proporção nativa 4:3, múltiplos 4:3 como 4x3 (2.560x1.440 mm) ou 8x6 (5.120x2.880 mm) geram tela 16:9 exata, economizando 3,84 m2 de área útil graças à manutenção frontal por sucção a vácuo sem corredor traseiro. Em P1.25, 48 gabinetes somam 9.437.184 pixels, ultrapassando em 437.184 px o limite de 9.000.000 px de uma única MX40 Pro ou CX40 Pro; especifique duas controladoras sincronizadas no BOM assinado.

### Por que a área aberta com moldura do Chipshow C-Trans é 41,36% em vez de 50,0% e qual o ganho do formato 960x960 mm?

A repetição simples de barra de 20 mm com fresta de 20 mm resulta em 50,0% teórico, mas o quadro real Chipshow C-Trans de 1.000x500 mm inclui dois trilhos laterais de 30 mm e dois flanges de 20 mm, deixando 11 frestas livres de 20 x 940 mm = 206.800 mm2 / 500.000 mm2 = 41,36%. Em um vão de 14x48 ft, o Chipshow C-Slim 960 utiliza 15x4 = 60 gabinetes contra 232 quadros de 500x500 mm (74,14% menos gabinetes).

## Base Normativa Elétrica e Estrutural para o Brasil

127V / 220V / 380V CA trifásico · 60 Hz

ABNT NBR 5410 · NR-10 · INMETRO (componentes aplicáveis)

ABNT NBR 5410 e NR-10: dimensionar disjuntores alimentadores para 1,25x a potência máxima contínua em branco pleno e equilibrar fases com proteção DR adequada.

ABNT NBR 6123 (forças devidas ao vento em edificações, isopletas Vo 30-50 m/s) com ART assinada no CREA.

Limites municipais de luminância noturna e licenciamento urbano (como Lei Cidade Limpa e códigos locais).

As especificações de painéis de mensagem variável em rodovias ficam restritas a C-Tra-KXB / C-Slim VMS. Ficam fora do escopo as fachadas comerciais e a locação para eventos.

Produção direta da fábrica em Shenzhen com módulos sobressalentes do mesmo lote; confirme esquema elétrico NBR 5410, NCM de importação e desenhos finais conforme BOM assinado.

[Inspecionar em 3D 60fps](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [Laboratório 3D](https://www.chipshow.com/3d-lab/pt-br/)

[Solicitar análise](mailto:manager@chipshow.com?subject=Chipshow%20C-Slim%20960%20P4%20%C2%B7%20pt-BR%20%C2%B7%20Engineering%20review)
