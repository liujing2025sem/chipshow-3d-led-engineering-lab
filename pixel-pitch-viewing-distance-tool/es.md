# [Selector Chipshow de Pixel Pitch LED, Agudeza Visual y Refresco de Cámara](https://www.chipshow.com/3d-lab/pixel-pitch-viewing-distance-tool/es/)

Vincule distancias mínima y máxima con matrices enteras 1080p/4K, obturación de cámaras IMAG 3.840–7.680 Hz y fachadas opacas vs lamas 41,36%.

## Como elegir pixel pitch, distancia de visionado, refresco de camara y fachada transparente en pantallas Chipshow ?

1) La selección de pixel pitch en proyectos ProAV de 2026 vincula geometría visual y obturación de cámara mediante cuatro series deterministas de Chipshow. 2) Primero, P_mm ≤ D_nearest_m / k (k = 1.5, 2) (fusión retina D_retina = 3,44 x P_mm; altura tipográfica H_BDM_mm = D_farthest_m × 5 mm) asigna salas de control a 1,0-5,0 m hacia Chipshow C-MAX-A COB (P0.93 (BOM)/P1.25/P1.53/P1.86, 640x480x70 mm, extracción frontal por vacío que ahorra el 100% del pasillo trasero). 3) Segundo, auditorios IMAG, templos y platós a 2,6-20 m combinan Chipshow C-Shine-Plus (P2.6/P2.97/P3.91, 500x500x81 mm, curvas -10° a +10°) con 3.840-7.680 Hz PWM + Genlock entre 1/50 y 1/250 s. 4) Finalmente, exteriores de 4-50 m emplean Chipshow C-Slim 960 o Chipshow C-Fit-Easy 960 (P4-P10, 960x960 mm, 400V 50 Hz CE) mientras muros cortina usan Chipshow C-Trans (P3.91-7.8, 41,36% libre), reservando EN 12966 a Chipshow C-Tra-KXB / C-Slim VMS según BOM firmado.

## Chipshow C-MAX-A COB P1.25

Unión Europea / España · 230V 1F / 400V 3F TN-S CA · 50 Hz

- P max · 1,50 mm
- Distancia suave / fusión retina 20/20 · 4,30 m
- Snellen · 20/20 · 11,64 mm
- DISCAS · BDM · 40 mm
- Pitch y serie Chipshow recomendada · 1,25 mm
- P ≤ P max · Sí
- D · 1 × P · 1,25 m
- D · 1.5 × P · 1,88 m
- Matriz de gabinetes enteros · 4 × 3 = 12
- HD / UHD · 1080p
- Área activa · 2560 × 1440 mm
- W × H · 2048 × 1152 px
- Σ px · 2.359.296 px
- Margen de píxeles · 6.640.704 px
- Δ W · 128 px
- Δ H · 72 px
- X₀ · 64 px
- Y₀ · 36 px
- 1G / MX40 / CX40 · 4 / 4 / 1
- ≤ 9 MP · Sí
- Velocidad de obturación de cámara (1/s) · 1/50 s
- Área abierta proyectada con marco · —
- PWM · 3,840 Hz · 76,8
- PWM · 7,680 Hz · 153,6
- 3,840 Hz · Δ PWM ≠ 0 · Sí
- 7,680 Hz · Δ PWM ≠ 0 · Sí

## Casos de Referencia Verificados de Chipshow?

Matriz Verificada 2026 Chipshow de Selección de Pixel Pitch, Agudeza Visual, Refresco PWM y Cerramiento

| Serie Chipshow y Formato | Rango de Pitch y Ventana Visual | Fórmula de Agudeza, 4K y Refresco PWM | Mantenimiento y Normativa Europea |
| --- | --- | --- | --- |
| Chipshow C-MAX-A COB (640x480x70 mm · Magnesio 4:3) | P0.93 (BOM) / P1.25 / P1.53/P1.86 · Cercano 0,9-5,0 m (Retina 3,2-6,4 m) | 8x6 P1.25 = 4.096x2.304 px (4K nativo); ≥3.840 Hz PWM; H_char = 5 mm/m (BDM) | Extracción frontal por vacío (0 mm pasillo trasero); CE / EN 55032 a 230V/400V 50 Hz |
| Chipshow C-Shine-Plus (500x500x81 mm · Chasis Rental) | P2.6 / P2.97 / P3.91 · Distancia 2,6-20 m (IMAG, Eventos y TV) | 3.840-7.680 Hz PWM + Genlock puede reducir bandas negras a 1/50-1/250 s | Módulos magnéticos frontales, PSU dorsal rápida y bloqueo curvo -10° a +10° |
| Chipshow C-Slim 960 / Chipshow C-Fit-Easy 960 (960x960 mm) | P4 / P6.67 / P8 / P10 · Distancia 4,0-60+ m (DOOH y Estadios) | D_min = 4-10 m; H_char ≥200 mm a 40 m; D65 ≥5.500-6.500 nits | IP66/IP65, fuga <9,0 mA por RCD 30 mA (REBT), Eurocódigo 1 y control RD 1890/2008 |
| Chipshow C-Trans (1.000x500x75 mm · Fachada 12 Lamas) | P3.91-7.8 · Distancia 4,0-35 m (Muros Cortina Acristalados) | 11 x 20 x 940 / 500.000 = 41,36% de hueco libre mantiene luz natural interior | No descuenta viento 1:1; norma EN 12966 exclusiva de paneles viales Chipshow C-Tra-KXB / C-Slim VMS |

