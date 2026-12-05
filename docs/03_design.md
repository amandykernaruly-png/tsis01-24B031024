# Design

## Sitemap and wireframes

- Sitemap: `docs/diagrams/sitemap.mmd`
- Desktop wireframe: `docs/diagrams/wireframe_desktop.svg`
- Mobile wireframe: `docs/diagrams/wireframe_mobile.svg`

## UML diagrams

- Sequence diagram (visitor switches language): `docs/diagrams/sequence_language_switch.mmd`
- Component diagram: `docs/diagrams/component.puml`

All diagrams are editable text or SVG sources.

## Architecture and page structure

A static website with three files and no server code:

- `index.html` holds the structure: skip link, header with navigation and language buttons, 8 `<section data-section="...">` blocks, footer.
- `style.css` holds the look: colours as CSS variables, light and dark theme, responsive layout, reduced-motion support.
- `app.js` holds all texts in a dictionary `T` (kk, ru, en) and the function `setLang()`.

Content (texts) is separated from presentation (CSS) and structure (HTML).

## Navigation

A header with anchor links to all sections stays at the top while scrolling. The links wrap on small screens, so there is no horizontal scrolling. A "skip to content" link helps keyboard users.

## Language switching

Three buttons `data-testid="lang-kk"`, `lang-ru`, `lang-en`. A click calls `setLang(lang)`, which sets `<html lang>`, the page title, the meta description, and the text of every element with `data-i18n`, then marks the active button with `aria-pressed`. The page stays on the same scroll position, so the visitor does not get lost. The default language is Russian.

## Storage

The chosen language is saved in `localStorage` (key `lang`), inside try/catch so the site still works if storage is blocked. Nothing else is stored; there is no server and no database.

## Design decisions and trade-offs

**D1. One page with sections instead of many pages.**
Good: the language switch keeps the visitor in the same place; very little code; every `data-section` is always present.
Bad: a long page; each section has no own address in search results.
Chosen because the content is short and a simple site is easier to test and explain.

**D2. Texts in a JavaScript dictionary instead of three copies of the HTML.**
Good: one HTML file, so structure and terminology stay the same across languages; easy to check that each key exists three times.
Bad: texts need JavaScript; search engines mostly see only the default Russian text.
Chosen to avoid inconsistencies between translations. The HTML already contains Russian text, so the page is readable even if JavaScript fails.

**D3. System fonts instead of web fonts.**
Good: faster, no external requests, no HTTPS or privacy problems.
Bad: the look differs a little between devices.

**D4. `localStorage` instead of a cookie for the language.**
Good: nothing is sent to the server; no cookie banner needed.
Bad: the choice is not shared between browsers.

## Reused components

None. No external CSS framework, library, font, image or icon is used. See `LICENSES.md`.
