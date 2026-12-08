# Build Saudi design system

## Purpose

A Saudi contractor should be able to identify a trade, specify the items and quantities, and contact Build with the delivery location. Existing customers enter through tracking. Supplier registration has its own form and completion flow.

## Foundations

| Role | Implementation | Use |
| --- | --- | --- |
| Brand ink | `--color-ink` | Headings, primary actions, quantity schedule |
| Brand accent | `--color-accent` | Tracking action, schedule edge, selected state |
| Paper | `--sheet-stock` | Catalogue, quote desk and registration workspace |
| Rules and secondary text | `--sheet-rule`, `--color-muted` | Row boundaries and supporting information |
| Spacing | `--sheet-gap`, `--sheet-section` | Responsive column gaps and space between tasks |
| Control corners | `--sheet-corner` | Shared navigation and form surfaces |

Use the locally hosted Vazirmatn variable family in both languages. The home headline scales with the viewport. Body paragraphs in the introduction use a 45-character measure and generous line height. Legal articles allow up to 75 characters per line. Directional icons and logical spacing follow the locale. File names, email addresses and identifiers keep their natural reading direction.

## Compositions

- **Materials directory** pairs the request action with an illustrative bill of quantities. Two ruled columns become one list on mobile. Each trade carries its identifier into the quote desk.
- **Quote desk** presents the selected trade, a short list of required details and the WhatsApp handoff. Only the catalogue’s known trade identifiers influence the message.
- **Tracking** pairs the lookup field with instructions and presents one request at a time. Loading, an unsuccessful lookup and a confirmed status each have a distinct view.
- **Supplier intake** places instructions beside the form on large screens and above it on smaller screens. Conditional fields appear when relevant. Supplier and carrier completion pages handle invitation, draft and completion states.
- **Reference pages** share persistent document navigation on desktop. On smaller screens the links wrap in document order. About introduces the service, warranty explains item-specific coverage, and legal text retains its established wording.
- **Brand assets** use the supplied bilingual logos and manufacturer marks. The brand directory presents each manufacturer once with an accessible name and an availability note.

## Interaction

The keyboard skip link reaches page content. The materials menu supports Escape and outside dismissal. Native disclosure controls handle FAQs. Links navigate, buttons submit or change a state, and validation stays beside the affected field. Reduced-motion users can read and operate every task without waiting for an entrance animation. Footer navigation includes an in-flow return link.

Implementation lives in the shared stylesheet, form components, navigation and page sections. [Styles](app/globals.css) · [Forms](components/forms) · [Sections](components/sections)

## Procurement and recovery patterns

Both language versions use a worked quantity schedule to explain what a buyer can send. Show item, specification and quantity in aligned columns. Identify the document as an example. The adjacent catalogue shortcut lets experienced buyers bypass it on narrow screens. Keep brand marks at their intrinsic proportions and retain the availability qualifier.

Use the existing ink for headings, muted text on stock or white for instructions, and the accent for action and selection. Onboarding recovery uses one reading column, a rule, a heading, the specific error and a named next action. Reserve boxed surfaces for a form or document that users need to distinguish. The supplier introduction and input columns share their width rules across languages. For progressive forms, expose submission only once the relevant section is available and explain verification locally.

---

# Design system v2 (phase 1, December 2026)

Showcase: `/styleguide` and `/ar/styleguide` (noindex). Tokens: `--ds-*` in `app/globals.css`, mirrored in `tailwind.config.ts` under `ds`. Components: `components/ds/` with styles in `app/styles/ds.css`. Pages adopt it in phase 2; until then the legacy tokens above stay in force.

## Type
Three faces, one job each, exposed by `fontVariables` in `lib/fonts.ts`:
- **Display**: IBM Plex Sans Arabic 600/700 (`--font-display`), headings, buttons, labels.
- **Body**: Vazirmatn (`--font-body`), paragraphs and tables.
- **Figures**: IBM Plex Mono, Latin-1 subset (`--font-mono`), tabular figures for quantities, sizes and prices. Wrap with `<Num>` or `withNums(text)`. Figures are LTR-isolated so `60×120` never reorders in Arabic; digits are Western in both languages.

Scale: display `clamp(40px,6vw,72px)`/700/1.15 · h1 `clamp(34px,4.6vw,56px)`/700/1.2 · h2 `clamp(26px,3.2vw,40px)`/700/1.25 · h3 22/600/1.35 · body-lg 18/1.7 · body 16/1.75 · label 13/600. Letter-spacing applies to Latin only (`:lang(en)`); tracking breaks Arabic joining.

## Colour
Greens 900 `#00251F`, 800 `#003932` (brand), 600 `#0F6F5C` (labels/links on light), 300 `#7CC7B1` (labels/links on dark). Cream `#F6F4EB`, white. Warm neutrals from cream: 200 `#E4E0D3` (rules), 500 `#A39D8C` (decorative, never text), 700 `#6B6556` (secondary text). Muted body `#536760`. Accent, safety amber `#E3A72F` (fills, text on dark) and `#8F5A0F` (as text on light). Amber is rare: the in-stock chip and at most one key figure per view.

## Surfaces and rhythm
Every section is cream, white or dark green, and never three in a row on the same surface (`lib/ds/surface-rhythm.ts`, tested). Blueprint grid (`blueprint` prop) only in the hero and the supply process. Category cards sit on white (hover turns them cream).

## Spacing
8px grid. Section padding 120px desktop / 72px mobile. Heading → text 16px; text → action 32px. Paragraphs max 65ch. Container 1200px; gutters 24px mobile, 40px from 768px.

## Components
Primary and secondary buttons (56px, 12px radius, 600; hover darkens and lifts 1px; invert on dark). Category card (16px radius, custom line icon, real spec line, moving arrow). Chip (in stock / made to order). Quantity table (dark header row, mono tabular figures, faint alternate rows, horizontal scroll on narrow screens). FAQ (rotating chevron, 200ms height slide via `grid-template-rows`, collapsed panels `inert`). Photo slot (4:3, `next/image` blur). Icons: 8 category glyphs plus arrow, chevron and check, 24px, 1.5px stroke, drawn for Build. Shot list: `docs/design-system/PHOTO-SHOTLIST.md`.
