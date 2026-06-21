# IMAGE-NOTES — portofish (مطعم بحري راقٍ / Seafood)

## Kept (6) → assets/img/
- **hero.jpg** ← r-7 — chilled seafood tower on ice (lobster, prawns, fish). Strongest, most premium, on-brand for a fine seafood house. **HERO.**
- g1.jpg ← r-2 — grilled fish platter with lime/salad.
- g2.jpg ← r-5 — table spread (mezze, breads, salads).
- g3.jpg ← r-6 — indoor/terrace dining with city view.
- g4.jpg ← r-8 — dining room (3D-panel wall, blue/marble palette).
- g5.jpg ← r-1 — illuminated storefront «بورتوفيش للمأكولات البحرية».

## Excluded
- r-3 — storefront shot dominated by a parked car / street view (looks like Maps streetview, weak).
- r-4 — Arabic text "welcome/congratulations" sign board (not food/space).

## Processing
- Smart-crop via `ImageOps.fit` (centered, no distortion): hero 16:9 (1600×900); gallery 4:3 (1200×900).
- Grade (consistent across set): `autocontrast(cutoff=0.4)`, brightness ×1.03, contrast ×1.06, color ×1.12, sharpness ×1.18, `UnsharpMask(1.4, 72, 2)`.
- Export: progressive JPEG q88, long edge ≤1600. Raw originals preserved in img_raw/.
