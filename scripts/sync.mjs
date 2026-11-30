#!/usr/bin/env node
/**
 * Mirror the public Crossly documentation into this repository.
 *
 * crossly.net publishes every docs space as Markdown: <base>/llms.txt is the index (sections, page titles,
 * one-line descriptions, page URLs) and <base>/llms-full.txt is every page in the same order, each one starting
 * after a `---` line with its H1. This script reads both (two requests per space, well inside the site's 60 a
 * minute, where fetching each <slug>.md would take twenty minutes), checks that the pages line up with the index
 * title for title, and rewrites the space's folder from scratch, so a page removed from the site is removed here too.
 * The READMEs are generated from the same index.
 *
 * Nothing private is involved: it reads exactly what any visitor can read, so the repository can sync itself on its
 * own runner. A failed download fails the whole run before anything is written (no half-synced commit).
 *
 *   node scripts/sync.mjs            # sync every live space
 *   node scripts/sync.mjs --only api # one space
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://crossly.net';

/**
 * Each public docs space on crossly.net. Mark a new space `optional: true` before it launches: while its index
 * answers 404 and its folder does not exist here it is skipped, and it starts syncing the day it goes live.
 */
const SPACES = [
  { key: 'guides', path: '/guides', name: 'Seller guides', blurb: 'Selling with Crossly, step by step: marketplaces, crossposting, auto-delist, shipping, automations.' },
  { key: 'api', path: '/docs', name: 'API docs', blurb: 'The Crossly REST API: authentication, webhooks, SDKs, MCP and CLI, and the full seller API reference.' },
  { key: 'shop-docs', path: '/shop/docs', name: 'Buyer API docs', blurb: 'The Crossly buyer API: cart, orders, wishlists, offers and cashback.' },
  { key: 'shop-help', path: '/shop/help', name: 'Shopper help', blurb: 'Help for people shopping on Crossly.' },
];

/** A section with more pages than this gets its own README instead of a list in the space README. */
const INLINE_LIMIT = 60;
const UA = 'crossly-docs-sync (+https://github.com/crossly-dev/crossly-docs)';

const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, { allow404 = false } = {}) {
  let last;
  let retryAfter = 0;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/markdown, text/plain' }, redirect: 'follow' });
      if (res.status === 404 && allow404) return null;
      const type = res.headers.get('content-type') ?? '';
      if (res.ok && !type.includes('text/html')) return (await res.text()).replace(/\r\n?/g, '\n');
      last = new Error(`${url}: HTTP ${res.status} ${type}`);
      retryAfter = Number(res.headers.get('retry-after') ?? res.headers.get('ratelimit-reset') ?? 0) || 0;
      if (res.status >= 400 && res.status < 500 && res.status !== 429) break;
    } catch (err) {
      last = err;
    }
    await sleep(Math.max(1000 * 2 ** attempt, retryAfter * 1000));
  }
  throw last;
}

const slugify = (s) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'pages';

/** Parse an llms.txt index: title, summary, then `## Section` blocks of `- [Title](url): description`. */
function parseIndex(text, space) {
  const base = `${SITE}${space.path}/`;
  const out = { title: '', summary: '', sections: [] };
  let section = null;
  for (const line of text.split('\n')) {
    if (line.startsWith('# ') && !out.title) out.title = line.slice(2).trim();
    else if (line.startsWith('> ') && !out.summary) out.summary = line.slice(2).trim();
    else if (line.startsWith('## ')) {
      const name = line.slice(3).trim();
      if (/^full text$/i.test(name)) break;
      let folder = slugify(name);
      if (folder.startsWith(`${space.key}-`)) folder = folder.slice(space.key.length + 1);
      section = { name, folder, pages: [] };
      out.sections.push(section);
    } else if (section) {
      const m = /^- \[(.+?)\]\((\S+?)\)(?::\s*(.*))?$/.exec(line);
      if (!m) continue;
      const [, title, url, description = ''] = m;
      if (!url.startsWith(base) || !url.endsWith('.md')) continue;
      const slug = url.slice(base.length, -3);
      if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) continue;
      section.pages.push({ title, slug, description: description.trim(), md: url, live: url.slice(0, -3) });
    }
  }
  out.sections = out.sections.filter((s) => s.pages.length);
  return out;
}

