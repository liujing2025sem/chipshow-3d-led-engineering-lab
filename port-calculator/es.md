# [Calculadora de Encaje de Gabinetes LED, Puertos NovaStar 1G/5G y Apertura de Lamas](https://www.chipshow.com/3d-lab/port-calculator/es/)

Ajuste gabinetes completos sin cortes, calcule puertos primarios 1G vs 5G a 8 bits 60 Hz y compruebe el 41,36% de hueco libre en C-Trans.

## Como calcular matrices enteras de gabinetes Chipshow, puertos NovaStar 1G/5G y apertura de lamas C-Trans ?

1) El cálculo profesional de puertos en salas de control de 2026 exige aritmética de gabinetes enteros con Chipshow C-MAX-A COB (640x480x70 mm, magnesio 4:3, extracción frontal por vacío con pasillo trasero de 0 mm). 2) Primero, una matriz de 8x6 = 48 gabinetes Chipshow C-MAX-A COB P1.25 (512x384 = 196.608 px/gabinete) forma exactamente 5.120x2.880 mm (16:9) y 4.096x2.304 = 9.437.184 px para mostrar 4K UHD 1:1 sin recortes. 3) Segundo, a 8 bits y 60 Hz sobre NovaStar MX40 Pro v1.5.0 (659.722 px/puerto 1G) o CX40 Pro v1.5.0 (2.951.200 px/puerto 5G), C_port = floor(B_port / P_cab) y Ports = ceil(N_cab / C_port) demuestran que 10 gabinetes Chipshow C-MAX-A COB P1.25 exigen 4 puertos 1G (no tres) y 48 gabinetes superan el tope de chasis de 9.000.000 px. 4) Finalmente, Chipshow C-Slim 960 reduce un 74,14% el número de gabinetes en 15x4 = 60 gabinetes y Chipshow C-Trans ofrece A_open = 11x20x940 / 500.000 = 41,36% según BOM firmado.

## Chipshow C-Slim 960 P4

Unión Europea / España · 230V 1F / 400V 3F TN-S CA · 50 Hz

- Matriz de gabinetes enteros · 6 × 3 = 18
- 1G · 650,000 px · 2
- Puertos 1G primarios (MX40 Pro 659.722 px) · 2
- Puertos 5G primarios (CX40 Pro 2.951.200 px) · 1
- Área activa · 5760 × 2880 mm
- W × H · 1440 × 720 px
- Σ px · 1.036.800 px
- Margen de píxeles · 7.963.200 px
- Δ Ancho · 240 mm
- Δ Alto · 120 mm
- Juntas · 27
- A · 16,59 m²
- MX40 Pro · ≤ 9 MP / 1G · Sí
- CX40 Pro · ≤ 9 MP / 5G · Sí
- SKU / MX40 1G · 11
- MX40 · ceil(Σ px / 659,722) · 2
- Área abierta proyectada con marco · 0,00 %

## Casos de Referencia Verificados de Chipshow?

Referencias Verificadas 2026 de Matrices Enteras Chipshow, Puertos NovaStar 8-Bit 60 Hz y Geometría C-Trans

| Modelo Chipshow y Escenario | Matriz y Píxeles Totales | Cálculo Entero de Puertos 1G vs 5G | Límite de Chasis y Regla Mecánica |
| --- | --- | --- | --- |
| Chipshow C-MAX-A COB P1.25 (Sala Control 8x6, 48 Gabinetes) | 5.120 x 2.880 x 70 mm (16:9) · 512x384 px/gab · 9.437.184 px | floor(659.722/196.608)=3 gab/1G → 16 puertos; CX40 Pro 5G=15 gab/puerto → 4 puertos | Supera límite de 9.000.000 px por chasis en 437.184 px (2 procesadores); servicio frontal por vacío |
| Chipshow C-MAX-A COB P1.25 (Muro 5x2, Trampa del 4.º Puerto) | 3.200 x 960 x 70 mm · 10 gabinetes · 1.966.080 px totales | División global da 2,98, pero ceil(10 / 3 gab/puerto) obliga a 4 puertos 1G primarios | Jamás dividir un gabinete entre dos cables RJ45; validar topología VMP según BOM |
| Chipshow C-Shine-Plus P2.6 (Pantalla Rental 12x6, 72 Gabinetes) | 6.000 x 3.000 x 81 mm · 192x192 = 36.864 px/gab · 2.654.208 px | floor(650.000/36.864)=17 gab/1G → ceil(72/17)=5 puertos 1G; 1 solo puerto 5G CX40 Pro | Bloqueo curvo -10° a +10°, módulos frontales magnéticos y fuente dorsal de extracción rápida |
| Chipshow C-Trans P3.91-7.8 (Panel de 12 Lamas 1.000x500 mm) | 1.000 x 500 x 75 mm · largueros laterales 30 mm · bridas 20 mm | 11 ranuras x 20 mm hueco x 940 mm luz = 206.800 / 500.000 mm2 = 41,36% | Apertura real con marco 41,36% (vs 50,00% perfil desnudo); EN 12966 exclusiva de Chipshow C-Tra-KXB / C-Slim VMS |

