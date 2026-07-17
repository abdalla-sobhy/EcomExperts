# Wyze Bundle Builder

A 4-step bundle builder with a live review panel, built from the Figma file.
Next.js 16 (App Router), React 19, TypeScript, Tailwind v4.

## Running it

Needs Node 20.9+ (Next 16's requirement).

```bash
npm install
npm run dev        # http://localhost:3000
```

Nothing to configure, no env vars, no services. `npm run build && npm start` for a production build.

## The one idea worth knowing

Everything is one quantity map, keyed by variant rather than by product:

```ts
selections: { "wyze-cam-pan-v3:white": 2, "wyze-cam-pan-v3:black": 3 }
```

Once the colour is in the key, the fiddly variant requirement mostly solves itself. Each colour keeps its own count, the card's stepper only touches the active colour, and the review panel just lists every key above zero, which is why White ×2 stays on the right after you switch the card to Black. The two steppers aren't "kept in sync"; they're the same state read twice.

State is a `useReducer` + context; all the money logic is pure functions in `lib/bundle/pricing.ts`. Everything renders from `data/catalog.json` (no hardcoded product markup), seeded to match the design on load.

**Bonus:** that JSON is also served from a route handler, `curl http://localhost:3000/api/catalog`.

**Persistence:** "Save my system for later" writes to localStorage and restores on mount. Save, reload, it's all there.

## Decisions & tradeoffs

- **Gilroy is swapped for Outfit.** Gilroy is a paid font I can't ship; Outfit is the closest free match with the same single-storey "a" (Figtree, which I tried first, has the wrong one). Drop the real files in and switch to `next/font/local`, everything reads the `--font-gilroy` variable.
- **The design's Pan v3 price contradicts itself.** The card says $34.98 but the review panel prices it at $47.98 for two, i.e. $23.99 each. Only one can be right, and I picked the one that makes the big total ($187.89) and the savings ($50.92) match the design exactly. Trade-off: the Pan v3 card shows $23.99, and its "Save 12%" badge is really ~17%. Easy to flip if you'd rather trust the card.
- **The financing line is calibrated, not derived.** "$19.19/mo" doesn't divide out of the total on any clean term, so it's a `monthlyFactor` in the JSON, tuned to hit $19.19 and still track the total. One line to change if there's a real formula.
- **Steps 2–4 are short by design.** The Figma only shows step 1 open, so I only put in the products it actually implies rather than inventing filler.

## Notes

Everything in the brief is done. I verified it by driving the real page — variant counts, stepper sync, save/reload, responsive from 360–1600 — rather than by eye. There are no automated tests (they weren't part of the brief); if I took it further, a few unit tests over `pricing.ts` would be the natural next step, since it's pure and it's where the arithmetic subtlety lives.
