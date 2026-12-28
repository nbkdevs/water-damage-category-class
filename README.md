# Water Damage Category & Class Calculator

Classify residential water losses into IICRC S500-style Water Contamination Category (1 Clean, 2 Gray, 3 Black) and Evaporation Loss Class (1–4). Factors in water source, standing-water duration (category escalation past 48 hours), wet surface percentage, and bound-water materials such as crawl space soil, subflooring, or hardwood.

For local emergency extraction and monitored drying, visit [water damage restoration Lake Stevens](https://waterdamagelakestevens.com/).

> **Disclaimer:** General educational classification estimates based on IICRC S500-style definitions and EPA 24–48 hour mold guidance. Not a substitute for an on-site professional inspection. Makes no health or insurance coverage guarantees.

## Try it in your browser

Open `web/index.html` in any browser. No install and no sign-up; everything runs locally. Answer a few questions about the water source, standing time, wet area, wicking height and soaked dense materials to get the contamination category, evaporation class, PPE and next steps. It uses the same calculation logic as the npm and PyPI packages (`web/calc.js`).

## Packages & Mirrors

- **npm:** `water-damage-category-class`
- **PyPI:** `water-damage-category-class`
- **GitLab Mirror:** `https://gitlab.com/nbkdevs/water-damage-category-class`
- **Product Hunt & Peerlist:** Listed under Water Damage Category & Class Calculator

## Related Tools for Lake Stevens Homeowners

- [Crawl Space Moisture Checker](https://github.com/nbkdevs/crawlspace-moisture-checker)
- [Flood Water Volume & Extraction Calculator](https://github.com/nbkdevs/flood-extraction-calculator)
- [Pipe Freeze Risk Calculator](https://github.com/nbkdevs/pipe-freeze-risk)
- [Sewage Cleanup Safety Assistant](https://github.com/nbkdevs/sewage-cleanup-assistant)

## Quick Start

```bash
npx water-damage-category-class --source lake_creek_rain --hours 18 --wet-pct 45 --bound-materials subfloor,crawlspace_soil
```

## License

MIT