## Preguntas Frecuentes de Ingeniería y Licitación?

### ¿Por qué 10 gabinetes Chipshow C-MAX-A COB P1.25 requieren 4 puertos NovaStar 1G en lugar de 3 a 8 bits 60 Hz?

Cada gabinete Chipshow C-MAX-A COB P1.25 (640x480 mm) integra 512 x 384 = 196.608 píxeles. Dividir 1.966.080 píxeles totales entre el presupuesto 1G del NovaStar MX40 Pro v1.5.0 (659.722 px/puerto) sugiere erróneamente 3 puertos, pero una tarjeta receptora no puede repartirse entre dos salidas primarias. Al redondear hacia abajo floor(659.722 / 196.608) = 3 gabinetes íntegros por puerto, 10 gabinetes exigen ceil(10 / 3) = 4 puertos 1G.

### ¿Cómo forman formato 16:9 exacto los gabinetes 4:3 Chipshow C-MAX-A COB y cuándo se supera el límite de 9.000.000 px?

Como 640 x 480 mm tiene proporción nativa 4:3, cualquier múltiplo 4:3 genera un lienzo 16:9 exacto: 4x3 = 2.560x1.440 mm y 8x6 = 5.120x2.880 mm, ahorrando 3,84 m2 de sala gracias al mantenimiento frontal por vacío sin pasillo trasero. En P1.25, 48 gabinetes suman 9.437.184 píxeles y rebasan en 437.184 px la capacidad de 9.000.000 px de un único chasis MX40 Pro o CX40 Pro, requiriendo dos controladores sincronizados según BOM firmado.

### ¿Por qué el área abierta enmarcada de Chipshow C-Trans es 41,36% en vez de 50,0% y cuántas juntas ahorra el formato 960x960 mm?

Una sección desnuda de lama de 20 mm y ranura de 20 mm tiene 50,0% de paso, pero el bastidor real Chipshow C-Trans de 1.000x500 mm incorpora dos montantes laterales de 30 mm y dos bridas de 20 mm, dejando 11 ranuras libres de 20 x 940 mm = 206.800 mm2 / 500.000 mm2 = 41,36%. En un hueco de 14x48 ft, Chipshow C-Slim 960 emplea 15x4 = 60 gabinetes frente a 232 marcos de 500x500 mm (74,14% menos gabinetes).

## Base Normativa Eléctrica y Estructural Europea

230V 1F / 400V 3F TN-S CA · 50 Hz

Marcado CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · REBT

IEC 60364-5-53 / REBT ITC-BT-24: fuga permanente bajo 9,0 mA por diferencial RCD de 30 mA (máx. 14 fuentes SMPS a 0,6 mA = 8,4 mA; repartir en RCBO trifásicos 400V) y magnetotérmico a 1,25x pico blanco.

Eurocódigo 1 UNE-EN 1991-1-4 y CTE DB-SE-AE con proyecto visado de subestructura.

RD 1890/2008 de eficiencia energética y límites municipales de luminancia nocturna exterior.

EN 12966 se reserva a paneles de mensaje variable de carretera (C-Tra-KXB / C-Slim VMS). Se excluyen rótulos comerciales y pantallas de alquiler.

Producción directa en fábrica de Shenzhen con repuestos del mismo lote; confirme informes CE, esquema unifilar REBT y planos mecánicos según BOM firmado.

[Inspeccionar en 3D 60fps](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [Laboratorio 3D](https://www.chipshow.com/3d-lab/es/)

[Solicitar oferta precargada](https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoib3V0ZG9vcl9kb29oIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjo0MDAwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC01YTRmOTU2YzVhYmEyYjA1NjZjZSIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyMzAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6NTc2MH0)
