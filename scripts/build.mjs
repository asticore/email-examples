#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

const HTML5_FORBIDDEN = [
  'header', 'nav', 'main', 'section', 'article', 'aside', 'footer',
  'figure', 'figcaption', 'video', 'audio', 'canvas', 'svg', 'details',
  'summary', 'dialog', 'picture', 'source', 'template'
];

const DEFAULT_LIGHT = {
  primary: '#4f46e5',
  secondary: '#0891b2',
  accent: '#f59e0b',
  bg: '#f4f6f8',
  surface: '#ffffff',
  surface2: '#eef2ff',
  text: '#111827',
  muted: '#64748b',
  border: '#e2e8f0',
  onPrimary: '#ffffff'
};

const VALID_TOKENS = new Set(Object.keys(DEFAULT_LIGHT));

function escHtml(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function applyTokens(html, tokens = DEFAULT_LIGHT) {
  return html.replace(/\{\{color\.([\w]+)\}\}/g, (_, k) => tokens[k] || DEFAULT_LIGHT[k] || '#4f46e5');
}

function wrapEmailDoc(innerRows, title = 'Email Template', preheader = '') {
  const safeTitle = escHtml(title);
  const safePre = escHtml(preheader || title);
  const prePad = '&zwnj;&nbsp;'.repeat(45);
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${safeTitle}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:AllowPNG/>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <style type="text/css">
    body, table, td, a { font-family: Arial, Helvetica, sans-serif !important; }
    table { border-collapse: collapse; }
  </style>
  <![endif]-->
  <style type="text/css">
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { margin: 0 !important; padding: 0 !important; width: 100% !important; }
    @media only screen and (max-width: 620px) {
      table.em-wrap { width: 100% !important; max-width: 100% !important; }
      td.em-outer { padding: 10px 6px !important; }
      td.em-pad { padding-left: 20px !important; padding-right: 20px !important; }
      td.em-stack { display: block !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; padding-left: 0 !important; padding-right: 0 !important; }
      td.em-stack-gap { display: block !important; width: 100% !important; height: 14px !important; line-height: 14px !important; font-size: 14px !important; }
      td.em-hide { display: none !important; width: 0 !important; height: 0 !important; overflow: hidden !important; }
      td.em-center { text-align: center !important; }
      img.em-fluid { width: 100% !important; max-width: 100% !important; height: auto !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background-color:{{color.bg}}; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%;">
  <div style="display:none; font-size:1px; color:{{color.bg}}; line-height:1px; max-height:0px; max-width:0px; opacity:0; overflow:hidden; mso-hide:all; font-family:Arial,Helvetica,sans-serif;">${safePre}${prePad}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{{color.bg}}" style="background-color:{{color.bg}}; margin:0; padding:0; width:100%;">
    <tr>
      <td class="em-outer" align="center" style="padding:24px 12px;">
        <!--[if mso]>
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td>
        <![endif]-->
        <table class="em-wrap" role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="{{color.surface}}" style="max-width:600px; width:100%; background-color:{{color.surface}}; border-collapse:collapse; border:1px solid {{color.border}};">
${innerRows}
        </table>
        <!--[if mso]></td></tr></table><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function collectFiles(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const fp = join(dir, name);
    const entries = (() => { try { return readdirSync(fp); } catch { return null; } })();
    if (entries) collectFiles(fp, out);
    else if (name.endsWith('.json')) out.push(fp);
  }
  return out;
}

const taxonomy = JSON.parse(readFileSync(join(ROOT, 'taxonomy/categories.json'), 'utf8'));
const validCats = {
  section: new Map(taxonomy.sections.map((c) => [c.id, c.label])),
  email: new Map(taxonomy.emails.map((c) => [c.id, c.label])),
};

const files = collectFiles(join(ROOT, 'templates')).sort();
const errors = [];
const outputs = new Map();
const catalogItems = [];
const libraryItems = [];
const seenSlugs = new Set();
const rawBySlug = new Map();

for (const fp of files) {
  const data = JSON.parse(readFileSync(fp, 'utf8'));
  const m = data.meta || {};
  if (!m.slug || !m.kind || !m.category || !m.title || (!data.html && !Array.isArray(data.blocks))) {
    errors.push(`${fp}: missing required meta or html/blocks fields`);
    continue;
  }
  if (seenSlugs.has(m.slug)) {
    errors.push(`${m.slug}: duplicate slug`);
    continue;
  }
  seenSlugs.add(m.slug);
  if (!validCats[m.kind] || !validCats[m.kind].has(m.category)) {
    errors.push(`${m.slug}: invalid kind/category "${m.kind}/${m.category}"`);
    continue;
  }
  rawBySlug.set(m.slug, { fp, data });
}

// Resolve html (sections first, then emails that may reference $section blocks)
function resolveRows(slug, stack = []) {
  if (stack.includes(slug)) {
    errors.push(`${slug}: circular $section reference`);
    return '';
  }
  const entry = rawBySlug.get(slug);
  if (!entry) {
    errors.push(`referenced section "${slug}" does not exist`);
    return '';
  }
  const { data } = entry;
  if (typeof data.html === 'string' && !Array.isArray(data.blocks)) return data.html;
  const parts = [];
  for (const blk of data.blocks || []) {
    if (typeof blk === 'string') parts.push(blk);
    else if (blk && blk.$section) parts.push(resolveRows(blk.$section, [...stack, slug]));
    else if (blk && blk.html) parts.push(blk.html);
  }
  return parts.join('\n');
}

const seenHashes = new Map();

for (const [slug, { data }] of rawBySlug) {
  const m = data.meta;
  const rowHtml = resolveRows(slug);
  if (!rowHtml.trim()) {
    errors.push(`${slug}: empty resolved HTML`);
    continue;
  }

  // 1. Validate ZERO HTML5 semantic/modern tags
  for (const tag of HTML5_FORBIDDEN) {
    const re = new RegExp(`<\\s*${tag}[\\s>/]`, 'i');
    if (re.test(rowHtml)) {
      errors.push(`${slug}: forbidden HTML5 tag <${tag}> found`);
    }
  }

  // 2. Validate ZERO CSS flex/grid layout in inline styles (breaks Outlook Word engine)
  if (/display\s*:\s*(inline-)?(flex|grid)\b/i.test(rowHtml)) {
    errors.push(`${slug}: forbidden CSS flex/grid found in email markup`);
  }

  // 3. Validate all {{color.*}} tokens are recognized
  for (const match of rowHtml.matchAll(/\{\{color\.([\w]+)\}\}/g)) {
    if (!VALID_TOKENS.has(match[1])) {
      errors.push(`${slug}: unknown color token "{{color.${match[1]}}}"`);
    }
  }

  // 4. Validate unique normalized markup hash
  const normHash = createHash('sha1').update(rowHtml.replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 12);
  if (seenHashes.has(normHash)) {
    errors.push(`${slug}: identical HTML content to "${seenHashes.get(normHash)}"`);
  } else {
    seenHashes.set(normHash, slug);
  }

  const preheader = m.preheader || m.description || m.title;
  const subject = m.subject || m.title;
  const sectionsUsed = Array.isArray(data.blocks)
    ? data.blocks.filter((b) => b && b.$section).map((b) => b.$section)
    : undefined;

  const standaloneTokenized = m.kind === 'email' && rowHtml.trim().startsWith('<!DOCTYPE')
    ? rowHtml
    : wrapEmailDoc(rowHtml, m.title, preheader);
  const compiledHtml = applyTokens(standaloneTokenized, DEFAULT_LIGHT);

  const tokensUsed = [...new Set([...standaloneTokenized.matchAll(/\{\{color\.([\w]+)\}\}/g)].map((x) => x[1]))].sort();
  const hasVml = /\[if mso\]/i.test(rowHtml);
  const isResponsive = /em-stack/.test(rowHtml);

  const itemJson = {
    format: 'email-template',
    schemaVersion: 1,
    kind: m.kind,
    meta: {
      slug: m.slug,
      title: m.title,
      ...(m.kind === 'email' ? { subject, preheader } : {}),
      category: m.category,
      categoryLabel: validCats[m.kind].get(m.category),
      description: m.description || '',
      tags: m.tags || [m.category],
      ...(sectionsUsed && sectionsUsed.length ? { sections: sectionsUsed } : {}),
      tokens: tokensUsed,
      html5Free: true,
      outlookVml: hasVml,
      responsiveStack: isResponsive,
      layout: 'table',
      maxWidth: 600,
    },
    rowHtml,
    html: standaloneTokenized,
    compiledHtml,
  };

  outputs.set(`items/${m.slug}.json`, JSON.stringify(itemJson, null, 2) + '\n');
  outputs.set(`items/${m.slug}.html`, compiledHtml + '\n');

  const summary = {
    slug: m.slug,
    kind: m.kind,
    title: m.title,
    ...(m.kind === 'email' ? { subject, preheader } : {}),
    category: m.category,
    categoryLabel: validCats[m.kind].get(m.category),
    description: m.description || '',
    tags: m.tags || [m.category],
    ...(sectionsUsed && sectionsUsed.length ? { sections: sectionsUsed } : {}),
    tokens: tokensUsed,
    html5Free: true,
    outlookVml: hasVml,
    responsiveStack: isResponsive,
    file: `items/${m.slug}.json`,
    htmlFile: `items/${m.slug}.html`,
  };
  catalogItems.push(summary);
  libraryItems.push({
    slug: m.slug,
    kind: m.kind,
    title: m.title,
    ...(m.kind === 'email' ? { subject, preheader } : {}),
    category: validCats[m.kind].get(m.category),
    tags: m.tags || [m.category],
    file: `items/${m.slug}.json`,
    htmlFile: `items/${m.slug}.html`,
  });
}

const orderOf = (kind) => (kind === 'section' ? taxonomy.sections : taxonomy.emails).map((c) => c.id);
catalogItems.sort((a, b) => {
  if (a.kind !== b.kind) return a.kind === 'section' ? -1 : 1;
  const ord = orderOf(a.kind);
  const d = ord.indexOf(a.category) - ord.indexOf(b.category);
  return d || a.title.localeCompare(b.title);
});
libraryItems.sort((a, b) => {
  if (a.kind !== b.kind) return a.kind === 'section' ? -1 : 1;
  return a.category.localeCompare(b.category) || a.title.localeCompare(b.title);
});

const catalog = {
  name: 'Email Examples (Non-HTML5 Table Templates)',
  schemaVersion: 1,
  html5Free: true,
  defaultColors: DEFAULT_LIGHT,
  categories: {
    sections: taxonomy.sections.map((c) => ({ ...c, count: catalogItems.filter((i) => i.kind === 'section' && i.category === c.id).length })),
    emails: taxonomy.emails.map((c) => ({ ...c, count: catalogItems.filter((i) => i.kind === 'email' && i.category === c.id).length })),
  },
  items: catalogItems,
};
const library = {
  format: 'email-library',
  schemaVersion: 1,
  name: catalog.name,
  items: libraryItems,
};

outputs.set('catalog.json', JSON.stringify(catalog, null, 2) + '\n');
outputs.set('library.json', JSON.stringify(library, null, 2) + '\n');

for (const e of errors) console.error('error', e);

const stale = [];
if (CHECK) {
  for (const [rel, text] of outputs) {
    const abs = join(ROOT, rel);
    if (!existsSync(abs) || readFileSync(abs, 'utf8') !== text) stale.push(rel);
  }
  for (const s of stale) console.error('stale', s);
} else if (!errors.length) {
  if (existsSync(join(ROOT, 'items'))) rmSync(join(ROOT, 'items'), { recursive: true, force: true });
  mkdirSync(join(ROOT, 'items'), { recursive: true });
  for (const [rel, text] of outputs) {
    mkdirSync(dirname(join(ROOT, rel)), { recursive: true });
    writeFileSync(join(ROOT, rel), text);
  }
}

const sectionsCount = catalogItems.filter((i) => i.kind === 'section').length;
const emailsCount = catalogItems.filter((i) => i.kind === 'email').length;
console.log(`${catalogItems.length} items (${sectionsCount} sections, ${emailsCount} emails), ${errors.length} errors${CHECK ? `, ${stale.length} stale` : ''}`);
process.exit(errors.length || stale.length ? 1 : 0);
