# Email Examples

Email-client-safe, **non-HTML5** table-based templates for sections and full emails.

- **Portal:** https://asticore.github.io/email-examples/
- **Strict compatibility:** XHTML 1.0 Transitional / HTML 4.01 `<table>` layout, `role="presentation"`, 100% inline CSS, web-safe fonts, Outlook VML comments for bulletproof buttons. **Zero HTML5 semantic tags** (`<header>`, `<section>`, `<main>`, `<footer>`, `<nav>`, `<article>`, `<aside>`, `<figure>`).
- **Theme tokens:** Uses `{{color.primary}}`, `{{color.accent}}`, `{{color.bg}}`, `{{color.surface}}`, `{{color.text}}`, `{{color.muted}}`, `{{color.border}}`, `{{color.onPrimary}}` so any CMS or the preview portal can recolor templates live.

## Structure

- `taxonomy/categories.json` — categories for `section` and `email` templates
- `templates/` — source JSON templates (`sections/<category>/<slug>.json` and `emails/<category>/<slug>.json`)
- `items/` — compiled pullable outputs (`<slug>.json` + standalone `<slug>.html`)
- `library.json` / `catalog.json` — searchable manifests for CMS import
- `index.html` — live preview browser with Desktop (`600px`) / Mobile (`375px`) toggle, palette & Light/Dark switcher

## Scripts

```bash
npm run build   # Validate zero HTML5 tags & compile items/, catalog.json, library.json
npm run check   # Fail if any HTML5 tag found or outputs are stale
```
