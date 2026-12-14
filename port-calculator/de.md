# [LED-Cabinet-Einpassungs-, NovaStar 1G/5G-Port- & Lamellen-Öffnungsrechner](https://www.chipshow.com/3d-lab/port-calculator/de/)

Planen Sie ganze Cabinets ohne Restzuschnitt, 8-Bit-60-Hz-Primärports ohne Gehäuse-Splitting und die 41,36% Rahmenöffnung der C-Trans.

## Wie berechnet man ganzzahlige Chipshow LED-Matrizen, NovaStar 1G/5G-Ports und die C-Trans-Öffnungsfläche ?

1) Die Controller-Portplanung für Leitstellen im Jahr 2026 folgt strikter Ganz-Cabinet-Arithmetik am Chipshow C-MAX-A COB (640x480x70 mm, natives 4:3-Magnesium-Druckgussgehäuse, Vakuum-Frontservice mit 0 mm Wartungsgang). 2) Erstens erzeugt eine 8x6-Matrix aus 48 Chipshow C-MAX-A COB P1.25 Cabinets (512x384 = 196.608 px/Cabinet) exakt 5.120x2.880 mm (16:9) mit 4.096x2.304 = 9.437.184 px für unbeschnittenes 1:1-4K-UHD. 3) Zweitens belegen bei 8-Bit 60 Hz am NovaStar MX40 Pro v1.5.0 (659.722 px/Port 1G) bzw. CX40 Pro v1.5.0 (2.951.200 px/Port 5G) die Formeln C_port = floor(B_port / P_cab) und Ports = ceil(N_cab / C_port), dass 10 Chipshow C-MAX-A COB P1.25 Cabinets 4 primäre 1G-Ports benötigen (statt drei) und 48 Cabinets das 9.000.000-px-Chassislimit um 437.184 px überschreiten. 4) Schließlich spart Chipshow C-Slim 960 bei 15x4 = 60 Cabinets 74,14% Cabinets und Chipshow C-Trans liefert A_open = 11x20x940 / 500.000 = 41,36% Öffnungsfläche gemäß signierter BOM.

## Chipshow C-Slim 960 P4

EU / DACH (Deutschland, Österreich, Schweiz) · 230V 1-Ph / 400V 3-Ph TN-S AC · 50 Hz

- Ganzzahlige Cabinet-Matrix · 6 × 3 = 18
- 1G · 650,000 px · 2
- Primäre 1G-Ports (MX40 Pro 659.722 px) · 2
- Primäre 5G-Ports (CX40 Pro 2.951.200 px) · 1
- Aktive Fläche · 5.760 × 2.880 mm
- W × H · 1.440 × 720 px
- Σ px · 1.036.800 px
- Pixelreserve · 7.963.200 px
- Δ Breite · 240 mm
- Δ Höhe · 120 mm
- Fugen · 27
- A · 16,59 m²
- MX40 Pro · ≤ 9 MP / 1G · Ja
- CX40 Pro · ≤ 9 MP / 5G · Ja
- SKU / MX40 1G · 11
- MX40 · ceil(Σ px / 659,722) · 2
- Projizierte Rahmen-Öffnungsfläche · 0,00 %

## Verifizierte Chipshow-Referenzberechnungen?

Verifizierte 2026 Chipshow Ganz-Cabinet-Matrizen, NovaStar 8-Bit-60-Hz-Portlasten & Lamellen-Geometrie

| Chipshow-Modell & Szenario | Cabinet-Matrix & Gesamtpixel | Ganz-Cabinet 1G- vs. 5G-Portberechnung | Chassisgrenze & Mechanische Randbedingung |
| --- | --- | --- | --- |
| Chipshow C-MAX-A COB P1.25 (8x6 Leitstelle, 48 Cabinets) | 5.120 x 2.880 x 70 mm (16:9) · 512x384 px/Cab · 9.437.184 px | floor(659.722/196.608)=3 Cab/1G → 16 Ports; CX40 Pro 5G=15 Cab/Port → 4 Ports | Überschreitet 9.000.000-px-Einzelchassis um 437.184 px (2 Genlock-Controller); Vakuum-Frontservice |
| Chipshow C-MAX-A COB P1.25 (5x2 Wand, 10-Cabinet-4.-Port-Falle) | 3.200 x 960 x 70 mm · 10 Cabinets · 1.966.080 px gesamt | Summenformel ergibt 2,98, aber ceil(10 / 3 Cab/Port) erfordert 4 primäre 1G-Ports | Kein Cabinet über zwei RJ45-Ausgänge splitten; VMP-Rechtecktopologie laut BOM prüfen |
| Chipshow C-Shine-Plus P2.6 (12x6 Touring-Wand, 72 Cabinets) | 6.000 x 3.000 x 81 mm · 192x192 = 36.864 px/Cab · 2.654.208 px | floor(650.000/36.864)=17 Cab/1G → ceil(72/17)=5 1G-Ports; 1 einziger CX40 Pro 5G-Port | -10° bis +10° Curving-Locks, magnetischer Frontservice, Schnellwechsel-Spine-PSU |
| Chipshow C-Trans P3.91-7.8 (1.000x500 mm 12-Lamellen-Element) | 1.000 x 500 x 75 mm · 30 mm Seitenwangen · 20 mm Endflansche | 11 Schlitze x 20 mm Spalt x 940 mm lichte Breite = 206.800 / 500.000 mm2 = 41,36% | Rahmen-Öffnungsfläche 41,36% (vs. 50,00% Rohprofil); EN 12966 nur für Chipshow C-Tra-KXB / C-Slim VMS |

