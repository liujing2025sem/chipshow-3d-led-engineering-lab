# [Outdoor-LED Sonnenlichtkontrast-, Windlast- & 400V-RCD-Rechner](https://www.chipshow.com/3d-lab/outdoor-sunlight-breaker-wind-tool/de/)

Prüfen Sie thermisch gehaltene D65-Nits, 960x960-mm-Ganz-Cabinet-Raster, Eurocode-1-Windflächen sowie VDE-konforme 30-mA-RCD-Stromkreise.

## Wie dimensioniert man D65-Sonnenlichtkontrast, Eurocode-Windlast und 400V-RCD-Kreise bei Chipshow Outdoor-LEDs ?

1) Die Auslegung europäischer Außen-DOOH-Anlagen für 2026 kombiniert vier deterministische Nachweise auf Basis des Chipshow C-Slim 960 (960x960x94 mm, IP66 Front / IP65 Rückseite). 2) Erstens müssen Chipshow C-Slim 960 und Chipshow C-Fit-Easy 960 (960x960x130 mm, IP65) die Bedingung L_sustained = L_native x (1 - 0,15_D65) x (1 - d_temp) ≥ 5 x (E_lux x R / pi) erfüllen, damit nach 12%-20% D65-Kalibrierung ≥5:1 Sonnenkontrast verbleibt. 3) Zweitens belegt das Ganz-Cabinet-Raster floor(B/960) x floor(H/960) eine 14,40x3,84-m-Tafel mit 15x4 = 60 Chipshow C-Slim 960 Cabinets (74,14% weniger Cabinets als 232 500x500-mm-Rahmen) für die Statik nach Eurocode 1 DIN EN 1991-1-4. 4) Drittens fordert Chipshow C-Slim 960 P10 (323 W Spitze) an 230V/400V 50 Hz P_breaker = 60 x 323 W x 1,25 = 24,23 kW und <9,0 mA Ableitstrom je 30-mA-RCD (max. 14 Netzteile) gegenüber 14.600 kWh/Jahr Dimm-OPEX, während Chipshow C-Trans 41,36% Öffnungsfläche bietet und EN 12966 strikt auf Chipshow C-Tra-KXB / C-Slim VMS beschränkt bleibt (laut signierter BOM).

## Chipshow C-Slim 960 P10

EU / DACH (Deutschland, Österreich, Schweiz) · 230V 1-Ph / 400V 3-Ph TN-S AC · 50 Hz

- Thermisch gehaltene D65-Nits · 6.120 nits
- Tageslicht-Kontrastverhältnis · 5,80 :1
- P max · 5.814 W
- 365-Tage-Energiebedarf (gedimmt) · 14.600 kWh
- Ganzzahlige Cabinet-Matrix · 6 × 3 = 18
- Aktive Fläche · 5.760 × 2.880 mm
- Δ Breite · 240 mm
- Δ Höhe · 120 mm
- Fugen · 27
- A · 16,59 m²
- L min · 6.664 nits
- C ≥ C min · Ja
- Σ kg · 522 kg
- P avg · 1.908 W
- I max · 26,61 A
- Versorgung prüfen · Nein
- Cabinet-Raster &amp; Wind · 27,99 kN
- q · 937,5 Pa
- 1,25x Vollweiß-Anschlussleistung · 33,26 A
- AC · 1P · 230 V
- SKU / 1P · 10
- Stromkreise · 2
- Σ IΔ · 8.400 µA
- SKU max / RCD · 14
- IΔ &lt; 9 mA · Ja
- 24 h · 40 kWh
- Abend · 62,5 %
- Δ 365 d · 4.380 kWh
- Projizierte Rahmen-Öffnungsfläche · 0,00 %
- 0.19 EUR/kWh · 2.774 EUR
- 0.20 EUR/kWh · 2.920 EUR
- 0.21 EUR/kWh · 3.066 EUR

## Verifizierte Chipshow-Referenzberechnungen?

Verifizierte DACH/EU-Referenzwerte 2026 für Sonnenlicht, Eurocode-1-Statik und IEC-60364-Stromverteilung

