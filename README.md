# Email Examples

Production-grade, email-client-safe, **non-HTML5** table-based templates (`1,501` items: `904` modular sections across `42` categories + `597` full emails across `32` categories).

- **Live Preview Portal:** https://asticore.github.io/email-examples/
- **Built-In Spam Filter & Deliverability Guide:** Top header **`Avoid Spam Filters · Tips`** popup covering why senders should **always use a paid email service** (IP-reputation isolation from free shared scammer pools), categorized subject-line trigger words & punctuation traps to avoid, an interactive live **Subject-Line Spam Tester**, and `SPF`/`DKIM`/`DMARC`/one-click-unsubscribe/HTML rules.
- **Strict Legacy Email Compatibility:** XHTML 1.0 Transitional `<!DOCTYPE>`, `role="presentation"` `<table cellpadding="0" cellspacing="0" border="0">`, `600px` MSO ghost-table wrapper + 96-DPI Office XML settings, `bgcolor` attributes, 100% inline CSS, web-safe fonts (`Arial, Helvetica, sans-serif`, `Georgia, Times, serif`, `'Courier New', Courier, monospace`), hidden inbox preheaders (`mso-hide:all` + `&zwnj;&nbsp;` padding), and Outlook VML `<!--[if mso]><v:roundrect>...<![endif]-->` bulletproof buttons.
- **Zero Modern/HTML5 Breakage:** Build fails automatically if any template contains HTML5 semantic/media tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<figcaption>`, `<video>`, `<audio>`, `<canvas>`, `<svg>`, `<details>`, `<summary>`, `<dialog>`, `<picture>`, `<source>`, `<template>`) or inline CSS `flex` / `grid`, or duplicate normalized HTML hashes.
- **Responsive Mobile Stacking:** Progressive `@media only screen and (max-width: 620px)` rules (`table.em-wrap`, `td.em-pad`, `td.em-stack`, `td.em-stack-gap`, `td.em-hide`, `td.em-center`, `img.em-fluid`) stack multi-column tables cleanly on iOS Mail, Gmail Mobile, and Android clients while keeping full desktop table stability in Outlook.
- **10 Live Theme Tokens:** `{{color.primary}}`, `{{color.secondary}}`, `{{color.accent}}`, `{{color.bg}}`, `{{color.surface}}`, `{{color.surface2}}`, `{{color.text}}`, `{{color.muted}}`, `{{color.border}}`, `{{color.onPrimary}}` for instant CMS or portal recoloring in Light and Dark modes.

## Categories (`74` Total)

- **Sections (`904` across `42` categories):** `announcement`, `header`, `hero`, `editorial`, `features`, `stats`, `product`, `pricing`, `coupon`, `receipt`, `shipping`, `security`, `event`, `survey`, `testimonial`, `team`, `cta`, `social`, `footer`, `onboarding`, `travel`, `fintech`, `healthcare`, `education`, `community`, `careers`, `realestate`, `booking`, `changelog`, `nonprofit`, `media`, `divider`, `legal`, `insurance`, `utilities`, `automotive`, `food`, `gaming`, `government`, `iot`, `referral`, `plain`
- **Full Emails (`597` across `32` categories):** `welcome`, `newsletter`, `transactional`, `security`, `saas`, `ecommerce`, `promotional`, `event`, `feedback`, `fintech`, `travel`, `healthcare`, `education`, `community`, `careers`, `realestate`, `booking`, `changelog`, `nonprofit`, `b2b`, `marketplace`, `membership`, `drip`, `legal`, `insurance`, `utilities`, `automotive`, `food`, `iot`, `plain`, `loyalty`, `internal`

## Structure

- `taxonomy/categories.json` — `42` section categories and `32` full-email categories
- `templates/` — source JSON definitions (`sections/<category>/<slug>.json` and `emails/<category>/<slug>.json`)
- `items/` — compiled pullable outputs (`<slug>.json` with both `rowHtml` + standalone `html`/`compiledHtml`, plus `<slug>.html`)
- `library.json` / `catalog.json` — searchable manifests for CMS import
- `index.html` — live preview portal with top **Avoid Spam Filters · Tips** guide + live Subject-Line Tester, 3-color palette, Light/Dark mode, chunked infinite scroll + deferred `IntersectionObserver` iframes, grouped 74-category filter, inbox subject/preheader bar, Desktop (`600px`) / Mobile (`375px`) toggle, and Full XHTML / `<tr>` Rows / JSON code export

## Scripts

```bash
npm run build   # Validate zero HTML5/flex/grid & compile items/, catalog.json, library.json
npm run check   # Fail if any validation error or stale compiled output exists
```
