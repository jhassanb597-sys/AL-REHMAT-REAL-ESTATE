# Image Assignment Table

All property/project cards across `site/index.html`, `site/for-sale.html`, `site/for-rent.html`, and `site/js/main.js` now use unique local images from `site/assets/images/gohar-*`.

| Card / Property ID | Image Filename | Project / Alt Text |
|---|---|---|
| main.js #1 | `gohar-green-city.jpg` | KN Gohar Green City |
| main.js #2 | `gohar-complex.jpg` | Gohar Complex |
| main.js #3 | `gohar-green-corner.jpg` | Gohar Green Corner |
| main.js #4 | `gohar-green-city-1.png` | KN Gohar Green City |
| main.js #5 | `gohar-complex-1.jpg` | Gohar Complex |
| main.js #6 | `gohar-green-corner-1.jpg` | Gohar Green Corner |
| main.js #7 | `gohar-green-city-2.jpg` | KN Gohar Green City |
| main.js #8 | `gohar-complex-2.webp` | Gohar Complex |
| main.js #9 | `gohar-green-corner-2.webp` | Gohar Green Corner |
| index.html hero #1 (quick-id 1) | `gohar-green-city.jpg` | KN Gohar Green City |
| index.html hero #2 (quick-id 2) | `gohar-complex.jpg` | Gohar Complex |
| index.html hero #3 (quick-id 3) | `gohar-green-corner.jpg` | Gohar Green Corner |
| index.html CTA banner | `gohar-green-city-3.webp` | KN Gohar Green City |
| for-sale.html CTA banner | `gohar-green-city-1.png` | KN Gohar Green City |
| for-rent.html CTA banner | `gohar-green-corner-1.jpg` | Gohar Green Corner |

## Summary

- **10 unique gohar-* images** are used across all 15 cards (repetition is unavoidable since 15 > 10, permitted by the task)
- Each card's alt text accurately matches one of the three projects: KN Gohar Green City, Gohar Complex, or Gohar Green Corner
- Property IDs 7 and 8 in main.js were updated to use unique variant images (previously duplicated IDs 1 and 2)
- All 4 properties that previously used external Unsplash URLs now use local gohar images
- All `onerror` fallback behaviors (`assets/images/property-{id}.svg`, `assets/images/hero.svg`) remain intact
- No layout CSS or unrelated logic was changed