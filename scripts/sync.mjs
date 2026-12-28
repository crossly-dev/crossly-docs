#!/usr/bin/env node
/**
 * Mirror the public Crossly documentation into this repository.
 *
 * crossly.net publishes every docs space as Markdown: <base>/llms.txt is the index (sections, page titles,
 * one-line descriptions, page URLs) and <base>/llms-full.txt is every page in the same order, each one starting
 * after a `---` line with its H1.
 *
 * The index comes in two shapes, and a space may change from one to the other:
 *   flat    `## Section` blocks of `- [Title](<base>/<slug>.md): description`
 *   split   one `## Sections` block of `- [Section](<base>/llms.txt?section=<id>): N pages`, a long section in
 *           several parts (`?section=<id>&page=2`, named "Section (part 2 of 15)"); each link is a flat index of
 *           that section or part
 * This script follows every section link in order, joins the parts of a section, and checks every count the site
 * states. It then checks that llms-full.txt lines up with the index page for page, title for title, and rewrites
 * the space's folder from scratch, so a page removed from the site is removed here too. The READMEs are generated
 * from the same index, and <space>/llms.txt is always stored flat, whatever the site serves (the Read the Docs
 * build, scripts/readthedocs/hooks.py, reads section names and page order from it).
 *
 * It is a polite reader: one request at a time, at most one every 1.2 seconds (about 40 requests for everything,
 * where the site allows 60 a minute and fetching each <slug>.md would be thousands), retries with backoff.
 *
 * Nothing private is involved: it reads exactly what any visitor can read, so the repository can sync itself on its
 * own runner. Every space is downloaded and checked before anything is written, and a space that comes back with
 * far fewer pages than it has here fails the run (no half-synced or gutted commit).
 *
 *   node scripts/sync.mjs                 # sync every live space
 *   node scripts/sync.mjs --only api      # one space
 *   node scripts/sync.mjs --allow-shrink  # accept a space that lost more than 30% of its pages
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
/** A space that had at least this many pages fails the run when it comes back with under SHRINK_FLOOR of them. */
const SHRINK_MIN_PAGES = 20;
const SHRINK_FLOOR = 0.7;
/** A browser's user agent (the site turns away bare script clients), with the sync named at the end. */
const UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 crossly-docs-sync (+https://github.com/crossly-dev/crossly-docs)';
/** At most one request every this many milliseconds: 50 a minute at the very most, under the site's 60. */
const REQUEST_GAP_MS = 1200;

const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const allowShrink = args.includes('--allow-shrink');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let requests = 0;
let nextRequestAt = 0;

async function get(url, { allow404 = false } = {}) {
  let last;
  let retryAfter = 0;
  for (let attempt = 1; attempt <= 4; attempt++) {
    await sleep(Math.max(0, nextRequestAt - Date.now()));
    nextRequestAt = Date.now() + REQUEST_GAP_MS;
    requests++;
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/markdown, text/plain' }, redirect: 'follow' });
      // Nearly out of quota: wait for the window the site names before the next request.
      const remaining = Number(res.headers.get('ratelimit-remaining') ?? NaN);
      const reset = Number(res.headers.get('ratelimit-reset') ?? NaN);
      if (remaining <= 2 && reset > 0) nextRequestAt = Date.now() + Math.min(reset, 120) * 1000;
      if (res.status === 404 && allow404) return null;
      const type = res.headers.get('content-type') ?? '';
      if (res.ok && !type.includes('text/html')) return (await res.text()).replace(/\r\n?/g, '\n');
      last = new Error(`${url}: HTTP ${res.status} ${type}`);
      retryAfter = Number(res.headers.get('retry-after') ?? res.headers.get('ratelimit-reset') ?? 0) || 0;
      if (res.status >= 400 && res.status < 500 && res.status !== 429) break;
    } catch (err) {
      last = err;
    }
    if (attempt < 4) await sleep(Math.max(1000 * 2 ** attempt, Math.min(retryAfter, 120) * 1000));
  }
  throw last;
}

const slugify = (s) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'pages';

/** "API reference (part 2 of 15)": one part of a long section in a split index. */
const PART = /\s*\(part (\d+) of (\d+)\)$/i;

function sectionFolder(name, space) {
  const folder = slugify(name);
  return folder.startsWith(`${space.key}-`) ? folder.slice(space.key.length + 1) : folder;
}

