# [Calculadora LED Outdoor de Contraste Solar, Vento NBR 6123 e Disjuntores](https://www.chipshow.com/3d-lab/outdoor-sunlight-breaker-wind-tool/pt-br/)

Valide nits D65 sob calor tropical, encaixe gabinetes inteiros de 960x960 mm e separe o disjuntor NBR 5410 (1,25x pico) do consumo anual em kWh.

## Como dimensionar brilho D65, carga de vento NBR 6123 e disjuntores NBR 5410 em paineis outdoor Chipshow ?

1) O projeto DOOH externo no Brasil em 2026 aplica quatro cálculos determinísticos ao gabinete Chipshow C-Slim 960 (960x960x94 mm, IP66 frontal / IP65 traseiro). 2) Primeiro, Chipshow C-Slim 960 e Chipshow C-Fit-Easy 960 (960x960x130 mm, IP65) atendem L_sustained = L_native x (1 - 0,15_D65) x (1 - d_temp) ≥ 5 x (E_lux x R / pi) sustentando contraste ≥5:1 após ajuste D65 de 12%-20% a 42 °C. 3) Segundo, floor(L/960) x floor(A/960) aloca 15x4 = 60 gabinetes Chipshow C-Slim 960 em 14,40x3,84 m (74,14% menos gabinetes que 232 quadros 500x500 mm) para cálculo ABNT NBR 6123 com ART. 4) Por fim, Chipshow C-Slim 960 P10 (323 W pico) exige em 127V/220V/380V 60 Hz P_breaker = 60 x 323 W x 1,25 = 24,23 kW pela NBR 5410 contra 14.600 kWh/ano dimerizados, Chipshow C-Trans tem 41,36% aberto e VMS vale só para Chipshow C-Tra-KXB / C-Slim VMS conforme BOM assinado.

## Chipshow C-Slim 960 P10

Brasil · 127V / 220V / 380V CA trifásico · 60 Hz

- Luminância D65 sustentada · 6.120 nits
- Contraste sob sol direto · 5,80 :1
- P max · 5.814 W
- Consumo anual dimerizado (365 dias) · 14.600 kWh
- Matriz de gabinetes inteiros · 6 × 3 = 18
- Dimensões úteis · 5.760 × 2.880 mm
- Δ Largura · 240 mm
- Δ Altura · 120 mm
- Juntas · 27
- A · 16,59 m²
- L min · 6.664 nits
- C ≥ C min · Sim
- Σ kg · 522 kg
- P avg · 1.908 W
- I max · 48,19 A
- Revisão elétrica necessária · Não
- 24 h · 40 kWh
- Noite · 62,5 %
- Δ 365 d · 4.380 kWh
- Área aberta projetada com moldura · 0,00 %
- 0.19 BRL/kWh · 2.774 BRL
- 0.20 BRL/kWh · 2.920 BRL
- 0.21 BRL/kWh · 3.066 BRL

## Benchmarks de Engenharia Verificados Chipshow?

Benchmarks Verificados 2026 para o Brasil: Contraste Solar, Vento NBR 6123 e Alimentação NBR 5410 60 Hz

| Modelo Chipshow e Matriz | Geometria Ativa e Vedação | Resultado Solar / Aerodinâmico | Alimentação 220V/380V 60 Hz e Regra Legal |
| --- | --- | --- | --- |
| Chipshow C-Slim 960 P10 (Empena 15x4, 60 Gabinetes) | 14.400 x 3.840 x 94 mm (55,30 m2) · IP66 frontal / IP65 traseiro · ≤1.740 kg | D65 ≥5.500 nits sustenta contraste ≥5:1 sob 100.000 lux de sol tropical | 19,38 kW pico → 24,23 kW (1,25x NBR 5410 / NR-10) em 220V/380V 60 Hz; ART NBR 6123 |
| Chipshow C-Fit-Easy 960 P6.67 (Pórtico 3x2, 6 Gabinetes) | 2.880 x 1.920 x 130 mm (5,53 m2) · IP65 · 4x4 módulos frontais + porta 115° | Encaixe inteiro floor(L/960) x floor(A/960) sem cortes improvisados em obra | 14.600 kWh/ano em perfil de 3 faixas (-62,5% à noite); atendimento a leis municipais de brilho |
| Chipshow C-Trans P3.91-7.8 (Fachada Brise 12 Aletas) | 1.000 x 500 x 75 mm · 11 vãos x 20 mm x 940 mm = 206.800 mm2 | A_open = 206.800 / 500.000 = 41,36% de área aberta com moldura | 41,36% de vão NÃO gera desconto 1:1 de vento; coeficiente de arrasto via engenheiro CREA |
| Chipshow C-Tra-KXB / C-Slim VMS (Fronteira Exclusiva VMS) | Painel rodoviário de mensagens variáveis (PMV) com óptica direcional | Qualificado nas classes ópticas e ambientais da norma VMS | VMS aplica-se SOMENTE a PMVs rodoviários, nunca a painéis publicitários DOOH |