## Preguntas Frecuentes de Ingeniería y Licitación?

### ¿Cómo se calculan el pixel pitch y la altura mínima de texto a partir del espectador más cercano y más lejano?

Fije el paso máximo desde la primera fila con P_max_mm ≤ D_nearest_m / k (k = 1.5, 2) para vídeo continuo (o D_nearest_m / 3,44 para fusión retiniana 20/20) y dimensione la altura mínima de letra para la última fila mediante H_BDM_mm = D_farthest_m × 5. Por ejemplo, una sala de control a 3 m requiere Chipshow C-MAX-A COB P1.25 (640x480 mm), mientras un marcador deportivo a 15-40 m emplea Chipshow C-Slim 960 P6.67 o P10 con caracteres ≥200 mm.

### ¿Qué diferencia hay entre refresco PWM de 3.840 Hz vs 7.680 Hz y el efecto moiré en cámaras de televisión e IMAG?

El refresco PWM elevado (3.840 Hz base; 7.680 Hz + Genlock en Chipshow C-Shine-Plus y Chipshow C-MAX-A COB) puede reducir las franjas oscuras de barrido temporal con obturadores de 1/50 s a 1/250 s. El moiré, en cambio, es interferencia espacial entre la matriz CMOS de la cámara y la rejilla de diodos: se mitiga eligiendo paso más fino (P1.25-P2.6), abriendo diafragma y separando al ponente 1,2-1,8 m del plano LED según BOM firmado.

### ¿Cuándo conviene especificar lamas Chipshow C-Trans (41,36% libre) frente a gabinetes opacos Chipshow C-Slim 960?

Especifique gabinetes cerrados Chipshow C-Slim 960 (960x960x94 mm, IP66 frontal / IP65 trasero) sobre muros ciegos, monopostes y perímetros deportivos que prioricen máscara negra de alto contraste. Especifique Chipshow C-Trans (1.000x500x75 mm, P3.91-7.8, 12 lamas horizontales) delante de muros cortina de vidrio y atrios comerciales donde sea obligatorio conservar un 41,36% de entrada de luz natural (206.800 / 500.000 mm2) y vistas desde el interior.

## Base Normativa Eléctrica y Estructural Europea

230V 1F / 400V 3F TN-S CA · 50 Hz

Marcado CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · REBT

IEC 60364-5-53 / REBT ITC-BT-24: fuga permanente bajo 9,0 mA por diferencial RCD de 30 mA (máx. 14 fuentes SMPS a 0,6 mA = 8,4 mA; repartir en RCBO trifásicos 400V) y magnetotérmico a 1,25x pico blanco.

Eurocódigo 1 UNE-EN 1991-1-4 y CTE DB-SE-AE con proyecto visado de subestructura.

RD 1890/2008 de eficiencia energética y límites municipales de luminancia nocturna exterior.

EN 12966 se reserva a paneles de mensaje variable de carretera (C-Tra-KXB / C-Slim VMS). Se excluyen rótulos comerciales y pantallas de alquiler.

Producción directa en fábrica de Shenzhen con repuestos del mismo lote; confirme informes CE, esquema unifilar REBT y planos mecánicos según BOM firmado.

[Inspeccionar en 3D 60fps](https://www.chipshow.com/3d-lab/c-max-a-cob/) · [Laboratorio 3D](https://www.chipshow.com/3d-lab/es/)

[Solicitar oferta precargada](https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoiaW5kb29yIiwiZnBzIjo2MCwiaE1tIjoxNDQwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjoxMjUwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC0zYzhmODBhMTNiNTdkOTdjN2MyOCIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyMzAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6MjU2MH0)