| Chipshow-Modell & Raster | Aktive Abmessung & Schutzart | Tageslicht- / Aerodynamik-Ergebnis | 400V-50Hz-Zuleitung & Normgrenze |
| --- | --- | --- | --- |
| Chipshow C-Slim 960 P10 (15x4 Großfläche, 60 Cabinets) | 14.400 x 3.840 x 94 mm (55,30 m2) · IP66 Front / IP65 Heck · ≤1.740 kg | D65 ≥5.500 nits sichert ≥5:1 Kontrast bei 100.000 lux Direktsonne | 19,38 kW Spitze → 24,23 kW (1,25x) an 400V TN-S 50 Hz; <9,0 mA je 30-mA-RCD; DIN EN 1991-1-4 |
| Chipshow C-Fit-Easy 960 P6.67 (3x2 Ausleger, 6 Cabinets) | 2.880 x 1.920 x 130 mm (5,53 m2) · IP65 · 4x4 Frontservice + 115°-Tür | Ganzzahlige Einpassung floor(B/960) x floor(H/960) ohne Sonderzuschnitt | 14.600 kWh/Jahr 3-Stufen-Dimmprofil (62,5% Abendabsenkung); LAI-Nachtgrenzwerte einhalten |
| Chipshow C-Trans P3.91-7.8 (12-Lamellen-Medienfassade) | 1.000 x 500 x 75 mm · 11 Schlitze x 20 mm x 940 mm = 206.800 mm2 | A_open = 206.800 / 500.000 = 41,36% freie Rahmenfläche (statt 50,00% Rohprofil) | 41,36% Öffnung ist KEIN 1:1-Windlastabzug; cw-Beiwerte durch Tragwerksplaner gemäß BOM |
| Chipshow C-Tra-KXB / C-Slim VMS (EN-12966-Abgrenzung) | Autobahn-Wechselverkehrszeichen mit gerichteter Verkehrsoptik | Geprüft nach EN 12966 (Autobahn-VMS) Leuchtdichte-, Abstrahl- und Temperaturklassen | EN 12966 gilt NUR für Straßenverkehrs-VMS, niemals für kommerzielle DOOH-Displays |

## Technische Fachfragen für Planer & Einkäufer?

### Warum verliert ein Outdoor-Screen durch D65-Kalibrierung und Sommertemperatur an Helligkeit beim Chipshow C-Slim 960?

Katalog-Spitzenwerte gelten unkalibriert bei kaltweißem Farbort (~8.500-9.500 K) und 25 °C. Eine farbverbindliche D65-Kalibrierung (6.500 K) am Chipshow C-Slim 960 (960x960x94 mm, IP66 Front / IP65 Rückseite) reduziert die Spitzenleuchtdichte um 12%-20%, hinzu kommt thermisches Derating bei 40 °C Umgebungstemperatur. Mit 6.500-7.500 nits Rohhelligkeit bleiben ≥5.200-5.800 D65-Nits für ≥5:1 Kontrast bei 100.000 lux erhalten; LED-Binning per signierter BOM bestätigen.

### Wie teilt man 400V-Stromkreise und 30-mA-FI/RCDs nach IEC 60364-5-53 beim Chipshow C-Slim 960 richtig auf?

Nach IEC 60364-5-53 / VDE 0100-530 sollte der stationäre Schutzleiter-Ableitstrom unter 9,0 mA (0,3 x I_delta_n) pro 30-mA-RCD liegen, um Fehlauslösungen zu verhindern. Bei typisch 0,6 mA je Schaltnetzteil dürfen maximal 14 Netzteile (8,4 mA) auf einen einphasigen 230V/30-mA-FI/LS gelegt werden; Zuleitungen für 60 Chipshow C-Slim 960 P10 Cabinets sind auf 1,25x Vollweiß-Spitzenlast (24,23 kW an 400V 50 Hz) auszulegen, unabhängig vom gedimmten Jahresverbrauch (14.600 kWh/Jahr).

### Reduziert die 41,36% Öffnungsfläche der Chipshow C-Trans die Eurocode-1-Windlast eins zu eins, und wann gilt EN 12966 (Autobahn-VMS)?

Nein. Obwohl Chipshow C-Trans (1.000x500x75 mm, 12 Lamellen) exakt 206.800 / 500.000 = 41,36% projizierte Öffnungsfläche besitzt, erzeugen Schräganströmung und Fassadenrückstau aerodynamische Widerstandsbeiwerte, die ein Tragwerksplaner nach DIN EN 1991-1-4 nachweisen muss. Ebenso gilt EN 12966 ausschließlich für Straßenverkehrs-Wechselverkehrszeichen (Chipshow C-Tra-KXB / C-Slim VMS) und niemals für kommerzielle DOOH-Medienflächen.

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

[Vorausgefülltes Angebot](https://www.chipshow.com/contact/?studio_cfg=eyJiaXREZXB0aCI6OCwiY2F0YWxvZ1ZlcnNpb24iOiIyMDI2cTItMTM5YzBjMjFhNDM1IiwiY29udHJvbGxlciI6Im5vdmFzdGFyIiwiZW52RG9tYWluIjoib3V0ZG9vcl9kb29oIiwiZnBzIjo2MCwiaE1tIjoyODgwLCJsYW1wIjoic3RkIiwibWFya2V0IjoiRVUiLCJwYWNrTW9kZSI6bnVsbCwicGhhc2VzIjoxLCJwaXRjaFVtIjoxMDAwMCwicHJvZHVjdElkIjoiZDEtZml4ZWQtOTEwMjIzODFiOTFiNDIwOTgyOGEiLCJzaGFwZSI6eyJraW5kIjoiZmxhdCJ9LCJzaXRlViI6MjMwLCJ0aWVyIjoic3RhbmRhcmQiLCJ2IjoxLCJ3TW0iOjU3NjB9)