/** Put a pointer to the canonical page right under the H1 and a provenance footer at the end. */
function decorate(body, page) {
  const pointer = `> Read this page on crossly.net: **[${page.live.replace('https://', '')}](${page.live})**, the always-current version.`;
  let text = body.trim();
  const lines = text.split('\n');
  if (lines[0]?.startsWith('# ')) text = [lines[0], '', pointer, '', ...lines.slice(1)].join('\n').replace(/\n{3,}/g, '\n\n');
  else text = `# ${page.title}\n\n${pointer}\n\n${text}`;
  // Root-relative links resolve against github.com here: point them at the site.
  text = text.replace(/\]\((\/[^)\s]*)\)/g, `](${SITE}$1)`);
  return `<!-- Synced from ${page.md} by scripts/sync.mjs. Do not edit here: open an issue instead. -->\n${text}\n\n---\n\n<sub>Source: [${page.live}](${page.live}). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>\n`;
}

/** Split llms-full.txt into one body per page, and prove each lines up with the index entry it belongs to. */
function splitFull(full, pages, space) {
  const chunks = full.split(/\n---\n\n(?=# )/).slice(1);
  if (chunks.length !== pages.length)
    throw new Error(`${space.path}/llms-full.txt has ${chunks.length} pages, llms.txt lists ${pages.length}`);
  return chunks.map((c, i) => {
    const h1 = c.split('\n', 1)[0].slice(2).trim();
    if (h1 !== pages[i].title)
      throw new Error(`${space.path}: page ${i + 1} is "${h1}" in llms-full.txt but "${pages[i].title}" in llms.txt`);
    return c;
  });
}

const escapeCell = (s) => s.replace(/\|/g, '\\|');

function pageList(pages, prefix) {
  return pages.map((p) => `- [${p.title}](${prefix}${p.slug}.md)${p.description ? `: ${p.description}` : ''}`).join('\n');
}

function spaceReadme(space, index) {
  const parts = [`# ${index.title || space.name}`, '', index.summary || space.blurb, '', `Live at **[crossly.net${space.path}](${SITE}${space.path})**. Every page below links to its live version.`, ''];
  for (const s of index.sections) {
    parts.push(`## ${s.name}`, '');
    if (s.pages.length > INLINE_LIMIT) parts.push(`${s.pages.length} pages: see **[${s.name}](${s.folder}/README.md)**.`, '');
    else parts.push(pageList(s.pages, `${s.folder}/`), '');
  }
  return parts.join('\n');
}

function sectionReadme(space, s) {
  return [`# ${s.name}`, '', `Part of the [${space.name}](../README.md) · live at [crossly.net${space.path}](${SITE}${space.path})`, '', pageList(s.pages, ''), ''].join('\n');
}

function rootReadme(synced) {
  const rows = synced
    .map(({ space, index }) => {
      const pages = index.sections.reduce((n, s) => n + s.pages.length, 0);
      return `| [**${space.name}**](${space.key}/README.md) | ${escapeCell(index.summary || space.blurb)} | ${pages} | [crossly.net${space.path}](${SITE}${space.path}) |`;
    })
    .join('\n');
  return `<p align="center">
  <a href="https://crossly.net"><img src="https://crossly.net/logo.png" alt="Crossly" height="64"></a>
</p>

<h1 align="center">Crossly documentation</h1>

<p align="center">
  The guides and API docs for <a href="https://crossly.net">Crossly</a>, the multi-marketplace platform for resellers and shoppers,
  as plain Markdown you can read, search, clone, diff and feed to an AI tool.
</p>

<p align="center">
  <a href="https://crossly.net/register">Create a free account</a> ·
  <a href="https://crossly.net/guides">Seller guides</a> ·
  <a href="https://crossly.net/docs">API docs</a> ·
  <a href="https://crossly.net/shop/docs">Buyer API docs</a> ·
  <a href="https://crossly.net/shop/help">Shopper help</a> ·
  <a href="https://crossly.net/openapi/seller.json">OpenAPI</a> ·
  <a href="https://github.com/crossly-dev">SDKs &amp; tools</a> ·
  <a href="https://crossly.net/status">Status</a>
</p>

---

| | What's in it | Pages | Live |
|---|---|---|---|
${rows}

The best place to read these is **[crossly.net](https://crossly.net/docs)**: search, navigation and the interactive API
reference live there. This repository is the same content as files, for when you'd rather \`grep\` than browse:

\`\`\`bash
git clone https://github.com/crossly-dev/crossly-docs
grep -ril "webhook" api/
\`\`\`

## For AI tools

Each space publishes an [llms.txt](https://llmstxt.org) index, copied here as \`<space>/llms.txt\`, and a single-file
version on the site: [guides](https://crossly.net/guides/llms-full.txt), [API](https://crossly.net/docs/llms-full.txt),
[buyer API](https://crossly.net/shop/docs/llms-full.txt), [shopper help](https://crossly.net/shop/help/llms-full.txt).
Any page is also available as Markdown at its URL plus \`.md\`, for example
[crossly.net/docs/api-webhooks.md](https://crossly.net/docs/api-webhooks.md).

## How this repository stays current

[\`sync\`](.github/workflows/sync.yml) runs on this repository's own GitHub runner every six hours (and whenever a
Crossly release asks it to): it reads each space's \`llms.txt\` and \`llms-full.txt\` and commits the difference, so
the history here is a change log of the docs. Pages removed from the site are removed here.

## Found a mistake?

[Open an issue](https://github.com/crossly-dev/crossly-docs/issues/new/choose) with the page and what's wrong. Pull
requests can't be merged, because the next sync would overwrite them, but they're a fine way to show the fix: we
apply it at the source and it comes back here. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Related

- [crossly-openapi](https://github.com/crossly-dev/crossly-openapi): the OpenAPI specs, versioned daily
- [SDKs in 12 languages](https://github.com/crossly-dev#official-sdks-in-12-languages), the [CLI](https://github.com/crossly-dev/crossly-cli) and [MCP servers](https://github.com/crossly-dev/crossly-mcp)
- [crossly-postman](https://github.com/crossly-dev/crossly-postman): Postman collections for both APIs

## License

The documentation is licensed under [CC BY 4.0](LICENSE): reuse it with a link back to the page on crossly.net. The
sync script is [MIT](LICENSE-CODE). "Crossly" and the Crossly logo are trademarks and aren't covered by either license.
`;
}

async function syncSpace(space) {
  const dir = join(ROOT, space.key);
  const indexText = await get(`${SITE}${space.path}/llms.txt`, { allow404: space.optional });
  if (indexText === null) {
    if (existsSync(dir)) throw new Error(`${space.path}/llms.txt is gone but ${space.key}/ exists: refusing to delete it on a 404`);
    console.log(`skip ${space.key}: not public yet`);
    return null;
  }
  const index = parseIndex(indexText, space);
  const pages = index.sections.flatMap((s) => s.pages.map((p) => ({ ...p, folder: s.folder })));
  if (pages.length === 0) throw new Error(`${space.path}/llms.txt lists no pages`);
  const seen = new Set();
  for (const p of pages) {
    if (seen.has(p.slug)) throw new Error(`${space.key}: ${p.slug} is listed twice`);
    seen.add(p.slug);
  }

  const bodies = splitFull(await get(`${SITE}${space.path}/llms-full.txt`), pages, space);

  // Everything downloaded and lined up: only now replace the folder.
  await rm(dir, { recursive: true, force: true });
  for (const [i, p] of pages.entries()) {
    const file = join(dir, p.folder, `${p.slug}.md`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, decorate(bodies[i], p));
  }
  for (const s of index.sections) if (s.pages.length > INLINE_LIMIT) await writeFile(join(dir, s.folder, 'README.md'), sectionReadme(space, s));
  await writeFile(join(dir, 'README.md'), spaceReadme(space, index));
  await writeFile(join(dir, 'llms.txt'), indexText.endsWith('\n') ? indexText : `${indexText}\n`);
  console.log(`${space.key}: ${pages.length} pages in ${index.sections.length} sections`);
  return { space, index };
}

const synced = [];
for (const space of SPACES) {
  if (only && space.key !== only) {
    // Keep the root README's row for spaces not synced this run.
    const readme = join(ROOT, space.key, 'llms.txt');
    if (existsSync(readme)) synced.push({ space, index: parseIndex(await readFile(readme, 'utf8'), space) });
    continue;
  }
  const result = await syncSpace(space);
  if (result) synced.push(result);
}
synced.sort((a, b) => SPACES.indexOf(a.space) - SPACES.indexOf(b.space));
await writeFile(join(ROOT, 'README.md'), rootReadme(synced));

// Sanity: no stray top-level folders from an older layout.
const known = new Set([...SPACES.map((s) => s.key), 'scripts', '.github', '.git']);
for (const entry of await readdir(ROOT, { withFileTypes: true })) {
  if (entry.isDirectory() && !known.has(entry.name)) console.warn(`note: ${entry.name}/ is not a docs space`);
}