## Perguntas Frequentes de Engenharia e Especificação?

### Como a calibração D65 e o calor tropical afetam os nits reais do Chipshow C-Slim 960 sob sol direto?

O brilho máximo de catálogo é medido em branco frio não calibrado (~8.500-9.500 K) a 25 °C. Ao calibrar o Chipshow C-Slim 960 (960x960x94 mm, IP66 frontal / IP65 traseiro) para o branco padrão D65 (6.500 K), há redução de 12% a 20% no pico, somada ao derating térmico em ambientes de 42 °C. Especificar 6.500-7.500 nits nativos garante ≥5.200-5.800 nits D65 sustentados e contraste ≥5:1 a 100.000 lux; confirme o bin de LEDs no BOM assinado.

### Por que dimensionar disjuntores NBR 5410 por 1,25x a potência máxima em branco pleno e não pelo consumo médio no Chipshow C-Slim 960?

Pela ABNT NBR 5410 e NR-10, circuitos alimentadores de painéis externos operam como carga contínua e precisam suportar 100% de branco pleno sem desarme térmico. Para 60 gabinetes Chipshow C-Slim 960 P10 (323 W pico, 106 W médios) em rede trifásica 220V/380V 60 Hz, dimensione alimentadores para 60 x 323 W x 1,25 = 24,23 kW, enquanto a conta de energia elétrica segue a curva de dimerização por fotocélula (14.600 kWh/ano no perfil de referência).

### Os 41,36% de área aberta do Chipshow C-Trans reduzem o vento da NBR 6123 em 41,36%, e quando vale a norma VMS?

Não para ambas as perguntas. Embora o Chipshow C-Trans (1.000x500x75 mm, 12 aletas) entregue exatamente 206.800 / 500.000 = 41,36% de área aberta projetada, vórtices oblíquos e contrapressão da fachada exigem coeficientes de arrasto calculados por engenheiro estrutural conforme ABNT NBR 6123. Além disso, a norma VMS destina-se exclusivamente a PMVs de tráfego rodoviário (Chipshow C-Tra-KXB / C-Slim VMS) e nunca a painéis comerciais DOOH.

## Base Normativa Elétrica e Estrutural para o Brasil

127V / 220V / 380V CA trifásico · 60 Hz

ABNT NBR 5410 · NR-10 · INMETRO (componentes aplicáveis)

ABNT NBR 5410 e NR-10: dimensionar disjuntores alimentadores para 1,25x a potência máxima contínua em branco pleno e equilibrar fases com proteção DR adequada.

ABNT NBR 6123 (forças devidas ao vento em edificações, isopletas Vo 30-50 m/s) com ART assinada no CREA.

Limites municipais de luminância noturna e licenciamento urbano (como Lei Cidade Limpa e códigos locais).

As especificações de painéis de mensagem variável em rodovias ficam restritas a C-Tra-KXB / C-Slim VMS. Ficam fora do escopo as fachadas comerciais e a locação para eventos.

Produção direta da fábrica em Shenzhen com módulos sobressalentes do mesmo lote; confirme esquema elétrico NBR 5410, NCM de importação e desenhos finais conforme BOM assinado.

[Inspecionar em 3D 60fps](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [Laboratório 3D](https://www.chipshow.com/3d-lab/pt-br/)

[Solicitar análise](mailto:manager@chipshow.com?subject=Chipshow%20C-Slim%20960%20P10%20%C2%B7%20pt-BR%20%C2%B7%20Engineering%20review)