/**
 * Parse one llms.txt document: title, summary, then `## Section` blocks. A list item is a page
 * (`- [Title](<base>/<slug>.md): description`) or, in a split index, a link to a section's own index
 * (`- [Section](<base>/llms.txt?section=<id>): N pages`). Sections that list neither are dropped.
 */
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
      section = { name, folder: sectionFolder(name, space), pages: [], links: [] };
      out.sections.push(section);
    } else if (section) {
      const m = /^- \[(.+?)\]\((\S+?)\)(?::\s*(.*))?$/.exec(line);
      if (!m) continue;
      const [, title, url, description = ''] = m;
      if (url.startsWith(`${base}llms.txt?`)) {
        const count = /^(\d+) pages?$/.exec(description.trim());
        section.links.push({ label: title, url, count: count ? Number(count[1]) : null });
        continue;
      }
      if (!url.startsWith(base) || !url.endsWith('.md')) continue;
      const slug = url.slice(base.length, -3);
      if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) continue;
      section.pages.push({ title, slug, description: description.trim(), md: url, live: url.slice(0, -3) });
    }
  }
  out.sections = out.sections.filter((s) => s.pages.length || s.links.length);
  return out;
}

/**
 * The whole index of a space, flat: follow every section link of a split index, in order, and join the parts of
 * a section. Every number the site states is checked: the pages a link promises, and that parts 1..N all came.
 */
async function resolveIndex(root, space) {
  if (!root.sections.some((s) => s.links.length)) return { ...root, split: false };
  const sections = new Map();
  const parts = new Map();
  const add = (name, pages) => {
    const folder = sectionFolder(name, space);
    if (!sections.has(folder)) sections.set(folder, { name, folder, pages: [], links: [] });
    sections.get(folder).pages.push(...pages);
  };
  for (const block of root.sections) {
    if (block.pages.length) add(block.name, block.pages);
    for (const link of block.links) {
      const sub = parseIndex(await get(link.url), space);
      if (sub.sections.some((s) => s.links.length)) throw new Error(`${link.url} links to further indexes: a shape this script does not know`);
      const pages = sub.sections.flatMap((s) => s.pages);
      if (pages.length === 0) throw new Error(`${link.url} lists no pages`);
      if (link.count !== null && pages.length !== link.count)
        throw new Error(`${link.url} lists ${pages.length} pages, ${space.path}/llms.txt says ${link.count}`);
      const name = link.label.replace(PART, '');
      const part = PART.exec(link.label);
      if (part) {
        const seen = parts.get(name) ?? { got: [], of: Number(part[2]) };
        if (seen.of !== Number(part[2])) throw new Error(`${space.path}/llms.txt: "${name}" has parts of ${seen.of} and of ${part[2]}`);
        seen.got.push(Number(part[1]));
        parts.set(name, seen);
      }
      add(name, pages);
    }
  }
  for (const [name, { got, of }] of parts) {
    if (got.length !== of || got.some((n, i) => n !== i + 1))
      throw new Error(`${space.path}/llms.txt: "${name}" should have parts 1 to ${of}, it lists ${got.join(', ')}`);
  }
  return { title: root.title, summary: root.summary, sections: [...sections.values()], split: true };
}

