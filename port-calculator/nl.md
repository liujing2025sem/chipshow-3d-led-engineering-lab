# [LED Kabinet-Inpassing, NovaStar 1G/5G Poort & Lamel-Openheid Calculator](https://www.chipshow.com/3d-lab/port-calculator/nl/)

Pas hele kabinetten in zonder zaagwerk, bereken 8-bit 60 Hz 1G en 5G poorten per heel kabinet en controleer de 41,36% openheid van C-Trans.

## Hoe berekent u hele Chipshow kabinetmatrices, NovaStar 1G/5G-poorten en het C-Trans open geveloppervlak ?

1) Controller-poortplanning voor meldkamers in 2026 vereist rekenen met hele kabinetten op de Chipshow C-MAX-A COB (640x480x70 mm, spuitgietmagnesium 4:3, vacuüm front-service met 0 mm achtergang). 2) Ten eerste vormt een 8x6-matrix van 48 Chipshow C-MAX-A COB P1.25 kabinetten (512x384 = 196.608 px/kabinet) exact 5.120x2.880 mm (16:9) met 4.096x2.304 = 9.437.184 px voor 1:1 4K UHD zonder bijsnijden. 3) Ten tweede bewijzen C_port = floor(B_port / P_cab) en Ports = ceil(N_cab / C_port) op 8-bit 60 Hz via NovaStar MX40 Pro v1.5.0 (659.722 px/poort 1G) of CX40 Pro v1.5.0 (2.951.200 px/poort 5G) dat 10 Chipshow C-MAX-A COB P1.25 kabinetten 4 primaire 1G-poorten vergen (geen drie) en dat 48 kabinetten het 9.000.000 px chassisplafond overschrijden. 4) Tot slot bespaart Chipshow C-Slim 960 74,14% kabinetten in 15x4 = 60 kabinetten en levert Chipshow C-Trans A_open = 11x20x940 / 500.000 = 41,36% conform ondertekende BOM.

## Chipshow C-Slim 960 P4

EU / Nederland & Benelux · 230V 1-fase / 400V 3-fasen TN-S AC · 50 Hz

- Totaal hele kabinetten · 6 × 3 = 18
- 1G · 650,000 px · 2
- Primaire 1G-poorten (MX40 Pro 659.722 px) · 2
- Primaire 5G-poorten (CX40 Pro 2.951.200 px) · 1
- Actieve afmetingen · 5.760 × 2.880 mm
- W × H · 1.440 × 720 px
- Σ px · 1.036.800 px
- Pixelruimte · 7.963.200 px
- Δ Breedte · 240 mm
- Δ Hoogte · 120 mm
- Naden · 27
- A · 16,59 m²
- MX40 Pro · ≤ 9 MP / 1G · Ja
- CX40 Pro · ≤ 9 MP / 5G · Ja
- SKU / MX40 1G · 11
- MX40 · ceil(Σ px / 659,722) · 2
- Netto omlijst open oppervlak · 0,00 %

## Geverifieerde Chipshow Engineering Benchmarks?

Geverifieerde 2026 Chipshow Hele-Kabinetmatrices, NovaStar 8-Bit 60 Hz Poorten & C-Trans Geometrie

| Chipshow Model & Scenario | Kabinetmatrix & Totaal Pixels | Hele-Kabinet 1G vs 5G Poortberekening | Chassislimiet & Mechanische Grens |
| --- | --- | --- | --- |
| Chipshow C-MAX-A COB P1.25 (Meldkamer 8x6, 48 Kabinetten) | 5.120 x 2.880 x 70 mm (16:9) · 512x384 px/kab · 9.437.184 px | floor(659.722/196.608)=3 kab/1G → 16 poorten; CX40 Pro 5G=15/poort → 4 poorten | Overschrijdt 9.000.000 px enkel chassis met 437.184 px (2 controllers); vacuüm front-service |
| Chipshow C-MAX-A COB P1.25 (5x2 Wand, 10-Kabinet 4e-Poort Valkuil) | 3.200 x 960 x 70 mm · 10 kabinetten · 1.966.080 px totaal | Totaaldeling geeft 2,98, maar ceil(10 / 3 kab/poort) vereist 4 primaire 1G-poorten | Splits nooit één kabinet over twee RJ45-kabels; controleer VMP-topologie volgens BOM |
| Chipshow C-Shine-Plus P2.6 (12x6 Touringwand, 72 Kabinetten) | 6.000 x 3.000 x 81 mm · 192x192 = 36.864 px/kab · 2.654.208 px | floor(650.000/36.864)=17 kab/1G → ceil(72/17)=5 1G-poorten; 1 enkele CX40 Pro 5G-poort | -10° tot +10° curve-locks, magnetische frontmodules en quick-release spine-PSU |
| Chipshow C-Trans P3.91-7.8 (1.000x500 mm 12-Lamellenpaneel) | 1.000 x 500 x 75 mm · 30 mm zijprofielen · 20 mm eindflenzen | 11 sleuven x 20 mm opening x 940 mm vrije breedte = 206.800 / 500.000 mm2 = 41,36% | Omlijst open vlak 41,36% (vs 50,00% los profiel); EN 12966 uitsluitend voor Chipshow C-Tra-KXB / C-Slim VMS |

