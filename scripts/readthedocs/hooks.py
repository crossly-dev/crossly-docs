"""Build-time pages and navigation for the Read the Docs mirror (an MkDocs hook: see `hooks` in mkdocs.yml).

The site is made, on every build, from what scripts/sync.mjs keeps in this repository, so a sync that adds, renames
or removes a page needs no change here:

    spaces        the SPACES list of scripts/sync.mjs (folder, path on crossly.net, name)
    sections      each space's llms.txt (section names and the order of the pages), then whatever else is on disk
    pages         <space>/README.md, <space>/<section>/<slug>.md and, for a long section, <space>/<section>/README.md

A page's live address follows from its path, the way sync.mjs wrote it:

    <space>/<section>/<slug>.md      https://crossly.net<space path>/<slug>
    <space>/README.md                https://crossly.net<space path>
    <space>/<section>/README.md      https://crossly.net<space path>    (a list of links: no page of its own there)

That address is the page's <link rel="canonical"> and the "On crossly.net" link under its title, so the copy on
Read the Docs sends readers and search engines to crossly.net.

A long section (one sync.mjs gave its own README, more than 60 pages: the API references) is one entry in the
navigation, its README, which links to every page of it. Its pages are built and are found by Read the Docs' own
search, but they are kept out of the navigation and out of the search index the theme downloads to the browser,
which they would make too large to use.

The Markdown is written to be read on crossly.net and on GitHub. Four things are changed on the way in, none of
them in the files themselves:
  - the first line, sync.mjs's "Synced from" comment, is dropped (MkDocs takes the page title from the H1 only when
    the H1 comes first);
  - the "Read this page on crossly.net" quote becomes the "On crossly.net" link;
  - a link written as a bare slug (`ref-orders`, how the site links between pages of a space) goes to that page
    here when the space has it, else to crossly.net;
  - placeholders such as `<token>` in prose, which a browser would swallow as an unknown tag, are escaped.
"""

from __future__ import annotations

import logging
import posixpath
import re
from pathlib import Path

from mkdocs.exceptions import PluginError
from mkdocs.structure.files import File, InclusionLevel

log = logging.getLogger("mkdocs.hooks.crossly")

ROOT = Path(__file__).resolve().parents[2]
SITE = "https://crossly.net"
SPACES_MARK = "<!-- crossly:spaces -->"
# Whether the pages of a long section go into search/search_index.json, the index the browser downloads whole.
# Measured on 2026-12-28 (1,482 pages, 1,273 of them in the two API references): 19.3 MB with them, so they stay out.
LONG_SECTIONS_IN_BROWSER_SEARCH = False

# Tags that are meant as HTML when they appear in the Markdown.
HTML_TAGS = frozenset(
    "a abbr b blockquote br code dd del details div dl dt em h1 h2 h3 h4 h5 h6 hr i img ins kbd li ol p picture pre "
    "s source span strong sub summary sup table tbody td th thead tr u ul".split()
)
_SPACE = re.compile(r"\{\s*key:\s*'([^']+)',\s*path:\s*'([^']+)',\s*name:\s*'([^']+)'")
_INDEX_PAGE = re.compile(r"^- \[.+?\]\((\S+?)\)")
_FENCE = re.compile(r"^\s*(`{3,}|~{3,})(.*)$")
_CODE_SPAN = re.compile(r"(`+).+?\1")
_TAG = re.compile(r"<(/?)([A-Za-z][\w.-]*)([^<>\n]*)>")
_MD_LINK = re.compile(r"\]\(([^)\s]+)\)")
_BARE_SLUG = re.compile(r"^([a-z0-9][a-z0-9-]*)(#.*)?$")
_SYNC_COMMENT = re.compile(r"\A<!-- Synced from [^\n]*-->\n")
_POINTER = re.compile(r"^> Read this page on crossly\.net: .*$", re.M)
_H1 = re.compile(r"^# .*$", re.M)


def _read(path: Path) -> str:
    return path.read_text(encoding="utf-8").replace("\r\n", "\n")


def _slugify(name: str) -> str:
    """sync.mjs's slugify: a section name to its folder."""
    return re.sub(r"[^a-z0-9]+", "-", name.lower().replace("&", "and")).strip("-") or "pages"


