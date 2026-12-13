# LED cabinet layouts and controller port budgets

Launch the **$0 GitHub Pages interactive calculator** from this repository’s website link once published—or clone the repo and open [docs/index.html](docs/index.html) locally in any modern browser. Zero build step, zero login gate, zero external CDN scripts. Every output recalculates on keystroke, and **Copy Engineering Summary** formats your inputs, calculation basis, and results onto the clipboard for BOM reviews.

| Try this preset | Change one assumption | Check the result |
|---|---|---|
| 14×48 ft Bulletin | Swap 500 mm squares for 960 mm squares | 232 cabinets become 60, with more spare height |
| UHD 3840×2160 | Add a ninth row | 15 MX40 Pro ports fit, but the device exceeds 9 million pixels by 331,200 |
| 10-Cabinet 4th-Port Trap | Reduce the grid from 5 × 2 to 3 × 3 | The fourth 1G route disappears |
| 1000×500 Louver Facade | Increase each rail from 30 to 50 mm | The repeat stays 50% open while projected face opening falls from 41.36% to 39.60% |

Generic Reference Geometry — Confirm Project Mechanical Drawing per BOM

## Which drawing should the artwork team use?

Suppose a sign contractor has a clear 14 × 48 ft structural steel opening, quotes 500 mm square LED cabinets, and receives a pre-rendered 16:9 creative spot from the client’s agency. How much of that video actually hits the diodes?

Keep three distinct rectangles separate from day one: the clear structural opening runs 24:7 in horizontal orientation; the largest intact whole-cabinet matrix inside that opening lands at 29:8; and the active playback raster comes exclusively from the approved receiving-card pixel map. Always hand the creative agency that third rectangle.

## Run the reference checks

Using Node.js 24.12+ or 26, execute `node check.mts` from the repository root. Zero npm packages required. The assertion runner validates all four example fixtures locally and exits cleanly with `Cabinet and port checks passed`.

```typescript
import { tile, portPlan, louverOpenFraction, MX40_1G_V150,
  MX40_OUTPUTS, CHASSIS_PIXELS } from './calculator.mts';

const mm = 1000n, ft = 304800n;
const face = tile(48n*ft, 14n*ft, 500n*mm, 500n*mm);
console.log(face.columns, face.rows, face.count); // 29n 8n 232n

const screen = portPlan(64n, 480n, 270n, MX40_1G_V150,
                        MX40_OUTPUTS, CHASSIS_PIXELS);
console.log(screen.primaryPorts, screen.headroom); // 13n 705600n

console.log(louverOpenFraction(40n*mm, 20n*mm));
// { numerator: 20000n, denominator: 40000n, barHeight: 20000n }
```

All three functions operate as independent exact-integer solvers. Pass positive `bigint` values throughout. Use micrometres for lengths, width first in `tile()`, and pixel and output counts for `portPlan()`—floating-point `number` primitives, fractional values, and mixed types throw immediately at the function boundary to prevent silent IEEE-754 rounding drift. Deduct perimeter trim, service clearances, and expansion tolerances before calling `tile()`. The solver assumes tight cabinet-to-cabinet abutment; a `0n` row or column return indicates the cabinet footprint exceeds the clear opening on that axis.

## Change one decision at a time

| Decision | First case | Comparison | What changes |
|---|---|---|---|
| Inside a 6 × 3 m opening | 72 squares at 500 mm | 36 upright 500 × 1,000 mm units | Same 2:1 outline with half as many cabinets |
| Fill 8 × 4.5 m exactly | 16 × 9 squares | 16 × 4 upright doubles | Doubles leave a 500 mm strip |
| Reach exact physical 16:9 with upright doubles | 32 × 9 doubles | 32 × 18 squares | Both form a 16 × 9 m wall |
| Route ten 512 × 384 px units at 659,722 px per output | Pooled minimum of three | Four intact-cabinet groups | The tenth unit needs another output |

The 1G example uses an MX40 Pro v1.5.0 paired with A10s Pro receivers over 1G at 8-bit, 60 Hz, and full load width. When evaluating 10-bit/12-bit color, higher frame rates, 5G receivers, or sub-128-pixel narrow strings, pass the applicable per-port pixel ceiling, adjusted for any width penalty, into `portPlan()` and verify connector count and total chassis pixels independently. Any arithmetic pass remains a pre-check until cable topology, source canvas, firmware, and backup loops validate inside NovaStar VMP.

Pair repository outputs with the [pixel pitch and native raster worksheet](https://www.chipshow.com/led-engineering/led-wall-pixel-resolution-cabinet-matrix-workbench/) and the [500 × 500 versus 500 × 1,000 matrix](https://www.chipshow.com/led-engineering/500x500-vs-500x1000-cabinet-matrix-16x9-math/). Note that `louverOpenFraction()` computes single-repeat orthogonal geometry only; structural wind reactions and glazed daylight transmission require dedicated project engineering.

## Reuse and contributions

Released under the MIT License; cite tagged releases via `CITATION.cff`. When opening a bug report or edge-case issue, include the minimal `bigint` reproduction tuple, expected integer output, and the exact controller/receiver manual version. Scrub all client names, site addresses, and tender identifiers before posting.
