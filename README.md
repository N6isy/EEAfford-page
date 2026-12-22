# EEAfford Project Page (`github.io`)

Minimal static GitHub Pages site for **EEAfford: A Benchmark for Multi-End-Effector 3D Affordance Grounding** (AAAI 2027, Accepted · Camera-Ready).

## Contents

```text
eeafford-page/
├── .nojekyll
├── index.html
├── styles.css
├── script.js
└── assets/
    ├── EEAfford_AAAI2027.pdf # Camera-ready paper PDF
    ├── demo_pointclouds.js   # Subsampled train/val examples (visualization only)
    └── figures/              # Original PDF figures rendered from AAAI27 paper sources
        ├── fig1_comparison.png
        ├── fig2_pipeline.png
        ├── fig3_statistics.png
        ├── fig4_eecf_net.png
        └── fig5_qualitative.png
```

## Local Preview

```bash
cd '/media/liuzeqi/ZhuoQing`s/eeafford-page'
python3 -m http.server 8080
# Open http://localhost:8080
```

## Deploy to GitHub Pages

Push this directory to a public repository (e.g. `N6isy/EEAfford-page`) or the `gh-pages` branch of `N6isy/EEAfford`, then enable **Settings → Pages → Deploy from a branch**.

To activate the **Paper** button, place your finalized PDF at `assets/EEAfford_AAAI2027.pdf` and update the `#top` button in `index.html` to an `<a href="assets/EEAfford_AAAI2027.pdf">`.
