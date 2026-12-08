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
