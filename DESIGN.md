---
name: Ideyamo
description: A topographic field guide that plots three project routes from a trailhead brief.
colors:
  paper: "#f3ecdc"
  paper-raised: "#f8f4ea"
  ink: "#1c2b24"
  ink-deep: "#102019"
  ink-soft: "#55645a"
  route: "#c14b2c"
  route-deep: "#9e351c"
  route-hover: "#8a2a16"
  route-disabled: "#6b4b41"
  contour: "#84977f"
  rule: "#c9c4b2"
typography:
  display:
    fontFamily: "Barlow Condensed"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.111
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Barlow Condensed"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Barlow Condensed"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.025em"
  body:
    fontFamily: "Source Sans 3"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow Condensed"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.428
    letterSpacing: "0.025em"
spacing:
  "1": "4px"
  "1.5": "6px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "7": "28px"
  "8": "32px"
  "10": "40px"
  "11": "44px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
  "24": "96px"
components:
  button-primary:
    backgroundColor: "{colors.route-deep}"
    textColor: "{colors.paper}"
    padding: "8px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.route-hover}"
    textColor: "{colors.paper}"
    padding: "8px 16px"
    height: "44px"
  button-primary-disabled:
    backgroundColor: "{colors.route-disabled}"
    textColor: "{colors.paper}"
    padding: "8px 16px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink}"
    padding: "8px 16px"
    height: "44px"
  button-ghost:
    textColor: "{colors.ink-soft}"
    padding: "8px 16px"
    height: "44px"
  select-field:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink}"
    padding: "12px 36px 12px 12px"
    height: "48px"
    width: "100%"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "4px 8px"
  contour-field:
    textColor: "{colors.contour}"
    height: "64px"
    width: "100%"
  route-plate:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink}"
    padding: "24px 20px"
    width: "100%"
  waypoint-strip:
    textColor: "{colors.ink}"
    padding: "0px"
    width: "100%"
---

# Design System: Ideyamo

## Overview

**Creative North Star: "The Field Guide Route"**

The built UI is a paper field guide: a three-control trailhead leads to a numbered route plate. Each generated idea is presented as a mapped route rather than a card — a catalog code and route number, a title, objectives and features as Landmarks and Route notes, a kit list, and numbered waypoints for the phased plan. The visual language is topographic: warm cream ground, pine ink text, vermilion route marks, sage contour lines, and hairline rules that read like printed map margin notes.

Density is page-like and uncoated-stock: square edges, 1px rules, uppercase condensed tab headers, and one fixed type scale. There are no shadows, gradients, rounded cards, or decorative raster imagery in the interface; depth comes from two paper tones and rule weight. Motion is limited to one authored route-arrival sequence, a dashed-line drift while a contour is active, an arrow advance while plotting, and short notice entrances; all are disabled under reduced-motion preferences.

The first viewport, as authored in `app/page.tsx`, is a masthead (route glyph, title, catalog `FG` code), three bordered selectors with one Plot routes control, and the trailhead copy; below it sits the fixed-width route index beside the active route plate, with waypoint 01 expanded by default. This document describes that shipped markup and token source, not a visual reading of any screenshot.

**Key Characteristics:**

- Topo cream ground with raised-stock plates and pine ink text.
- Vermilion marks routes, waypoints, focus, selection, and error/offline alerts; sage contours are decorative and `aria-hidden`.
- Square corners, 1px hairline rules, uppercase condensed labels, tabular numerals.
- One fixed type scale, two loaded font families, no shadows.
- Mobile-first grid that becomes a 15rem route index beside the active plate at `lg`.

## Colors

The palette is a four-ink topographic print system: warm paper and pine text, one vermilion route ink, and one sage contour ink.

### Primary