def _index(space: dict) -> tuple[str, list[tuple[str, str, list[str]]]]:
    """A space's llms.txt, read the way sync.mjs reads it: (summary, [(section name, folder, [slug, …])])."""
    path = ROOT / space["key"] / "llms.txt"
    summary, sections = "", []
    if not path.is_file():
        return summary, sections
    base = f"{SITE}{space['path']}/"
    for line in _read(path).split("\n"):
        if line.startswith("> ") and not summary:
            summary = line[2:].strip()
        elif line.startswith("## "):
            name = line[3:].strip()
            if name.lower() == "full text":
                break
            folder = _slugify(name)
            if folder.startswith(f"{space['key']}-"):
                folder = folder[len(space["key"]) + 1 :]
            sections.append((name, folder, []))
        elif sections:
            m = _INDEX_PAGE.match(line)
            if m and m.group(1).startswith(base) and m.group(1).endswith(".md"):
                sections[-1][2].append(m.group(1)[len(base) : -3])
    return summary, sections


def _spaces() -> list[dict]:
    """Every space sync.mjs names that is in the repository, with its sections and pages in the site's order."""
    found = _SPACE.findall(_read(ROOT / "scripts" / "sync.mjs"))
    if not found:
        raise PluginError("scripts/sync.mjs: the SPACES list was not found, so the site has no pages to build")
    spaces = []
    for key, path, name in found:
        base = ROOT / key
        if not (base / "README.md").is_file():
            continue  # an optional space that is not public yet
        space = {"key": key, "path": path, "name": name, "live": f"{SITE}{path}", "sections": [], "slugs": {}}
        space["summary"], indexed = _index(space)
        on_disk = {
            d.name: sorted(p.stem for p in d.glob("*.md") if p.name != "README.md")
            for d in sorted(base.iterdir())
            if d.is_dir()
        }
        listed = set()
        ordered = [(title, folder, slugs) for title, folder, slugs in indexed if on_disk.get(folder)]
        listed.update(folder for _, folder, _ in ordered)
        # A folder llms.txt does not name (it should not happen: sync.mjs writes both from one index) still gets built.
        ordered += [(f.replace("-", " ").capitalize(), f, []) for f in on_disk if f not in listed and on_disk[f]]
        for title, folder, slugs in ordered:
            have = set(on_disk[folder])
            pages = [s for s in dict.fromkeys(slugs) if s in have]
            pages += [s for s in on_disk[folder] if s not in set(pages)]
            section = {
                "title": title,
                "folder": folder,
                "pages": [f"{key}/{folder}/{s}.md" for s in pages],
                "readme": f"{key}/{folder}/README.md" if (base / folder / "README.md").is_file() else None,
            }
            space["sections"].append(section)
            for s in pages:
                space["slugs"][s] = f"{key}/{folder}/{s}.md"
        if not space["sections"]:
            raise PluginError(f"{key}/ has no pages")
        spaces.append(space)
    if not spaces:
        raise PluginError("none of the spaces scripts/sync.mjs names is in the repository")
    return spaces


_SPACES: list[dict] = []
_PAGES: dict[str, dict] = {}  # path in the repository -> {space, live, long}
_STATIC: list[str] = []
_COUNTS = {"relinked_here": 0, "relinked_to_site": 0, "placeholders": 0, "pointers": 0}


def on_config(config):
    global _SPACES
    _SPACES = _spaces()
    _PAGES.clear()
    _STATIC.clear()
    for key in _COUNTS:
        _COUNTS[key] = 0
    nav: list = [{"Home": "index.md"}]
    for space in _SPACES:
        key = space["key"]
        _PAGES[f"{key}/README.md"] = {"space": space, "live": space["live"], "long": False}
        if (ROOT / key / "llms.txt").is_file():
            _STATIC.append(f"{key}/llms.txt")
        entries: list = [f"{key}/README.md"]
        for section in space["sections"]:
            long = section["readme"] is not None
            if long:
                _PAGES[section["readme"]] = {"space": space, "live": space["live"], "long": False}
                entries.append({section["title"]: section["readme"]})
            else:
                entries.append({section["title"]: section["pages"]})
            for page in section["pages"]:
                slug = posixpath.basename(page)[:-3]
                _PAGES[page] = {"space": space, "live": f"{space['live']}/{slug}", "long": long}
        nav.append({space["name"]: entries})
    nav.append({"crossly.net": f"{SITE}/docs"})
    config["nav"] = nav
    return config


def on_files(files, config):
    for src_uri, info in _PAGES.items():
        inclusion = InclusionLevel.NOT_IN_NAV if info["long"] else InclusionLevel.UNDEFINED
        files.append(File(src_uri, str(ROOT), config["site_dir"], config["use_directory_urls"], inclusion=inclusion))
    for src_uri in _STATIC:
        files.append(File(src_uri, str(ROOT), config["site_dir"], config["use_directory_urls"]))
    return files


