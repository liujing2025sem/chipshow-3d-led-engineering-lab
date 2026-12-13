# Chipshow 3D LED Engineering Lab & Configurator Hub

Interactive real-time Three.js 3D showcases, 3D LED wall configurator, and exact integer cabinet/controller port calculator for **Chipshow** indoor, rental, and outdoor LED display systems.

## Live Entry Points (GitHub Pages / Local Static Server)

| Tool / Showcase | Path | Highlights |
|---|---|---|
| **Unified Hub** | `index.html` | Direct launch hub for all 5 interactive tools |
| **3D LED Wall Configurator** | `tools/led-wall-configurator/` | Indoor/Outdoor switching, 4K UHD fit, on-demand 3D GLB stage (Front / Rear / 70 mm Service), `?studio_cfg=` handoff |
| **Engineering Guides (6 Routes)** | `tools/` | MIP vs COB vs SMD, RFQ audit checklist, fault triage, EU EPREL checker |
| **C-MAX-A COB · Lumiere (3D)** | `showcases/Chipshow_CMAX_Lumiere.html` | 100% offline single HTML, vacuum suction front-service, exploded layers, 4×3 room wall, optical contrast |
| **C-Shine-Plus · ArcStage (3D)** | `showcases/Chipshow_CShine_Plus_ArcStage.html` | 6 articulated mechanisms (`-10°..+10°` curve locks, power box, magnetic modules, corner guards, rigging locks, fan) |
| **C-Fit-Easy × C-Trans · Solaris (3D)** | `showcases/Chipshow_Solaris_CFitEasy_CTrans.html` | Dual-mode outdoor fixed + 11-louver transparent facade with real sunlight shadow projection |
| **Integer Wall & Port Calculator** | `calculator/index.html` | Zero-dependency MIT TypeScript/HTML cabinet grid, 1G/5G controller port, and louver open-area calculator |

## Run Locally

```bash
python -m http.server 4174 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4174/`.

## Enable GitHub Pages

1. Go to **Settings → Pages**.
2. Set **Source** to **Deploy from a branch** → branch `main`, folder `/ (root)`.
3. Save — all routes and 3D GLB models work automatically under both root `/` and `/<repo-name>/`.
