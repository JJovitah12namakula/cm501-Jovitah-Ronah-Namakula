# EPA 2 Test Protocol: Campus Café

Pages tested: `menu.html`, `contact.html` (with `before.css`, `form.js`).
Before = the unchanged starter kit (first commit). After = the final commit.

> Sections marked **[TO DO]** need results from my own testing. They are left empty on purpose and must not be submitted blank.

## C1 Issue list (before → after)

| # | Page | Problem (before) | WCAG SC | Fix |
|---|------|------------------|---------|-----|
| 1 | both | No `lang` on `<html>`, no doctype | 3.1.1 | `<!DOCTYPE html>` and `<html lang="en">` |
| 2 | both | Title "Home" on both pages | 2.4.2 | "Menu – Campus Café", "Contact – Campus Café" |
| 3 | both | No viewport or meta description | 1.4.4 (reflow basis) | Added both `<meta>` tags |
| 4 | both | No landmarks, no `<main>`; everything is `<div>` | 1.3.1, 2.4.1 | `header`, `nav`, `main`, `footer` |
| 5 | both | No skip link | 2.4.1 | "Skip to main content" link, visible on focus |
| 6 | both | Navigation = `<div onclick>`: not focusable, not announced as links | 2.1.1, 4.1.2 | `nav` with `ul` of real `<a href>`; `aria-current="page"` |
| 7 | both | `* { outline: none !important }`: focus invisible | 2.4.7 | Removed; `:focus-visible` ring (6.6:1 on white, 10.4:1 on the dark header/footer) |
| 8 | both | Low contrast: body `#b3b3b3` on white, headings `#d9c6b4`, prices `#d6d6d6`, nav/logo/footer on dark brown, placeholders `#ddd` | 1.4.3 | New palette; each ratio documented in `before.css` (all ≥ 7:1) |
| 9 | both | Font weight 200 at 13 px | 1.4.3, 1.4.4 | Weight 400, `1rem` |
| 10 | menu | Heading jump h1 → h4; headings used only as styling | 1.3.1, 2.4.6 | h1 → h2 (Today's special, Coffee, Tea & more, Food) |
| 11 | menu | Layout `<table>` with `<td>` columns | 1.3.1 | Sections in a CSS grid |
| 12 | menu | Items are `<div><b>` + `<font>` + `<br>`; prices only coloured text | 1.3.1, 1.4.1 | `ul`/`li`; name, price and description as text; no `<font>` |
| 13 | menu | `special.jpg` and `latte.jpg` without `alt` | 1.1.1 | Special given as text in `figcaption`, image `alt=""`; latte photo is decorative: `alt=""` |
| 14 | menu | "Today's special" exists only inside an image | 1.1.1, 1.4.5 | Text version added (**content still to be filled in**) |
| 15 | both | Social icons: links to `#` with no accessible name | 2.4.4, 4.1.2 | Real URLs, `aria-label` "Campus Café on Facebook/Instagram", SVG `aria-hidden` |
| 16 | contact | Inputs have only a placeholder, no `<label>` | 1.3.1, 3.3.2, 4.1.2 | `<label for>` on every field, plus hints via `aria-describedby` |
| 17 | contact | All inputs `type="text"`, no `autocomplete` | 1.3.5 | `email`, `tel`, `date`; `autocomplete` name/email/tel/bday |
| 18 | contact | No required fields, no error messages | 3.3.1, 3.3.3 | `required`, error summary + per-field messages (`form.js`), `aria-invalid` |
| 19 | contact | "Send" is `<div onclick>` | 2.1.1, 4.1.2 | `<button type="submit">` |
| 20 | contact | Address as plain text, no tel/mailto | 2.4.4 | `<address>` with `tel:` and `mailto:` links |
| 21 | contact | Map `<iframe>` without title, loads Google at page load | 4.1.2, privacy | Removed; link to OpenStreetMap that loads only on click |
| 22 | contact | `contact.png` without `alt` | 1.1.1 | `alt=""` (decorative) |
| 23 | contact | Form uses `method="get"` for personal data | privacy | `method="post"` |

## C2 Automated tests

| Tool | Before | After |
|------|--------|-------|
| W3C Nu HTML Checker (vnu 26.11.28, run locally) | menu: 14 errors; contact: 2 errors | menu: 0 errors; contact: 0 errors (CSS also 0) |
| axe-core 4.14.1 (via Playwright; WCAG 2.0/2.1/2.2 A+AA and best-practice rules) | menu: 7 rules failed (46 elements); contact: 7 rules failed (21 elements) | 0 violations on both pages |
| Lighthouse accessibility score | **[TO DO]** | **[TO DO]** |
| WAVE | **[TO DO]** | **[TO DO]** |

Notes: the axe "before" failures were colour-contrast (38 + 8 elements), missing `lang`, missing image `alt`, missing `<main>`, empty links, heading order, content outside landmarks, and the untitled iframe. The tests ran with stand-in images because `img/` was not part of my copy.

## C3 Manual tests

- **Keyboard walkthrough, both pages:** **[TO DO]** (Tab through skip link, logo, nav, content, footer icons; on contact also the form, submit with empty fields, fix errors). I checked with a script that the tab order on `menu.html` is skip link → logo → Menu → Contact → Facebook → Instagram, and that submitting an empty form moves focus to the error summary. This does not replace my own run-through.
- **Screen reader:** **[TO DO]** (which one, which tasks, result: e.g. find the price of the Flat White; subscribe with a wrong email).
- **Zoom 200 %:** **[TO DO]** (the 1100 px layout is fixed on purpose; note what happens: horizontal scrolling is expected, nothing should be cut off or overlap).

## C4 Peer test (Session 4)

**[TO DO]** Who tested, with what, what they found, what I changed afterwards.

## C5 Limits of automated tools

Automated tools check whether an attribute exists, not whether it is a good one. axe is happy with `alt=""`, but only a person can decide that the latte photo really is decorative and that the special is fully available as text. Tools also cannot judge whether an error message such as "Enter an email address in the format name@example.com" helps, or what the page sounds like in a screen reader. On my pages the clearest example is the focus ring and the contrast on the dark header: a tool measures the colours, but only a keyboard test shows that focus is never hidden or lost.

## AI use

**[TO DO: confirm and reword in your own words.]** I used Claude (an AI assistant) to draft the repaired HTML, CSS and `form.js` and to run the automated checks, and I then read through every change so that I can explain it.
