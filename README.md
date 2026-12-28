# Email Examples

Production-grade, email-client-safe, **non-HTML5** table-based templates (`2,199` items: `1,242` modular sections across `57` categories + `897` full emails across `48` categories + `60` multi-email automation sequences across `10` flow categories).

- **Live Preview Portal:** https://asticore.github.io/email-examples/
- **Built-In Spam Filter & Deliverability Guide:** Top header **`Avoid Spam Filters · Tips`** popup covering why senders must **always use a paid email service** (IP-reputation isolation from free shared scammer pools), BIMI + VMC verified brand logos, categorized subject-line trigger words & punctuation traps to avoid, an interactive live **Subject-Line Spam Tester**, and `SPF`/`DKIM`/`DMARC`/one-click-unsubscribe/HTML rules.
- **Technical Email Engineering (`advanced`):** Outlook VML background-image heroes (`<v:rect><v:fill type="frame">`), Gmail Inbox Quick-Action microdata (`schema.org` `Order` / `ParcelDelivery` / `FlightReservation` / `EventReservation`), CMS merge-tag `variables` schema (`{{user.firstName}}`, `{{order.number}}`, `{{unsubscribe_url}}`), native `<meta name="color-scheme" content="light dark" />` dark-mode support, pure-CSS checkbox FAQ accordions, and QR-to-Pay invoice blocks.
- **Plain-Text (`text/plain` MIME) Companion Included:** Every compiled `items/<slug>.json` exports a matched `plainText` companion string alongside `rowHtml`, `html`, and `compiledHtml` for higher `multipart/alternative` spam-filter scoring.
- **Multi-Email Automation Flows (`kind: "sequence"`):** `60` complete `3–6` step lifecycle flows with interactive step switching in the portal.
- **Paste-In Email Signatures & International RTL/CJK:** Dedicated `signature` templates for Gmail / Outlook / Apple Mail settings, pure-HTML tabular calendars/widgets, and native `dir="rtl"` Arabic/Hebrew + CJK Japanese/Korean templates.
- **Strict Legacy Email Compatibility:** XHTML 1.0 Transitional `<!DOCTYPE>`, `role="presentation"` `<table cellpadding="0" cellspacing="0" border="0">`, `600px` MSO ghost-table wrapper + 96-DPI Office XML settings, `bgcolor` attributes, 100% inline CSS, web-safe fonts, hidden inbox preheaders (`mso-hide:all`), Outlook VML buttons, and `@media (max-width: 620px)` `td.em-stack` mobile stacking. **Zero HTML5 tags** and **zero CSS flex/grid**.

## Categories (`115` Total)

- **Sections (`1,242` across `57` categories):** `announcement`, `header`, `hero`, `editorial`, `features`, `stats`, `product`, `pricing`, `coupon`, `receipt`, `shipping`, `security`, `event`, `survey`, `testimonial`, `team`, `cta`, `social`, `footer`, `onboarding`, `travel`, `fintech`, `healthcare`, `education`, `community`, `careers`, `realestate`, `booking`, `changelog`, `nonprofit`, `media`, `divider`, `legal`, `insurance`, `utilities`, `automotive`, `food`, `gaming`, `government`, `iot`, `referral`, `plain`, `signature`, `support`, `logistics`, `invitations`, `sports`, `pets`, `widgets`, `rtl`, `advanced`, `seasonal`, `trades`, `advisory`, `wellness`, `hospitality`, `devops`
- **Full Emails (`897` across `48` categories):** `welcome`, `newsletter`, `transactional`, `security`, `saas`, `ecommerce`, `promotional`, `event`, `feedback`, `fintech`, `travel`, `healthcare`, `education`, `community`, `careers`, `realestate`, `booking`, `changelog`, `nonprofit`, `b2b`, `marketplace`, `membership`, `drip`, `legal`, `insurance`, `utilities`, `automotive`, `food`, `iot`, `plain`, `loyalty`, `internal`, `gaming`, `government`, `media`, `signature`, `support`, `logistics`, `invitations`, `sports`, `pets`, `rtl`, `seasonal`, `trades`, `advisory`, `wellness`, `hospitality`, `devops`
- **Multi-Email Flows / Sequences (`60` across `10` categories):** `onboarding-flow`, `ecommerce-flow`, `billing-flow`, `event-flow`, `hygiene-flow`, `b2b-flow`, `education-flow`, `travel-flow`, `healthcare-flow`, `loyalty-flow`

## Scripts

```bash
npm run build   # Validate zero HTML5/flex/grid & compile items/, catalog.json, library.json
npm run check   # Fail if any validation error or stale compiled output exists
```