## Technische FAQ voor Adviseurs & Inkopers?

### Waarom hebben 10 Chipshow C-MAX-A COB P1.25 kabinetten op 8-bit 60 Hz 4 NovaStar 1G-poorten nodig in plaats van 3?

Elk Chipshow C-MAX-A COB P1.25 kabinet (640x480 mm) telt 512 x 384 = 196.608 pixels. Deelt u 1.966.080 totaalpixels door het 1G-budget van een NovaStar MX40 Pro v1.5.0 (659.722 px/poort), dan lijkt 3 poorten voldoende, maar één ontvangerkaart kan niet over twee primaire kabels worden gesplitst. Omdat één poort floor(659.722 / 196.608) = 3 hele kabinetten draagt, vereisen 10 kabinetten ceil(10 / 3) = 4 primaire 1G-poorten.

### Hoe bouwen 4:3 Chipshow C-MAX-A COB kabinetten een exacte 16:9 wand en wanneer bereikt u de 9.000.000-pixellimiet?

Doordat 640 x 480 mm een natieve 4:3-verhouding heeft, levert elk 4:3-veelvoud zoals 4x3 (2.560x1.440 mm) of 8x6 (5.120x2.880 mm) een exact 16:9-beeldvlak op en bespaart vacuüm front-service zonder achtergang circa 3,84 m2 vloeroppervlak. Op P1.25 tellen 48 kabinetten 9.437.184 pixels, wat 437.184 px boven de 9.000.000 px limiet van één MX40 Pro of CX40 Pro ligt; plan twee gesynchroniseerde controllers volgens ondertekende BOM.

### Waarom bedraagt het open vlak van Chipshow C-Trans 41,36% in plaats van 50,0% en wat bespaart 960x960 mm in 14x48 ft?

Een oningekaderde herhaling van 20 mm lamel en 20 mm sleuf geeft theoretisch 50,0%, maar het echte 1.000x500 mm Chipshow C-Trans paneel bevat twee zijstijlen van 30 mm en twee flenzen van 20 mm, zodat 11 vrije sleuven van 20 x 940 mm = 206.800 mm2 / 500.000 mm2 = 41,36% overblijft. In een 14x48 ft opening past Chipshow C-Slim 960 met 15x4 = 60 kabinetten tegenover 232 kleine 500x500 mm frames (74,14% minder kabinetten).

## Europese Elektrische & Constructieve Conformiteitsbasis

230V 1-fase / 400V 3-fasen TN-S AC · 50 Hz

CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · NEN 1010 / NEN 3140

IEC 60364-5-53 / NEN 1010: stationaire aardlekstroom onder 9,0 mA per 30 mA aardlekschakelaar (max. 14 SMPS à 0,6 mA = 8,4 mA; splits groepen over 400V 3-fasen alamat/RCBO) en 1,25x volwit piekvermogen.

Eurocode 1 NEN-EN 1991-1-4 (kust- en binnenland-windgebieden I-III) met gecertificeerde constructieberekening.

Omgevingswet en NSVV-richtlijn Lichthinder voor automatische nachtelijke luminantiebeperking.

EN 12966 blijft voorbehouden aan verkeerssignalering op snelwegen met C-Tra-KXB / C-Slim VMS. Handelsreclame en verhuurschermen vallen buiten dit bestek.

Directe fabrieksproductie in Shenzhen inclusief batch-identieke reservemodules; verifieer CE-dossiers, NEN 1010-groepenverdeling en maatvoering volgens ondertekende BOM.

[In 60fps 3D bekijken](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [3D Engineering Lab](https://www.chipshow.com/3d-lab/nl/)

[Vooringevulde offerte](https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoib3V0ZG9vcl9kb29oIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjo0MDAwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC01YTRmOTU2YzVhYmEyYjA1NjZjZSIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyMzAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6NTc2MH0)