## Technische Fachfragen für Planer & Einkäufer?

### Warum benötigen 10 Chipshow C-MAX-A COB P1.25 Cabinets bei 8-Bit 60 Hz genau 4 statt 3 NovaStar 1G-Ports?

Jedes Chipshow C-MAX-A COB P1.25 Cabinet (640x480 mm) besitzt 512 x 384 = 196.608 Pixel. Teilt man 1.966.080 Gesamtpixel pauschal durch 659.722 px/Port (NovaStar MX40 Pro v1.5.0), erscheinen rechnerisch 2,98 Ports. Da eine Empfängerkarte jedoch nicht auf zwei primäre 1G-Leitungen aufgeteilt wird, trägt ein Port floor(659.722 / 196.608) = 3 ganze Cabinets — für 10 Cabinets sind somit ceil(10 / 3) = 4 primäre 1G-Ports zwingend.

### Wie ergeben 4:3-Cabinets des Chipshow C-MAX-A COB exakte 16:9-Wände und wann greift das 9.000.000-Pixel-Limit?

Das Gehäusemaß 640 x 480 mm entspricht nativ 4:3, sodass jedes 4:3-Vielfache wie 4x3 (2.560x1.440 mm) oder 8x6 (5.120x2.880 mm) exakt 16:9 bildet und dank Vakuum-Frontservice ohne Rückgang 3,84 m2 Stellfläche spart. Bei P1.25 erreicht eine 8x6-Wand (48 Cabinets) 9.437.184 Pixel und liegt um 437.184 Pixel über der 9.000.000-px-Chassisgrenze eines einzelnen MX40 Pro oder CX40 Pro; planen Sie zwei synchronisierte Controller gemäß signierter BOM.

### Weshalb beträgt die freie Fläche der Chipshow C-Trans 41,36% statt 50,0% und was bringt 960x960 mm im Großformat?

Ein nackter 20-mm-Steg mit 20-mm-Spalt ergibt theoretisch 50,0%, doch das reale 1.000x500-mm-Panel Chipshow C-Trans besitzt zwei 30-mm-Seitenprofile und zwei 20-mm-Flansche: 11 freie Schlitze à 20 x 940 mm = 206.800 mm2 / 500.000 mm2 = 41,36% projizierte Öffnung. In einem 14x48-ft-Rahmen reduziert das 960x960-mm-Raster des Chipshow C-Slim 960 (15x4 = 60 Cabinets) die Gehäuseanzahl gegenüber 232 kleinen 500x500-mm-Rahmen um 74,14%.

## Europäische Elektro- und Statik-Konformitätsbasis

230V 1-Ph / 400V 3-Ph TN-S AC · 50 Hz

CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · DGUV Vorschrift 17/18

Bei VOB- oder TED-Ausschreibungen Frostlasten prüfen und den Stromtarif mit Eurostat abgleichen.

IEC 60364-5-53 / VDE 0100-530: Ableitstrom unter 9,0 mA je 30 mA RCD (max. 14 Schaltnetzteile à 0,6 mA = 8,4 mA; ab 15 Netzteilen auf 400V-Drehstrom-FI/LS aufteilen) sowie 1,25x Vollweiß-Spitzenlast.

Eurocode 1 DIN EN 1991-1-4 (Windzonen WZ 1-4) mit prüffähigem Standsicherheitsnachweis.

LAI-Lichtleitlinie Immissionsgrenzwerte zur Begrenzung nächtlicher Blendung und Raumaufhellung.

EN 12966 bleibt Wechselverkehrszeichen an Fernstraßen (C-Tra-KXB / C-Slim VMS) vorbehalten. Werbeanlagen und Mietwände sind ausgenommen.

Direktfertigung ab Werk Shenzhen inklusive chargengleicher Ersatzmodule; CE-Prüfberichte, Statik und Klemmpläne stets anhand unterzeichneter Werkszeichnungen und Projekt-BOM verifizieren.

[In 60fps 3D prüfen](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [3D-Engineering-Labor](https://www.chipshow.com/3d-lab/de/)

[Vorausgefülltes Angebot](https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoib3V0ZG9vcl9kb29oIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjo0MDAwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC01YTRmOTU2YzVhYmEyYjA1NjZjZSIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyMzAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6NTc2MH0)
