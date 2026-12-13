# Commercial LED engineering benchmarks 2026

**Data class** · `worked_engineering_examples`  
**Creator** · Chipshow

These are 19 deterministic examples. The numbers come from stated dimensions, cited controller limits, explicit cost assumptions and an illustrative leakage calculation. No equipment was measured. Every hardware choice still requires the project drawing, configuration and applicable rules.

## Read or reproduce

Open `chipshow_led_engineering_benchmarks_2026.json` for a grouped view or `chipshow_led_engineering_benchmarks_2026.csv` for a spreadsheet. The formulas below and the inputs in each scenario let you reproduce the results. Run `node packages/led-calc/check.mts` from the repository root to check the associated cabinet, port and louver examples.

- The JSON `scenarios` array contains a stable `scenario_id`, category, profile, inputs, results, method, scope and reference for each case.
- The UTF-8 CSV contains one scalar per row. Select a scenario, then filter `role` to `inputs` or `results`. The unique key is `scenario_id` + `role` + `quantity`. Parse `value` as a JSON number or Boolean. Lowercase `false` records a failed check. Zero is a valid result.
- Suffixes give the units. `um` = micrometres, `mm` = millimetres, `mm2` = square millimetres, `px` = pixels, `hz` = hertz, `pct` = percent, `w` = watts, `h` = hours, `kwh` = kilowatt-hours, `eur` = euros, `ma` = milliamperes. Counts are whole units. `per_port` counts cabinets. `factor` is dimensionless.
- The source field supplies the engineering context or published limit. All layouts, allocations, prices, schedules and supply leakage contributions are worked assumptions. The source is not evidence of a tested installation.

| Family | Cases | Calculation to reproduce |
|---|---:|---|
| Inside fit | 6 | Width first. 48 × 14 ft with 500 mm squares gives 29 × 8 cabinets and total spare lengths of 130.4 × 267.2 mm. The 609.6 mm cabinet is hypothetical. |
| Controller ports | 7 | Compare three profiles on UHD and on ten cabinets, then add a ninth UHD row on MX40 Pro. Use the tabulated 8-bit, 60 Hz full-width limits. Outputs and device capacity are independent checks. |
| Louver | 1 | Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM. Eleven 940 × 20 mm slots give 206,800 mm². Divide by the rectangular face for 41.36%. The repeat is 50% open. Neither is a pressure coefficient or optical rating. |
| Tariff sensitivity | 3 | (3.2 × 10) + (1.2 × 6) + (0.1 × 8) = 40 kWh/day. For 365 identical days at €0.19, €0.20 and €0.21 per kWh, the energy component is €2,774, €2,920 and €3,066. |
| Leakage comparison | 2 | For the conditional 30 mA example, compare the subtotal strictly below 9 mA. Both 15 × 0.6 = 9.0 and 16 × 0.6 = 9.6 mA fail before auxiliaries. Neither result predicts a trip or approves a supply count. |

## Interpretation

The UHD allocations follow the tables for [MX40 Pro v1.5.0](https://oss.novastar.tech/uploads/2025/09/MX40-Pro-LED-Display-Controller-User-Manual-V1.5.0.pdf#page=42), [COEX xR v1.0.1](https://oss.novastar.tech/uploads/2023/07/COEX-Solution-xR-Virtual-Shooting-Instruction-Manual-V1.0.1.pdf#page=24) and [CX40 Pro v1.5.0](https://oss.novastar.tech/uploads/2025/09/CX40-Pro-LED-Display-Controller-User-Manual-V1.5.0.pdf#page=33). Validate actual load rectangles, operating mode, canvas, receiver, routing and backup paths separately. A negative headroom indicates a chassis overrun. The ten-cabinet MX example makes three of twenty physical outputs available to expose an allocation failure.

The leakage comparison uses [IEC 60364-5-53:2019/AMD1:2020 §531.2.3.2](https://cdn.standards.iteh.ai/samples/23558/d63598af90cf412a9fc620ef55d4219c/IEC-60364-5-53-2019-AMD1-2020.pdf#page=7). The electrical designer must confirm the [applicable edition](https://webstore.iec.ch/en/publication/104394), national implementation, actual downstream currents and protective arrangement. Keep required protection in place.

Cite the dataset version used, the scenario ID and the relevant manual or criterion. The publication metadata for the companion report belongs to that report alone.