- **Vermilion Route Mark** (#c14b2c): `--route`. Strokes the dashed contour line on a route plate and colors active waypoint outlines and the text selection background.
- **Deep Vermilion** (#9e351c): `--route-deep`. Masthead catalog code, route-number eyebrow, primary Button fill, active waypoint fill, focus ring, error alert background, offline link, and the route glyph stroke.
- **Pressed Vermilion** (#8a2a16): inline literal used only for primary Button hover; darker than Deep Vermilion.
- **Muted Vermilion** (#6b4b41): inline literal used only for the disabled primary Button fill; deliberately low-chroma so it reads as inactive.

### Secondary

- **Sage Contour** (#84977f): `--contour`. The 1px contour paths inside `ContourField` at 40% opacity and the scrollbar thumb; never used for text or interactive affordances.

### Neutral

- **Topo Cream** (#f3ecdc): `--paper`. Global `html` and `body` background, chip fill, secondary Button hover fill, inside SVG waypoint markers, and the browser/manifest theme color.
- **Raised Stock** (#f8f4ea): `--paper-raised`. Route plate, select fields, secondary Button fill, active route index row, and ghost Button hover fill.
- **Pine Ink** (#1c2b24): `--ink`. Default body text, list copy, chip text, and secondary Button text.
- **Deep Pine Ink** (#102019): `--ink-deep`. Masthead title, section headings, and the route plate title.
- **Soft Pine Ink** (#55645a): `--ink-soft`. Labels, summaries, metadata, inactive route rows, chevron, ghost Button text, and empty-state copy.
- **Map Rule** (#c9c4b2): `--rule`. Every 1px hairline: plate top, index rows, section rules, field borders, chip borders, and dashed loading/empty borders.

**The Hairline Rule.** Every divider, field edge, chip edge, and plate top uses 1px solid `--rule`; never substitute a shadow or a heavier stroke.

**The Vermilion Rule.** Vermilion is reserved for route wayfinding, focus/selection, and error/offline alerts; it is not a general decorative fill.

### Browser-surface theming

`app/layout.tsx` sets `themeColor: "#f3ecdc"` and declares the manifest; `public/manifest.webmanifest` repeats `#f3ecdc` for `background_color` and `theme_color`. `appleWebApp` is capable with title Ideyamo and `statusBarStyle: "default"`; both the icon and apple icon point at `/icons/icon-192.png`. `::selection` is `--route` text on `--paper`, the caret is `--route-deep`, and scrollbars are `--contour` on `--paper`. No `prefers-color-scheme` block or dark palette exists in `app/globals.css`.

## Typography

**Display Font:** Barlow Condensed, loaded by `next/font/google` into `--font-display-face` (weights 500, 600, 700).
**Body Font:** Source Sans 3, loaded into `--font-body` (weights 400, 500, 600, 700); also aliased as `--font-sans`.
**Label/Mono Font:** None. Numerals use the `.tabular` utility (`font-variant-numeric: tabular-nums`), not a separate family.

**Character:** Condensed uppercase headings read like printed map labels; the open humanist body face keeps summaries and task lists legible. The two families are the only ones loaded, and every size comes from Tailwind's stock step scale.

### Hierarchy

- **Display** (600, 36px/40px, -0.02em, uppercase): masthead `Ideyamo` and the Off trail page title (`text-4xl`).
- **Headline** (600, 30px/36px, -0.02em): route plate title at `text-3xl`, rising to 36px/40px at `sm`.
- **Title** (600, 20px/28px, 0.025em, uppercase): Trailhead, Route index, Field notes, and Waypoints headings (`text-xl` / `text-lg` for Waypoints).
- **Body** (400, 16px/24px): summaries, feature/objective/task lists, and copy; `.summary-measure` caps summaries at 70ch.
- **Label** (600, 14px/20px, uppercase, 0.025em `tracking-wide` or 0.1em `tracking-widest`): select labels, eyebrows, route numbers, buttons; 12px/16px `text-xs` handles metadata and hints.

The 24px `text-2xl` step exists in Tailwind's theme but is not used in this UI. There are no custom font sizes, fluid clamps, or third families.

**The One Scale Rule.** All text uses the fixed Tailwind steps in use here — 12, 14, 16, 18, 20, 30, and 36px; do not introduce a parallel scale or a fluid clamp.

## Layout

`body` is a min-height flex column. The home `main` is centered at `max-w-6xl` (1152px) with `px-4 sm:px-6 lg:px-8` and `pb-16`; the offline page uses `max-w-3xl`, `py-12`, and vertical centering. The base spacing unit is 4px, with 12/16/20/24/32px as the common gap rhythm. Control heights are fixed: `min-h-11` (44px) for Buttons and `h-12` (48px) for selects; contour heights are 64px in the plate and loading placeholder, 80px in the masthead, and 96px offline.

Breakpoints are Tailwind defaults: `sm` 640px, `md` 768px, `lg` 1024px. The trailhead form is one column on mobile, `sm:grid-cols-3` with a full-width `sm:col-span-3` control area, and at `lg` the Generate control sits in `lg:col-start-3`. Results use `grid gap-6 lg:grid-cols-[15rem_1fr]`: a 240px route index of numbered rows beside the plate. Inside the plate, Landmarks and Route notes split at `md:grid-cols-2`, and Waypoints run `md:grid-cols-3 lg:grid-cols-4`. Route index and history rows share a 12px number and truncated title/meta layout, each bounded by `rule-top`/`rule-bottom`.

### Installed surface

`public/manifest.webmanifest` declares `display: "standalone"`, `start_url` and `scope` of `/`, the topo-cream colors above, and 192/512/maskable PNG icons. `public/sw.js` uses cache `ideyamo-shell-v2` with shell URLs `/`, `/offline`, `/manifest.webmanifest`, and the three icons; navigation requests are network-first with cached path, `/`, or `/offline` fallback; `/_next/static/` and `/icons/` are cache-first; other same-origin GETs are network-first with cache fallback; `/api/` bypasses the worker. `app/offline/page.tsx` provides the Off trail title, a contour field, explanatory copy, and a Back to the guide link; the home page adds a role=status Off trail banner and disables Generate/Save while offline. The last result is restored from `localStorage["ideyamo:last-result"]` after mount with the caption "Showing the last route cached on this device."

### Icon provenance

All shipped rasters live in `public/icons/`. Their generator, inline-SVG source, palette, and world seed (`95191f49`) are recorded in `public/icons/SOURCES.md`; regenerate with `npm run icons` (`scripts/generate-icons.mjs`) rather than editing PNGs.

### Known boundaries

- Field notes are device-local: the newest 20 rows live in `localStorage["ideyamo:field-notes"]`; there is no auth, billing, or collaboration.
- The last generated result and saved field notes both live in this browser; clearing site storage removes them.
- Generation needs `GEMINI_API_KEY`; saving is local and never leaves the browser.
- No dark theme, localization layer, or photographic imagery is present in the UI.

## Elevation & Depth

No elevation vocabulary exists in the built system: `app/globals.css` and the components contain no `box-shadow`, `drop-shadow`, or shadow utility. Depth is tonal layering — cream ground, raised-stock plate and fields, ink text, and 1px rule boundaries — with active states swapping tone (`paper-raised` row, `route-deep` waypoint fill) rather than lifting.

**The Flat Stock Rule.** Surfaces stay flat; state is shown by border and tone changes, never by shadows.

## Shapes

Everything is square. No radius scale is authored; `SelectField` states `rounded-none` explicitly and no other component adds a radius. The recurring geometry is the 1px border in `--rule` (fields, chips, index rows, plate top) or `--route`/`--route-deep` (waypoint numerals), plus the dashed 1px `--rule` border on the loading placeholder and empty history. Inline SVG supplies the route glyph, chevron, arrow, contour paths, and the paper-filled waypoint marker circles; there is no clipping or masking. Controls are 44px/48px high and waypoint numerals are 40px squares.

**The Square Map Rule.** Corners stay square; use hairline borders and inline SVG geometry instead of rounding or decorative shapes.

## Components

All six are exported from `components/ui/index.ts` and consumed by `app/page.tsx`, `app/offline/page.tsx`, or each other. Props below are the actual TypeScript contracts.

### Button

Square primary action with a 44px minimum height, `gap-2`, `px-4 py-2`, `text-sm font-semibold`, and `transition-colors`. Extends `ButtonHTMLAttributes<HTMLButtonElement>` plus `variant?: "primary" | "secondary" | "ghost"` (default `"primary"`; `type` defaults to `"button"`).

- Primary: `bg-route-deep text-paper`, hover `#8a2a16`, disabled `#6b4b41` with paper text.
- Secondary: 1px `--rule` border, `paper-raised` fill, ink text; hover shifts border to `--ink-soft` and fill to `--paper`; disabled text `ink-soft/70`.
- Ghost: ink-soft text; hover shifts to ink text on `paper-raised`; disabled text `ink-soft/70`. Ghost is defined but not used in the current UI.

```tsx
<Button type="submit" disabled={loading || offline} className="w-full lg:w-auto">
  {loading ? "Plotting…" : "Plot routes"}
  <ArrowIcon />
</Button>
<Button variant="secondary" onClick={saveToHistory} disabled={saved || saving || offline}>
  Save to field notes
</Button>
```

### SelectField

A bordered trailhead bearing. Props: `id: string`, `label: string`, `value: string`, `options: readonly string[]`, `onChange: (value: string) => void`. The label is display-font, 14px, uppercase, `tracking-wide`, ink-soft; the `h-12 w-full` select is `appearance-none rounded-none border border-rule bg-paper-raised px-3 pr-9 text-sm text-ink`. Hover changes the border to `--ink-soft`; focus changes it to `--route-deep`. A 12px inline chevron SVG is absolutely positioned at `right-3` and is `aria-hidden`.

```tsx
<SelectField id="field" label="Field" value={field} options={FIELDS} onChange={setField} />
<SelectField id="difficulty" label="Grade" value={difficulty} options={DIFFICULTIES} onChange={setDifficulty} />
```

### Chip

A static kit-list label; `children: React.ReactNode` only, with no interactive props. Square, 1px `--rule` border, `--paper` fill, `px-2 py-1`, `text-xs font-medium text-ink`.

```tsx
{idea.techStack.map((item) => <Chip key={item}>{item}</Chip>)}
```

### ContourField

Decorative `aria-hidden` SVG map texture. Props: `difficulty: string`, `animated?: boolean` (default `false`), `className?: string` (default `""`). `Beginner` draws 3 contour lines, `Advanced` draws 7, anything else draws 5; contours are 1px `text-contour` at 40% opacity. A dashed vermilion route path (`strokeWidth 1.5`, `strokeDasharray "5 7"`) uses `var(--route)` and gains the `route-dash` class only when `animated`.

```tsx
<ContourField difficulty={difficulty} className="h-20 w-full" />
<ContourField difficulty={difficulty} animated className="h-16 w-full" />
```

### WaypointStrip

The numbered stage list that carries the route metaphor. Props: `plan: ProjectIdea["plan"]` (`{ phase: string; tasks: string[] }[]`) and `runKey: string`. Local state opens index 0 initially; each header button toggles its own panel with `aria-expanded` and `aria-controls="waypoint-${runKey}-${index}"`. The 40px numeral is tabular: expanded uses `border-route-deep bg-route-deep text-paper`, collapsed uses `border-route bg-paper text-route-deep`; collapsed rows preview the first task. Cards are `gap-4 md:grid-cols-3 lg:grid-cols-4` and carry the staggered entrance class.

```tsx
<WaypointStrip
  plan={idea.plan}
  runKey={`${runKey}-${active}`}
/>
```

### RoutePlate

The active route sheet. Props: `idea: ProjectIdea`, `number: number`, `code: string`, `difficulty: string`, `runKey: string`. It renders the `Route NN · code` eyebrow, difficulty meta, animated contour, title and summary, Landmarks from `objectives`, Route notes from `features`, Kit list Chips from `techStack`, and a `WaypointStrip` from `plan`. Surface is `paper-raised` with a `--rule` top border, `px-5 py-6 sm:px-7`, and an 8-unit vertical gap.

```tsx
<RoutePlate
  idea={current}
  number={active + 1}
  code={currentCode}
  difficulty={difficulty}
  runKey={runKey}
/>
```

### State vocabulary

- **Hover:** `transition-colors` on Buttons, selects, route index rows, history rows, and the offline link; primary darkens, secondary/ghost shift tone, selects change border to `--ink-soft`, rows fill `--paper-raised`.
- **Focus:** global `:focus-visible` is `outline: 2px solid var(--route-deep)` with `outline-offset: 3px`; selects additionally set `border-color: var(--route-deep)` on focus.
- **Disabled:** Button-only. Primary fills `#6b4b41` with paper text; secondary/ghost drop text to `ink-soft/70`; all use `cursor-not-allowed`. Generate is disabled while loading or offline; Save is disabled while saving, already saved, or offline.
- **Loading:** Generate reads "Plotting…" and Save reads "Saving…". With no result yet, a dashed `--rule` placeholder holds an animated contour and "Plotting routes…".
- **Error:** `role="alert"` band, `bg-route-deep text-paper`; message plus hint — 400 uses "Check the trailhead settings and try again.", other failures "Try again shortly."; save failures say "Could not save to field notes. Check your connection and try again."
- **Empty:** no result section before generation; empty Field notes uses a dashed `--rule` panel: "No saved routes yet. Plot a route above, then choose “Save to field notes”."
- **Offline:** `useOffline()` tracks `online`/`offline` via `useSyncExternalStore`; a `role="status"` ink band says "Off trail — generation is unavailable. Your cached route is still here.", Generate/Save disable, and `/offline` offers the return link.

### Motion and reduced motion

`app/globals.css` authors five keyframes around the route-arrival moment. `route-plate-in` runs 340ms `cubic-bezier(0.16, 1, 0.3, 1) both` from opacity 0 / `translateY(12px)` / `clip-path: inset(0 0 18% 0)` to the settled plate; `RoutePlate` is keyed by `runKey`, so generation, route-index changes, and field-note loads replay it. `waypoint-in` runs 260ms with the same curve from opacity 0 / `translateY(8px) scale(0.92)`, staggered by `index * 70ms` on each waypoint card. `route-dash` runs 900ms linear infinite to `stroke-dashoffset: -24` whenever `ContourField` receives `animated`, including the loading placeholder and active plate. `route-arrow` advances 4px on a 700ms ease-in-out loop only while plotting. `notice-in` settles offline and error bands over 180ms. The `prefers-reduced-motion: reduce` media query sets `animation: none` on all five classes; interactive color changes use `transition-colors` only.

## Do's and Don'ts

### Do:

- **Do** keep the 1px `--rule` hairline on fields, chips, rows, and plate tops.
- **Do** keep catalog, route, and waypoint numerals in `.tabular` display type.
- **Do** keep the fixed Tailwind type steps and the two loaded families; summaries stay within 70ch.
- **Do** preserve the global 2px `--route-deep` focus ring at 3px offset.
- **Do** honor `prefers-reduced-motion: reduce` for all five authored keyframes.

### Don't:

- **Don't** introduce shadows, gradients, rounded cards, or a third font family.
- **Don't** use vermilion as general decoration; reserve it for route marks, states, focus, and alerts.
- **Don't** replace the square 1px geometry with colored panels or heavier strokes.
- **Don't** add accounts, sync, or server-side history; field notes are deliberately device-local.
- **Don't** claim cross-device persistence or sharing for cached results and field notes.
