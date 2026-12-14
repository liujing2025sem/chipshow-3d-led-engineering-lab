# [Calculateur de Calepinage Caissons LED, Ports NovaStar 1G/5G & Clair de Jour](https://www.chipshow.com/3d-lab/port-calculator/fr/)

Ajustez des caissons entiers sans recoupe, dimensionnez les sorties primaires 1G et 5G en 8 bits 60 Hz et vérifiez les 41,36% d'ouverture du C-Trans.

## Comment calculer le calepinage entier des caissons Chipshow, les ports NovaStar 1G/5G et le clair de jour C-Trans ?

1) Le budget ports en salle de supervision 2026 repose sur un calcul par caissons entiers avec Chipshow C-MAX-A COB (640x480x70 mm, magnésium 4:3, ventouse avant avec 0 mm de couloir arrière). 2) Premièrement, 8x6 = 48 caissons Chipshow C-MAX-A COB P1.25 (512x384 = 196.608 px/caisson) forment un mur 16:9 exact de 5.120x2.880 mm (4.096x2.304 = 9.437.184 px) affichant le 4K UHD 1:1 sans rognage. 3) Deuxièmement, en 8 bits 60 Hz sur NovaStar MX40 Pro v1.5.0 (659.722 px/port 1G) ou CX40 Pro v1.5.0 (2.951.200 px/port 5G), C_port = floor(B_port / P_cab) et Ports = ceil(N_cab / C_port) prouvent que 10 caissons Chipshow C-MAX-A COB P1.25 exigent 4 ports 1G (non trois) et que 48 caissons dépassent le plafond châssis de 9.000.000 px. 4) Enfin, Chipshow C-Slim 960 économise 74,14% de caissons en 15x4 = 60 caissons et Chipshow C-Trans offre A_open = 11x20x940 / 500.000 = 41,36% sur BOM signé.

## Chipshow C-Slim 960 P4

Union européenne / France · 230V 1Ph / 400V 3Ph TN-S CA · 50 Hz

- Matrice en caissons entiers · 6 × 3 = 18
- 1G · 650,000 px · 2
- Ports 1G primaires (MX40 Pro 659 722 px) · 2
- Ports 5G primaires (CX40 Pro 2 951 200 px) · 1
- Dimensions utiles · 5 760 × 2 880 mm
- W × H · 1 440 × 720 px
- Σ px · 1 036 800 px
- Marge en pixels · 7 963 200 px
- Δ Largeur · 240 mm
- Δ Hauteur · 120 mm
- Joints · 27
- A · 16,59 m²
- MX40 Pro · ≤ 9 MP / 1G · Oui
- CX40 Pro · ≤ 9 MP / 5G · Oui
- SKU / MX40 1G · 11
- MX40 · ceil(Σ px / 659,722) · 2
- Surface ouverte projetée encadrée · 0,00 %

## Calculs de Référence Vérifiés Chipshow?

Références Vérifiées 2026 : Calepinage Entier Chipshow, Ports NovaStar 8 Bits 60 Hz & Géométrie C-Trans

| Modèle Chipshow & Scénario | Matrice & Pixels Totaux | Calcul par Caissons Entiers 1G vs 5G | Plafond Châssis & Limite Mécanique |
| --- | --- | --- | --- |
| Chipshow C-MAX-A COB P1.25 (Supervision 8x6, 48 Caissons) | 5 120 x 2 880 x 70 mm (16:9) · 512x384 px/caisson · 9 437 184 px | floor(659 722/196 608)=3 caissons/1G → 16 ports ; CX40 Pro 5G=15/port → 4 ports | Dépasse le plafond châssis 9 000 000 px de 437 184 px (2 contrôleurs) ; ventouse avant |
| Chipshow C-MAX-A COB P1.25 (Mur 5x2, Piège du 4e Port) | 3 200 x 960 x 70 mm · 10 caissons · 1 966 080 px au total | Division globale = 2,98, mais ceil(10 / 3 caissons/port) impose 4 ports 1G primaires | Ne jamais scinder un caisson sur deux câbles RJ45 ; valider sous VMP selon BOM |
| Chipshow C-Shine-Plus P2.6 (Mur Scénique 12x6, 72 Caissons) | 6 000 x 3 000 x 81 mm · 192x192 = 36 864 px/caisson · 2 654 208 px | floor(650 000/36 864)=17 caissons/1G → ceil(72/17)=5 ports 1G ; 1 seul port 5G CX40 Pro | Verrous courbes -10° à +10°, modules magnétiques avant, bloc PSU dorsal démontable |
| Chipshow C-Trans P3.91-7.8 (Panneau 12 Ventelles 1 000x500 mm) | 1 000 x 500 x 75 mm · montants 30 mm · brides haut/bas 20 mm | 11 fentes x 20 mm jour x 940 mm largeur claire = 206 800 / 500 000 mm2 = 41,36% | Clair encadré 41,36% (vs 50,00% nu) ; EN 12966 strictement réservée au Chipshow C-Tra-KXB / C-Slim VMS |

