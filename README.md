# Email Examples

Production-grade, email-client-safe, **non-HTML5** table-based templates (`136` items: `91` modular sections across `19` categories + `45` full emails across `9` categories).

- **Live Preview Portal:** https://asticore.github.io/email-examples/
- **Strict Legacy Email Compatibility:** XHTML 1.0 Transitional `<!DOCTYPE>`, `role="presentation"` `<table cellpadding="0" cellspacing="0" border="0">`, `600px` MSO ghost-table wrapper + 96-DPI Office XML settings, `bgcolor` attributes, 100% inline CSS, web-safe fonts (`Arial, Helvetica, sans-serif`, `Georgia, Times, serif`, `'Courier New', Courier, monospace`), hidden inbox preheaders (`mso-hide:all` + `&zwnj;&nbsp;` padding), and Outlook VML `<!--[if mso]><v:roundrect>...<![endif]-->` bulletproof buttons.
- **Zero Modern/HTML5 Breakage:** Build fails automatically if any template contains HTML5 semantic/media tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<figcaption>`, `<video>`, `<audio>`, `<canvas>`, `<svg>`, `<details>`, `<summary>`, `<dialog>`, `<picture>`, `<source>`, `<template>`) or inline CSS `flex` / `grid`.
- **Responsive Mobile Stacking:** Progressive `@media only screen and (max-width: 620px)` rules (`table.em-wrap`, `td.em-pad`, `td.em-stack`, `td.em-stack-gap`, `td.em-hide`, `td.em-center`, `img.em-fluid`) stack multi-column tables cleanly on iOS Mail, Gmail Mobile, and Android clients while keeping full desktop table stability in Outlook.
- **10 Live Theme Tokens:** `{{color.primary}}`, `{{color.secondary}}`, `{{color.accent}}`, `{{color.bg}}`, `{{color.surface}}`, `{{color.surface2}}`, `{{color.text}}`, `{{color.muted}}`, `{{color.border}}`, `{{color.onPrimary}}` for instant CMS or portal recoloring in Light and Dark modes.

## Categories

- **Sections (`91` across `19` categories):** `announcement`, `header`, `hero`, `editorial`, `features`, `stats`, `product`, `pricing`, `coupon`, `receipt`, `shipping`, `security`, `event`, `survey`, `testimonial`, `team`, `cta`, `social`, `footer`
- **Full Emails (`45` across `9` categories):** `welcome`, `newsletter`, `transactional`, `security`, `saas`, `ecommerce`, `promotional`, `event`, `feedback` (composed from modular `$section` blocks + custom rows, each with inbox `subject` and `preheader` metadata)

## Structure

- `taxonomy/categories.json` — `19` section categories and `9` full-email categories
- `templates/` — source JSON definitions (`sections/<category>/<slug>.json` and `emails/<category>/<slug>.json`)
- `items/` — compiled pullable outputs (`<slug>.json` with both `rowHtml` + standalone `html`/`compiledHtml`, plus `<slug>.html`)
- `library.json` / `catalog.json` — searchable manifests for CMS import
- `index.html` — live preview portal with 3-color palette, Light/Dark mode, lazy `IntersectionObserver` previews, inbox subject/preheader header, Desktop (`600px`) / Mobile (`375px`) toggle, and Full XHTML / `<tr>` Rows / JSON code export

## Scripts

```bash
npm run build   # Validate zero HTML5/flex/grid & compile items/, catalog.json, library.json
npm run check   # Fail if any validation error or stale compiled output exists
```