def _prose(text: str, line_fn) -> str:
    """Apply `line_fn` to every stretch of every line that is not code (a fenced block or a code span)."""
    out, fence = [], None
    for line in text.split("\n"):
        m = _FENCE.match(line)
        if fence is None and m:
            fence = m.group(1)
        elif fence is not None:
            # A fence closes on a line of the same character, at least as long, with nothing after it.
            if m and m.group(1)[0] == fence[0] and len(m.group(1)) >= len(fence) and not m.group(2).strip():
                fence = None
        else:
            parts, pos = [], 0
            for code in _CODE_SPAN.finditer(line):
                parts += [line_fn(line[pos : code.start()]), code.group(0)]
                pos = code.end()
            parts.append(line_fn(line[pos:]))
            line = "".join(parts)
        out.append(line)
    return "\n".join(out)


def _escape_placeholders(text: str) -> str:
    def sub(m: re.Match) -> str:
        # Real HTML, and autolinks (<https://…>, <name@host>), stay as written.
        if m.group(2).lower() in HTML_TAGS or m.group(3).startswith(":") or "@" in m.group(0):
            return m.group(0)
        _COUNTS["placeholders"] += 1
        return f"&lt;{m.group(1)}{m.group(2)}{m.group(3)}&gt;"

    return _TAG.sub(sub, text)


def _relink(text: str, src_uri: str, space: dict) -> str:
    def sub(m: re.Match) -> str:
        bare = _BARE_SLUG.match(m.group(1))
        if not bare:
            return m.group(0)
        slug, fragment = bare.group(1), bare.group(2) or ""
        target = space["slugs"].get(slug)
        if target:
            _COUNTS["relinked_here"] += 1
            return f"]({posixpath.relpath(target, posixpath.dirname(src_uri))}{fragment})"
        _COUNTS["relinked_to_site"] += 1
        return f"]({space['live']}/{slug}{fragment})"

    return _MD_LINK.sub(sub, text)


def _spaces_table() -> str:
    rows = ["| | What's in it | Pages | On crossly.net |", "|---|---|---|---|"]
    for space in _SPACES:
        pages = sum(len(s["pages"]) for s in space["sections"])
        summary = (space["summary"] or "").replace("|", "\\|")
        rows.append(
            f"| [**{space['name']}**]({space['key']}/README.md) | {summary} | {pages} "
            f"| [{space['live'].replace('https://', '')}]({space['live']}) |"
        )
    return "\n".join(rows)


def on_page_markdown(markdown, page, config, files):
    src_uri = page.file.src_uri
    if src_uri == "index.md":
        if SPACES_MARK not in markdown:
            raise PluginError(f"index.md: the {SPACES_MARK} line, where the table of spaces goes, is missing")
        return markdown.replace(SPACES_MARK, _spaces_table())
    info = _PAGES.get(src_uri)
    if info is None:
        return markdown
    live = info["live"]
    link = f'<p class="crossly-live">On crossly.net: <a href="{live}">{live.replace("https://", "")}</a></p>'
    text = _SYNC_COMMENT.sub("", markdown.replace("\r\n", "\n"))
    if _POINTER.search(text):
        text = _POINTER.sub(lambda _m: link, text, count=1)
        _COUNTS["pointers"] += 1
    elif _H1.search(text):
        text = _H1.sub(lambda m: f"{m.group(0)}\n\n{link}", text, count=1)
    else:
        text = f"{link}\n\n{text}"
    if info["long"] and not LONG_SECTIONS_IN_BROWSER_SEARCH:
        # Built, linked from the section's README and canonical to crossly.net, but not in the browser's search index.
        page.meta["search"] = {**(page.meta.get("search") or {}), "exclude": True}
    return _prose(text, lambda part: _escape_placeholders(_relink(part, src_uri, info["space"])))


def on_page_context(context, page, config, nav):
    # Set here, after MkDocs has written sitemap.xml, so the sitemap lists this site's own addresses while each
    # page names its crossly.net original as canonical.
    info = _PAGES.get(page.file.src_uri)
    if info is not None:
        page.canonical_url = info["live"]
    return context


def on_post_build(config):
    long = sum(1 for info in _PAGES.values() if info["long"])
    log.info(
        "crossly docs: %d pages from %d spaces (%d of them in long sections: built, not in the navigation or the "
        "browser search index); links rewritten: %d to pages here, %d to crossly.net; \"On crossly.net\" links from "
        "the synced pointer: %d; placeholders escaped: %d",
        len(_PAGES),
        len(_SPACES),
        long,
        _COUNTS["relinked_here"],
        _COUNTS["relinked_to_site"],
        _COUNTS["pointers"],
        _COUNTS["placeholders"],
    )
