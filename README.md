# Wyze Bundle Builder

A 4-step bundle builder with a live review panel, built from the Figma file.

Next.js 16 (App Router), React 19, TypeScript, Tailwind v4.

## Running it

You'll need Node 20.9 or newer, which Next 16 requires.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. There's nothing to configure, no env vars and no services.

```bash
npm run build && npm start   # production build
npm run lint                 # note: Next 16 dropped `next lint`, so this is plain eslint
```

## How the state works

This is the part worth reading, because the variant requirement drove the whole design.

Everything lives in one quantity map, keyed by variant rather than by product:

```ts
selections:    { "wyze-cam-pan-v3:white": 2, "wyze-cam-pan-v3:black": 3 }
activeVariant: { "wyze-cam-pan-v3": "white" }
```

Once the key includes the colour, most of the tricky requirements stop being special cases. Each colour has its own count because each colour is its own key. The card's stepper only ever reads and writes `activeVariant[productId]`, so picking Black shows Black's count and leaves White's alone. The review panel just lists every key with a quantity above zero, which is why White ×2 stays on the right after you switch the card to Black. Products without colours get a `default` variant so there's only one code path instead of two.

The two steppers (card and review panel) aren't kept in sync. They're the same state read twice, both dispatching the same `setQty`, so there's no syncing code that can drift.

State is a `useReducer` plus context in `components/bundle/BundleProvider.tsx`. All the money logic is pure functions over `(catalog, selections)` in `lib/bundle/pricing.ts`, so totals are always derived and never stored.

## Data

Everything renders from `data/catalog.json`. There's no per-product markup anywhere. Products without a badge or without colours just leave those keys out, and the components check whether they exist.

The `seed` block is what makes the page load looking like the design, including the sensors, the MicroSD card and the plan that the cameras step gives you no way to add.

I did the optional backend too, since it was a route handler and about ten lines:

```bash
curl http://localhost:3000/api/catalog
```

The page itself reads the catalog server-side through `lib/bundle/catalog.ts` instead of fetching its own URL. The route is there so the data is reachable as an API, not to put a network hop in the middle of rendering.

## Persistence

"Save my system for later" writes `{version, selections, activeVariant, openStepId}` to localStorage, and it gets restored on mount inside an effect rather than during render. That bit matters: the server renders the seeded state, so reading localStorage while rendering would make the first client render disagree with it and throw a hydration error. The `version` field lets me throw away an old or hand-edited payload instead of crashing on it. Saving is explicit, so if you never click the link you still get the designed seed.

## Fidelity

I duplicated the Figma file to my own drafts so I could read it properly through the MCP server. The colours, radii, spacing and type scale come from the file itself rather than my guesses at a screenshot, and every product image, swatch and icon is exported from it.

I checked the rendered page against the design at 1440 rather than trusting my eyes: builder 768 at x=122, review panel 399 at x=919, 29px gutter, cards 361.5 wide, images 101×137, panels `#edf4ff` at 8px and 10px radius, selected border `rgba(78,47,210,0.7)` at 2px. Those all match.

On responsive, the two columns only switch on at 1280. The review panel is a fixed 399 wide, so two columns need 399 plus the 29 gutter plus enough room for two cards, and turning them on any earlier just squeezes the builder until the cards fall apart. (I had this wrong at first and had it switching at 1024, which looked bad anywhere from about 1024 to 1280.) Below 1280 the review panel drops under the builder like Frame 1736 shows, cards go two-up from 768, and stack below that.

The builder column caps at 768 and the whole 1196-wide group centres itself. That gets 1440 exactly right and lets 1280–1440 give width back gradually instead of overshooting and then snapping. I swept every width from 360 to 1600 checking for overflow and squashed cards rather than spot-checking a few.

## Decisions and tradeoffs

**Gilroy isn't in here.** The design calls for Gilroy SemiBold/Medium/Regular, which is a paid font, so I can't ship it. I went with Outfit, which is the closest free match: same geometric build and the same single-storey "a" that gives Gilroy its character (most of the usual suggestions, Figtree and Montserrat included, have a double-storey "a" and read noticeably wrong because of it). Outfit runs a touch heavier at 600 and has no true italic, so the one italic link gets a synthesised slant. If you have the real Gilroy files, drop them in and switch `next/font/google` to `next/font/local` in `app/layout.tsx`. Everything reads the `--font-gilroy` variable, so nothing else changes. The Checkout button asks for TT Norms Pro, also commercial, and gets the same treatment.