## FAQ Ingénierie pour Bureaux d'Études & Acheteurs?

### Pourquoi 10 caissons Chipshow C-MAX-A COB P1.25 nécessitent-ils 4 ports NovaStar 1G au lieu de 3 en 8 bits 60 Hz ?

Chaque caisson Chipshow C-MAX-A COB P1.25 (640x480 mm) compte 512 x 384 = 196 608 pixels. Diviser 1 966 080 pixels cumulés par les 659 722 px/port d'un NovaStar MX40 Pro v1.5.0 suggère à tort 3 sorties, or une carte de réception ne se partage pas entre deux liaisons primaires. Comme un port pilote floor(659 722 / 196 608) = 3 caissons complets, 10 caissons exigent ceil(10 / 3) = 4 ports 1G primaires.

### Comment des caissons 4:3 Chipshow C-MAX-A COB forment-ils un mur 16:9 exact et quand atteint-on la limite de 9 000 000 pixels ?

Le châssis de 640 x 480 mm possédant un ratio natif 4:3, tout multiple 4:3 tel que 4x3 (2 560x1 440 mm) ou 8x6 (5 120x2 880 mm) reconstitue un 16:9 parfait tout en économisant 3,84 m2 au sol grâce à la dépose avant par ventouse à vide sans couloir arrière. En P1.25, 48 caissons totalisent 9 437 184 pixels et dépassent de 437 184 px le plafond de 9 000 000 px d'un châssis MX40 Pro ou CX40 Pro unique ; prévoyez deux contrôleurs synchronisés sur BOM signé.

### Pourquoi le clair de jour encadré du Chipshow C-Trans vaut-il 41,36% au lieu de 50,0% et quel est le gain du format 960x960 mm ?

Un pas répétitif nu de 20 mm de barre et 20 mm de fente affiche 50,0% d'ouverture théorique, mais le cadre réel Chipshow C-Trans de 1 000x500 mm intègre deux rives latérales de 30 mm et deux brides de 20 mm, laissant 11 fentes de 20 x 940 mm = 206 800 mm2 / 500 000 mm2 = 41,36%. Dans une baie de 14x48 ft, le Chipshow C-Slim 960 n'utilise que 15x4 = 60 caissons contre 232 cadres de 500x500 mm (-74,14% de caissons).

## Référentiel Européen Électrique et Structurel

230V 1Ph / 400V 3Ph TN-S CA · 50 Hz

Marquage CE · EN 55032 · EN 55035 · EN IEC 62368-1 · RoHS 2.0 · NF C 15-100 · ERP

IEC 60364-5-53 / NF C 15-100 : courant de fuite permanent sous 9,0 mA par différentiel DDR 30 mA (max. 14 alimentations SMPS à 0,6 mA = 8,4 mA ; division sur disjoncteurs 400V triphasés) et calibre 1,25x crête blanc.

Eurocode 1 NF EN 1991-1-4 (zones de vent 1 à 4) avec note de calcul structurelle certifiée.

Arrêté du 27 décembre 2018 relatif à la prévention des nuisances lumineuses nocturnes.

EN 12966 concerne ici les panneaux à messages variables autoroutiers C-Tra-KXB / C-Slim VMS. Elle est exclue des marchés d’enseignes et de location événementielle.

Fabrication directe usine à Shenzhen avec modules de secours du même lot ; validez le dossier CE, la conformité ERP et la nomenclature BOM sur plans signés.

[Inspecter en 3D 60fps](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [Laboratoire 3D](https://www.chipshow.com/3d-lab/fr/)

[Demander un devis prérempli](https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoib3V0ZG9vcl9kb29oIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjo0MDAwLCJwcm9kdWN0SWQiOiJkMS1maXhlZC01YTRmOTU2YzVhYmEyYjA1NjZjZSIsInNoYXBlIjp7ImtpbmQiOiJmbGF0In0sInNpdGVWIjoyMzAsInRpZXIiOiJzdGFuZGFyZCIsInYiOjEsIndNbSI6NTc2MH0)
