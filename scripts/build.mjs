#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

const HTML5_FORBIDDEN = [
  'header', 'nav', 'main', 'section', 'article', 'aside', 'footer',
  'figure', 'figcaption', 'video', 'audio', 'canvas', 'svg', 'details', 'summary', 'dialog'
];

const DEFAULT_LIGHT = {
  primary: '#4f46e5',
  accent: '#f59e0b',
  bg: '#f4f6f8',
  surface: '#ffffff',
  surface2: '#eef2ff',
  text: '#111827',
  muted: '#64748b',
  border: '#e2e8f0',
  onPrimary: '#ffffff'
};

function applyTokens(html, tokens = DEFAULT_LIGHT) {
  return html.replace(/\{\{color\.([\w]+)\}\}/g, (_, k) => tokens[k] || DEFAULT_LIGHT[k] || '#4f46e5');
}

function wrapEmailDoc(innerRows, title = 'Email Template') {
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td { font-family: Arial, Helvetica, sans-serif !important; }
  </style>
  <![endif]-->
</head>
<body style="margin:0; padding:0; background-color:{{color.bg}}; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{{color.bg}}" style="background-color:{{color.bg}}; margin:0; padding:0; width:100%;">
    <tr>
      <td align="center" style="padding:20px 10px;">
        <!--[if mso]>
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td>
        <![endif]-->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="{{color.surface}}" style="max-width:600px; width:100%; background-color:{{color.surface}}; border-collapse:collapse; border:1px solid {{color.border}};">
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

for (const fp of files) {
  const data = JSON.parse(readFileSync(fp, 'utf8'));
  const m = data.meta || {};
  if (!m.slug || !m.kind || !m.category || !m.title || !data.html) {
    errors.push(`${fp}: missing required meta/html fields`);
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

  // Validate ZERO HTML5 semantic/modern tags
  for (const tag of HTML5_FORBIDDEN) {
    const re = new RegExp(`<\\s*${tag}[\\s>/]`, 'i');
    if (re.test(data.html)) {
      errors.push(`${m.slug}: forbidden HTML5 tag <${tag}> found`);
    }
  }

  const standaloneTokenized = m.kind === 'email' && data.html.trim().startsWith('<!DOCTYPE')
    ? data.html
    : wrapEmailDoc(data.html, m.title);
  const compiledHtml = applyTokens(standaloneTokenized, DEFAULT_LIGHT);

  const itemJson = {
    format: 'email-template',
    schemaVersion: 1,
    kind: m.kind,
    meta: {
      slug: m.slug,
      title: m.title,
      category: m.category,
      categoryLabel: validCats[m.kind].get(m.category),
      description: m.description || '',
      tags: m.tags || [m.category],
      html5Free: true,
      layout: 'table',
      maxWidth: 600,
    },
    rowHtml: data.html,
    html: standaloneTokenized,
    compiledHtml,
  };

  outputs.set(`items/${m.slug}.json`, JSON.stringify(itemJson, null, 2) + '\n');
  outputs.set(`items/${m.slug}.html`, compiledHtml + '\n');

  const summary = {
    slug: m.slug,
    kind: m.kind,
    title: m.title,
    category: m.category,
    categoryLabel: validCats[m.kind].get(m.category),
    description: m.description || '',
    tags: m.tags || [m.category],
    html5Free: true,
    file: `items/${m.slug}.json`,
    htmlFile: `items/${m.slug}.html`,
  };
  catalogItems.push(summary);
  libraryItems.push({
    slug: m.slug,
    kind: m.kind,
    title: m.title,
    category: validCats[m.kind].get(m.category),
    tags: m.tags || [m.category],
    file: `items/${m.slug}.json`,
    htmlFile: `items/${m.slug}.html`,
  });
}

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
