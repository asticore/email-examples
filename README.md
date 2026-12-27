# Email Examples

Production-grade, email-client-safe, **non-HTML5** table-based templates (`1,030` items: `644` modular sections across `32` categories + `386` full emails across `22` categories).

- **Live Preview Portal:** https://asticore.github.io/email-examples/
- **Strict Legacy Email Compatibility:** XHTML 1.0 Transitional `<!DOCTYPE>`, `role="presentation"` `<table cellpadding="0" cellspacing="0" border="0">`, `600px` MSO ghost-table wrapper + 96-DPI Office XML settings, `bgcolor` attributes, 100% inline CSS, web-safe fonts (`Arial, Helvetica, sans-serif`, `Georgia, Times, serif`, `'Courier New', Courier, monospace`), hidden inbox preheaders (`mso-hide:all` + `&zwnj;&nbsp;` padding), and Outlook VML `<!--[if mso]><v:roundrect>...<![endif]-->` bulletproof buttons.
- **Zero Modern/HTML5 Breakage:** Build fails automatically if any template contains HTML5 semantic/media tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<figcaption>`, `<video>`, `<audio>`, `<canvas>`, `<svg>`, `<details>`, `<summary>`, `<dialog>`, `<picture>`, `<source>`, `<template>`) or inline CSS `flex` / `grid`, or duplicate normalized HTML hashes.
- **Responsive Mobile Stacking:** Progressive `@media only screen and (max-width: 620px)` rules (`table.em-wrap`, `td.em-pad`, `td.em-stack`, `td.em-stack-gap`, `td.em-hide`, `td.em-center`, `img.em-fluid`) stack multi-column tables cleanly on iOS Mail, Gmail Mobile, and Android clients while keeping full desktop table stability in Outlook.
- **10 Live Theme Tokens:** `{{color.primary}}`, `{{color.secondary}}`, `{{color.accent}}`, `{{color.bg}}`, `{{color.surface}}`, `{{color.surface2}}`, `{{color.text}}`, `{{color.muted}}`, `{{color.border}}`, `{{color.onPrimary}}` for instant CMS or portal recoloring in Light and Dark modes.

## Categories (`54` Total)

- **Sections (`644` across `32` categories):** `announcement`, `header`, `hero`, `editorial`, `features`, `stats`, `product`, `pricing`, `coupon`, `receipt`, `shipping`, `security`, `event`, `survey`, `testimonial`, `team`, `cta`, `social`, `footer`, `onboarding`, `travel`, `fintech`, `healthcare`, `education`, `community`, `careers`, `realestate`, `booking`, `changelog`, `nonprofit`, `media`, `divider`
- **Full Emails (`386` across `22` categories):** `welcome`, `newsletter`, `transactional`, `security`, `saas`, `ecommerce`, `promotional`, `event`, `feedback`, `fintech`, `travel`, `healthcare`, `education`, `community`, `careers`, `realestate`, `booking`, `changelog`, `nonprofit`, `b2b`, `marketplace`, `membership`

## Structure

- `taxonomy/categories.json` — `32` section categories and `22` full-email categories
- `templates/` — source JSON definitions (`sections/<category>/<slug>.json` and `emails/<category>/<slug>.json`)
- `items/` — compiled pullable outputs (`<slug>.json` with both `rowHtml` + standalone `html`/`compiledHtml`, plus `<slug>.html`)
- `library.json` / `catalog.json` — searchable manifests for CMS import
- `index.html` — live preview portal with 3-color palette, Light/Dark mode, chunked infinite scroll + deferred `IntersectionObserver` iframes, grouped 54-category filter, inbox subject/preheader bar, Desktop (`600px`) / Mobile (`375px`) toggle, and Full XHTML / `<tr>` Rows / JSON code export

## Scripts

```bash
npm run build   # Validate zero HTML5/flex/grid & compile items/, catalog.json, library.json
npm run check   # Fail if any validation error or stale compiled output exists
```