/** The index as one flat llms.txt, for a space whose own index is split by section. */
function flatIndex(space, index) {
  const parts = [`# ${index.title || space.name}`, ''];
  if (index.summary) parts.push(`> ${index.summary}`, '');
  parts.push(`On crossly.net this index is split by section: ${SITE}${space.path}/llms.txt. This is the same list in one file.`, '');
  for (const s of index.sections) {
    parts.push(`## ${s.name}`, '');
    for (const p of s.pages) parts.push(`- [${p.title}](${p.md})${p.description ? `: ${p.description}` : ''}`);
    parts.push('');
  }
  parts.push('## Full text', '', `- [Everything in one file](${SITE}${space.path}/llms-full.txt): every page above, in Markdown.`, '');
  return parts.join('\n');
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
    // Where two pages share a title, the index tells them apart as "Title (slug)".
    if (h1 !== pages[i].title && `${h1} (${pages[i].slug})` !== pages[i].title)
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

Each space publishes an [llms.txt](https://llmstxt.org) index, kept here as \`<space>/llms.txt\` (always one flat list, also where
the site splits its index by section), and a single-file version on the site: [guides](https://crossly.net/guides/llms-full.txt), [API](https://crossly.net/docs/llms-full.txt),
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

/** How many pages a space has in the repository now (every .md but the READMEs). */
async function pagesOnDisk(dir) {
  if (!existsSync(dir)) return 0;
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries.filter((e) => e.isFile() && e.name.endsWith('.md') && e.name !== 'README.md').length;
}

/** Download a space and check it. Nothing is written here. */
async function fetchSpace(space) {
  const dir = join(ROOT, space.key);
  const indexText = await get(`${SITE}${space.path}/llms.txt`, { allow404: space.optional });
  if (indexText === null) {
    if (existsSync(dir)) throw new Error(`${space.path}/llms.txt is gone but ${space.key}/ exists: refusing to delete it on a 404`);
    console.log(`skip ${space.key}: not public yet`);
    return null;
  }
  const index = await resolveIndex(parseIndex(indexText, space), space);
  const pages = index.sections.flatMap((s) => s.pages.map((p) => ({ ...p, folder: s.folder })));
  if (pages.length === 0) throw new Error(`${space.path}/llms.txt lists no pages`);
  const seen = new Set();
  for (const p of pages) {
    if (seen.has(p.slug)) throw new Error(`${space.key}: ${p.slug} is listed twice`);
    seen.add(p.slug);
  }
  const before = await pagesOnDisk(dir);
  if (!allowShrink && before >= SHRINK_MIN_PAGES && pages.length < before * SHRINK_FLOOR)
    throw new Error(
      `${space.key}: crossly.net lists ${pages.length} pages where the repository has ${before}: refusing to remove that many. ` +
        'If the site really dropped them, run with --allow-shrink.',
    );

  const bodies = splitFull(await get(`${SITE}${space.path}/llms-full.txt`), pages, space);
  // Stored flat whatever the site serves: as served when that is flat already, else rebuilt from the sections.
  const stored = index.split ? flatIndex(space, index) : indexText.endsWith('\n') ? indexText : `${indexText}\n`;
  return { space, index, pages, bodies, stored, before };
}

/** Replace a space's folder with what fetchSpace downloaded. */
async function writeSpace({ space, index, pages, bodies, stored, before }) {
  const dir = join(ROOT, space.key);
  await rm(dir, { recursive: true, force: true });
  for (const [i, p] of pages.entries()) {
    const file = join(dir, p.folder, `${p.slug}.md`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, decorate(bodies[i], p));
  }
  for (const s of index.sections) if (s.pages.length > INLINE_LIMIT) await writeFile(join(dir, s.folder, 'README.md'), sectionReadme(space, s));
  await writeFile(join(dir, 'README.md'), spaceReadme(space, index));
  await writeFile(join(dir, 'llms.txt'), stored);
  const long = index.sections.filter((s) => s.pages.length > INLINE_LIMIT).map((s) => `${s.name} ${s.pages.length}`);
  console.log(
    `${space.key}: ${pages.length} pages in ${index.sections.length} sections (${before} before; ${index.split ? 'split' : 'flat'} index${long.length ? `; ${long.join(', ')}` : ''})`,
  );
}

// Everything is downloaded and lined up first: only then is any folder replaced.
const fetched = [];
const synced = [];
for (const space of SPACES) {
  if (only && space.key !== only) {
    // Keep the root README's row for spaces not synced this run.
    const readme = join(ROOT, space.key, 'llms.txt');
    if (existsSync(readme)) synced.push({ space, index: parseIndex(await readFile(readme, 'utf8'), space) });
    continue;
  }
  const result = await fetchSpace(space);
  if (result) fetched.push(result);
}
for (const result of fetched) {
  await writeSpace(result);
  synced.push({ space: result.space, index: result.index });
}
synced.sort((a, b) => SPACES.indexOf(a.space) - SPACES.indexOf(b.space));
await writeFile(join(ROOT, 'README.md'), rootReadme(synced));
console.log(`${requests} requests to crossly.net`);

// Sanity: no stray top-level folders from an older layout.
const known = new Set([...SPACES.map((s) => s.key), 'scripts', '.github', '.git']);
for (const entry of await readdir(ROOT, { withFileTypes: true })) {
  if (entry.isDirectory() && !known.has(entry.name)) console.warn(`note: ${entry.name}/ is not a docs space`);
}