**The design's prices contradict each other.** This one took a while to spot. Pan v3's card says $39.98 → $34.98, but the review panel prices it at $57.98 → $47.98 for 2, which works out to $28.99 → $23.99 each. Every other line multiplies cleanly (2 × $20.98 = $41.96, 2 × $29.99 = $59.98), so it's just Pan v3. Both numbers can't be right.

I went with $28.99 → $23.99, which reproduces the review lines, the $238.81 → $187.89 total and the $50.92 saving exactly. The price is that Pan v3's card shows $28.99 → $23.99 instead of what the design has, and its "Save 12%" badge is really 17% (badge text comes from the JSON, and I left it as the design has it). Going the other way and trusting the card would have put $209.87 in the biggest number on the page instead of $187.89, which felt like the worse thing to get wrong. Happy to flip it if you'd rather.

If it helps: $177.90 of hardware plus the $9.99 first month is $187.89, and the compare-at prices add up to $238.81 once you include the hub's $29.92 and the plan's $12.99.

**The financing line is calibrated, not calculated.** "as low as $19.19/mo" doesn't come out of $187.89 on any sensible term (12 × $19.19 is $230.28, which matches nothing else on the page). Rather than hardcode the string I put a `financing.monthlyFactor` in the JSON, tuned so the seeded state shows exactly $19.19 and the number still moves with the total. If it's meant to be a real lender's APR that's a one-line change.

**Colour labels only show up when they're needed.** The design's review panel says "Wyze Cam Pan v3" with no colour, so that's what you get. Add a second colour of the same product and both lines become "(White)" and "(Black)", because otherwise they'd be two identical-looking rows.

**Steps 2 to 4 were never designed open.** The Figma only shows step 1 expanded, so those steps render through the same card component from the same data. I didn't invent extra products to pad them out, which is why they're short. The catalog only has what the design implies: the plan, the two sensors, the MicroSD card. Adding more is a JSON edit.

**"N selected" counts distinct products,** not total quantity and not colours, per the brief. The design is a bit inconsistent here too. The mobile frame shows counts on the collapsed steps and the desktop frame doesn't, so I followed the brief and only show it on the open step.

**Step 1's "STEP 1 OF 4" is 12px and steps 2 to 4 are 10px.** I'm fairly sure that's a slip in the file, but it's what it says, so I matched it.

Checkout is just a confirmation, as the brief said it could be.

## Where things live

```
app/
  layout.tsx            fonts, metadata
  page.tsx              server component, reads the catalog
  globals.css           Tailwind v4 @theme, design tokens live here
  api/catalog/route.ts  serves the catalog as JSON
data/catalog.json       the data source
lib/bundle/
  types.ts              Catalog/Product/Variant, selection-key helpers
  reducer.ts            setQty, selectVariant, toggleStep, restore
  pricing.ts            lines, groups, totals, savings, financing
  storage.ts            localStorage read/write and validation
  catalog.ts            server-side catalog access
components/bundle/
  BundleBuilder.tsx     the two-column shell
  BundleProvider.tsx    reducer + context, restore on mount
  StepAccordion.tsx     step header, counter, cards, Next button
  ProductCard.tsx       badge, colours, stepper, price
  ReviewPanel.tsx       groups, shipping, totals, savings, checkout
  ReviewLine.tsx        one row (the plan row is laid out differently)
  QtyStepper.tsx        shared between cards and review rows
  PriceTag.tsx          shared; cards strike through in red, review in grey
  VariantChips.tsx      colour selection
```

## What I didn't do

There are no automated tests. I drove the real page in a browser to check the things that matter (colours keeping separate counts, the two steppers moving together, save then reload, the counters, and the layout across widths), but `pricing.ts` is pure and the arithmetic is where the subtlety is, so a handful of unit tests over it would be the obvious next step.

The brief said not to worry about the selected state on the colour chips, but the design specifies a green outline for it, so it's in there.
