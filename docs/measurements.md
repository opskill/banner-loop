# Loop measurements for the published MP4s

[Try your headline](https://opskill.github.io/banner-loop/) · [한국어 미리보기](https://opskill.github.io/banner-loop/ko/) · [Download the tested release](https://github.com/opskill/banner-loop/releases/tag/v0.2.0)

Six scenes pass all three checks at both sizes. For a small download, try **CDN planet** (422,482 bytes at 1920×540). For a dark headline area, try **GPU macro**. Check the crop with your actual text on mobile.

## Results

Each file has 150 frames at 30 fps. We decoded the distributed MP4s with FFmpeg and ran [loopstats.py](../tools/loopstats.py) on the resulting PNGs. Compression can change these numbers relative to the source renders.

- **Adjacent** is the average absolute change in luma between consecutive frames. **Seam** measures the same change from frame 150 to frame 1. The limit is 1.5 times adjacent plus 0.5.
- **Drift** is the minimum and maximum frame brightness relative to the clip mean. The limit is ±10%.
- **Centre** is the highest frame-wise 99.9th percentile of luma in the middle 30% of the width. The limit is 160 on a 0–255 scale.
- **Result** shows which limits were exceeded. The checks are heuristics. A pass cannot guarantee an invisible transition or accessible text contrast.

| Scene | MP4 | Adjacent | Seam | Drift | Centre | Result |
|---|---:|---:|---:|---:|---:|---|
| IX hub | [1920×540](https://github.com/opskill/banner-loop/releases/download/v0.2.0/01_ix_hub_1920x540.mp4) | 0.54 | 1.16 | -2.1% .. +3.4% | 59 | Pass |
| IX hub | [3840×1080](https://github.com/opskill/banner-loop/releases/download/v0.2.0/01_ix_hub_3840x1080.mp4) | 0.76 | 1.30 | -2.2% .. +3.4% | 63 | Pass |
| Fiber patch panel | [1920×540](https://github.com/opskill/banner-loop/releases/download/v0.2.0/02_fiber_macro_1920x540.mp4) | 5.07 | 5.43 | -6.4% .. +5.6% | 75 | Pass |
| Fiber patch panel | [3840×1080](https://github.com/opskill/banner-loop/releases/download/v0.2.0/02_fiber_macro_3840x1080.mp4) | 5.54 | 5.81 | -6.2% .. +5.5% | 79 | Pass |
| CDN planet | [1920×540](https://github.com/opskill/banner-loop/releases/download/v0.2.0/03_cdn_planet_1920x540.mp4) | 0.86 | 1.46 | -2.5% .. +2.2% | 96 | Pass |
| CDN planet | [3840×1080](https://github.com/opskill/banner-loop/releases/download/v0.2.0/03_cdn_planet_3840x1080.mp4) | 0.95 | 1.57 | -2.5% .. +2.1% | 96 | Pass |
| City data flow | [1920×540](https://github.com/opskill/banner-loop/releases/download/v0.2.0/04_city_dataflow_1920x540.mp4) | 0.46 | 1.22 | -0.7% .. +0.6% | 242 | seam, centre |
| City data flow | [3840×1080](https://github.com/opskill/banner-loop/releases/download/v0.2.0/04_city_dataflow_3840x1080.mp4) | 0.53 | 1.33 | -1.0% .. +0.7% | 243 | seam, centre |
| Cloud blocks | [1920×540](https://github.com/opskill/banner-loop/releases/download/v0.2.0/05_cloud_blocks_1920x540.mp4) | 1.56 | 2.17 | -1.2% .. +1.6% | 36 | Pass |
| Cloud blocks | [3840×1080](https://github.com/opskill/banner-loop/releases/download/v0.2.0/05_cloud_blocks_3840x1080.mp4) | 1.71 | 2.21 | -1.2% .. +1.5% | 46 | Pass |
| GPU macro | [1920×540](https://github.com/opskill/banner-loop/releases/download/v0.2.0/06_gpu_macro_1920x540.mp4) | 3.14 | 3.20 | -5.2% .. +8.2% | 9 | Pass |
| GPU macro | [3840×1080](https://github.com/opskill/banner-loop/releases/download/v0.2.0/06_gpu_macro_3840x1080.mp4) | 3.24 | 3.30 | -5.1% .. +8.1% | 9 | Pass |
| Security lattice | [1920×540](https://github.com/opskill/banner-loop/releases/download/v0.2.0/07_security_lattice_1920x540.mp4) | 0.70 | 1.42 | -7.9% .. +7.2% | 193 | centre |
| Security lattice | [3840×1080](https://github.com/opskill/banner-loop/releases/download/v0.2.0/07_security_lattice_3840x1080.mp4) | 0.77 | 1.59 | -8.0% .. +7.3% | 191 | centre |
| Domain grid | [1920×540](https://github.com/opskill/banner-loop/releases/download/v0.2.0/08_domain_grid_1920x540.mp4) | 2.24 | 2.52 | -3.4% .. +7.0% | 174 | centre |
| Domain grid | [3840×1080](https://github.com/opskill/banner-loop/releases/download/v0.2.0/08_domain_grid_3840x1080.mp4) | 2.27 | 2.58 | -3.2% .. +6.9% | 184 | centre |
| Rack close-up | [1920×540](https://github.com/opskill/banner-loop/releases/download/v0.2.0/09_rack_closeup_1920x540.mp4) | 1.28 | 1.63 | -5.0% .. +4.3% | 75 | Pass |
| Rack close-up | [3840×1080](https://github.com/opskill/banner-loop/releases/download/v0.2.0/09_rack_closeup_3840x1080.mp4) | 1.46 | 1.92 | -5.2% .. +4.5% | 81 | Pass |
| Cable trays | [1920×540](https://github.com/opskill/banner-loop/releases/download/v0.2.0/10_cable_trays_1920x540.mp4) | 2.84 | 3.50 | -2.1% .. +2.2% | 185 | centre |
| Cable trays | [3840×1080](https://github.com/opskill/banner-loop/releases/download/v0.2.0/10_cable_trays_3840x1080.mp4) | 3.10 | 3.39 | -2.1% .. +2.2% | 189 | centre |

## Reproduce one check

From the repository root with FFmpeg, Python 3, NumPy and Pillow installed, use a fresh directory for each clip.

```bash
frames=$(mktemp -d)
curl -fL https://github.com/opskill/banner-loop/releases/download/v0.2.0/03_cdn_planet_1920x540.mp4 -o "$frames/clip.mp4"
ffmpeg -v error -i "$frames/clip.mp4" -compression_level 1 "$frames/f_%04d.png"
python3 tools/loopstats.py --check "$frames"
```

The test used FFmpeg build bc991ca048, NumPy 2.4.6 and Pillow 10.2.0. A nonzero exit indicates a failed check or an error. The standard rendering pipeline reports metrics by default. Use `--check` explicitly on a frame directory to enforce the limits.
