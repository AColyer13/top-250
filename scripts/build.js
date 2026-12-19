#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const WIKI_DIR = path.join(ROOT, "research", "wiki");
const SITE_SRC = path.join(ROOT, "site");
const OUT_DIR = path.join(ROOT, "_site");

const WIKI_SECTIONS = ["sources", "concepts", "entities", "syntheses"];
const EXCLUDED_WIKI_FILES = new Set(["log.md"]);
const MEDIA = [
  { id: "books", label: "Books" },
  { id: "movies", label: "Movies" },
  { id: "tv", label: "TV" },
  { id: "albums", label: "Albums" },
  { id: "games", label: "Video games" },
];
const OVERLAP_PAGES = {
  books: "book-list-overlap",
  movies: "movie-list-overlap",
  tv: "tv-list-overlap",
  albums: "album-list-overlap",
  games: "game-list-overlap",
};
const METHOD_PAGES = {
  books: "book-list-methods",
  movies: "movie-list-methods",
  tv: "television-list-methods",
  albums: "album-list-methods",
  games: "game-list-methods",
};

const ALLOWED_ROOT_FILES = new Set([".nojekyll", "index.html", "favicon.svg"]);
const ALLOWED_DIRS = new Set(["css", "js", "data"]);
const ALLOWED_CSS = new Set(["styles.css"]);
const ALLOWED_JS = new Set(["app.js"]);
const FORBIDDEN_NAMES = [
  "lab",
  "findings-log.md",
  "findings.tsv",
  "program.md",
  "research-brief.md",
  "log.md",
  "AGENTS.md",
  "CLAUDE.md",
  "train.py",
  "prepare.py",
  "results.tsv",
];

const errors = [];

function fail(message) {
  errors.push(message);
}

function readUtf8(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function rmDir(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
}

function writeFile(filePath, contents) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, contents);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugifyHeading(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "section";
}

function clipSummary(text, max = 220) {
  const value = String(text || "").trim();
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function stripMarkdown(text) {
  return String(text)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^#+\s+/gm, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseIndex(markdown) {
  const entries = new Map();
  const lines = markdown.split(/\r?\n/);
  let section = "";
  for (const line of lines) {
    const heading = line.match(/^##\s+(.+)$/);
    if (heading) {
      section = heading[1].trim().toLowerCase();
      continue;
    }
    const item = line.match(/^- \[\[([^\]]+)\]\]\s+[—-]\s+(.+)$/);
    if (!item) continue;
    const slug = item[1].trim();
    const rest = item[2].trim();
    const statusMatch = rest.match(/Status:\s*(.+)$/);
    entries.set(slug, {
      slug,
      section,
      summary: statusMatch ? rest.slice(0, statusMatch.index).replace(/\.\s*$/, "").trim() : rest,
      indexStatus: statusMatch ? statusMatch[1].trim() : "",
    });
  }
  return entries;
}

function inferMedia(slug, title, body) {
  const primary = `${slug} ${title}`.toLowerCase();
  const hay = `${primary} ${body.slice(0, 400)}`.toLowerCase();
  const tags = new Set();
  const rules = [
    ["movies", /\b(movie|movies|film|films|sight-and-sound|afi-|tspdt|bfi-|american-film|british-film|they-shoot|critic-and-filmmaker|list-aggregation|imdb-top-250-movies)\b/],
    ["tv", /\b(television|tv series|tv-|wga-|bbc-culture|writers-guild|points-ballot|imdb-top-250-tv|rolling-stone-100-tv|rolling-stone-tv)\b/],
    ["books", /\b(book|books|novel|novels|modern-library|bbc-big-read|bbc-news-big-read|bbc-don-quixote|nyt-|le-monde-cent|le-monde-palmares|savigneau|bokklubben|de-norske|great-books|great-conversation|adler-|english-language)\b/],
    ["albums", /\b(album|albums|apple-music|rolling-stone-500|rolling-stone-australia)\b/],
    ["games", /\b(game|games|videogame|video-game|edge-|ign-|metacritic|polygon|critic-score|nintendo-everything|resetera|gamesradar)\b/],
  ];
  for (const [id, re] of rules) {
    if (re.test(primary) || re.test(slug)) tags.add(id);
  }
  if (!tags.size) {
    for (const [id, re] of rules) {
      if (re.test(hay)) tags.add(id);
    }
  }
  if (slug === "imdb" || slug === "imdb-ratings-faq" || slug === "weighted-rating") {
    tags.add("movies");
    tags.add("tv");
  }
  if (slug === "rolling-stone") {
    tags.add("tv");
    tags.add("albums");
  }
  if (slug === "le-monde-films-disques-1999") {
    tags.add("movies");
    tags.add("albums");
  }
  if (slug === "defensible-top-250" || slug === "index") {
    for (const medium of MEDIA) tags.add(medium.id);
  }
  return MEDIA.map((m) => m.id).filter((id) => tags.has(id));
}

function extractStatus(markdown) {
  const match = markdown.match(/^Status:\s*(.+)$/m);
  if (!match) return { raw: "", tokens: [] };
  const raw = match[1].trim();
  const tokens = [];
  for (const token of ["KEEP", "CONTESTED", "DROP", "SUPERSEDED"]) {
    if (new RegExp(`\\b${token}\\b`).test(raw) || new RegExp(`\\b${token}\\b`).test(markdown.slice(0, 800))) {
      tokens.push(token);
    }
  }
  return { raw, tokens };
}

function extractWikiLinks(markdown) {
  const links = [];
  const re = /\[\[([^\]]+)\]\]/g;
  let match;
  while ((match = re.exec(markdown))) {
    links.push(match[1].trim());
  }
  return links;
}

function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}

function isTableSeparator(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function isTableRow(line) {
  return /^\s*\|.+\|\s*$/.test(line) || /^\s*\|.+$/.test(line);
}

function renderInline(text, titleBySlug) {
  const slots = [];
  const stash = (html) => {
    const key = `\u0000${slots.length}\u0000`;
    slots.push(html);
    return key;
  };

  let source = String(text);
  source = source.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${escapeHtml(code)}</code>`));
  source = source.replace(/\[\[([^\]]+)\]\]/g, (_, slug) => {
    const clean = slug.trim();
    const label = titleBySlug.get(clean) || clean;
    return stash(
      `<a class="wiki-link" href="#/wiki/${encodeURIComponent(clean)}">${escapeHtml(label)}</a>`
    );
  });
  source = source.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, (_, label, href) =>
    stash(
      `<a class="external-link" href="${escapeHtml(href)}" rel="noopener noreferrer">${escapeHtml(label)}</a>`
    )
  );
  source = source.replace(/https?:\/\/[^\s)<]+/g, (href) => {
    const cleaned = href.replace(/[.,;:]+$/, "");
    const trailing = href.slice(cleaned.length);
    return (
      stash(
        `<a class="external-link" href="${escapeHtml(cleaned)}" rel="noopener noreferrer">${escapeHtml(cleaned)}</a>`
      ) + trailing
    );
  });

  source = escapeHtml(source);
  source = source.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  source = source.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  source = source.replace(/\u0000(\d+)\u0000/g, (_, index) => slots[Number(index)]);
  return source;
}

function renderMarkdown(markdown, titleBySlug) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  const headings = [];
  const tables = [];
  let i = 0;
  let currentHeading = "";

  const flushParagraph = (buf) => {
    if (!buf.length) return;
    html.push(`<p>${renderInline(buf.join(" "), titleBySlug)}</p>`);
    buf.length = 0;
  };

  while (i < lines.length) {
    const line = lines[i];

    if (/^```/.test(line)) {
      const fence = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i])) {
        fence.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      html.push(`<pre class="source-block"><code>${escapeHtml(fence.join("\n"))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      const idBase = slugifyHeading(text);
      let id = idBase;
      let n = 2;
      while (headings.some((h) => h.id === id)) {
        id = `${idBase}-${n}`;
        n += 1;
      }
      headings.push({ level, text: stripMarkdown(text), id });
      currentHeading = stripMarkdown(text);
      html.push(`<h${level} id="${escapeHtml(id)}">${renderInline(text, titleBySlug)}</h${level}>`);
      i += 1;
      continue;
    }

    if (isTableRow(line) && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && isTableRow(lines[i]) && !isTableSeparator(lines[i])) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      tables.push({ heading: currentHeading, headers, rows });
      const thead = `<thead><tr>${headers
        .map((cell) => `<th>${renderInline(cell, titleBySlug)}</th>`)
        .join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map(
          (row) =>
            `<tr>${headers
              .map((_, idx) => `<td>${renderInline(row[idx] || "", titleBySlug)}</td>`)
              .join("")}</tr>`
        )
        .join("")}</tbody>`;
      html.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    if (/^\s*>/.test(line)) {
      const quote = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        quote.push(lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      html.push(`<blockquote><p>${renderInline(quote.join(" "), titleBySlug)}</p></blockquote>`);
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i += 1;
      }
      html.push(
        `<ul>${items.map((item) => `<li>${renderInline(item, titleBySlug)}</li>`).join("")}</ul>`
      );
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const start = Number((line.match(/^\s*(\d+)\./) || [])[1] || 1);
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i += 1;
      }
      html.push(
        `<ol start="${start}">${items
          .map((item) => `<li>${renderInline(item, titleBySlug)}</li>`)
          .join("")}</ol>`
      );
      continue;
    }

    if (/^\s*$/.test(line)) {
      i += 1;
      continue;
    }

    const para = [];
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^```/.test(lines[i]) &&
      !/^(#{1,6})\s+/.test(lines[i]) &&
      !/^\s*>/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !(isTableRow(lines[i]) && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      para.push(lines[i].trim());
      i += 1;
    }
    flushParagraph(para);
  }

  return { html: html.join("\n"), headings, tables };
}

function listCountFromRow(headers, row) {
  const listsIdx = headers.findIndex((h) => /^lists$/i.test(h));
  if (listsIdx >= 0) {
    const n = Number(String(row[listsIdx] || "").replace(/[^\d]/g, ""));
    if (Number.isFinite(n) && n > 0) return n;
  }
  let count = 0;
  for (let i = 1; i < headers.length; i += 1) {
    const cell = String(row[i] || "").trim();
    if (!cell || cell === "—" || cell === "-" || cell === "–") continue;
    if (/^(title|album|earlier row)$/i.test(headers[i])) continue;
    count += 1;
  }
  return count;
}

function titleFromRow(headers, row) {
  const titleIdx = headers.findIndex((h) => /^(title|album|earlier row|title as printed by edge)$/i.test(h));
  if (titleIdx >= 0) return row[titleIdx] || "";
  return row[0] || "";
}

function buildConsensus(pagesBySlug) {
  const consensus = {};
  for (const medium of MEDIA) {
    const overlapSlug = OVERLAP_PAGES[medium.id];
    const methodsSlug = METHOD_PAGES[medium.id];
    const overlap = pagesBySlug.get(overlapSlug);
    const methods = pagesBySlug.get(methodsSlug);
    if (!overlap) {
      fail(`Missing overlap page for ${medium.id}: ${overlapSlug}`);
      continue;
    }
    const tables = (overlap.tables || []).map((table) => {
      const entries = table.rows.map((row) => {
        const title = titleFromRow(table.headers, row);
        const ranks = {};
        table.headers.forEach((header, idx) => {
          ranks[header] = row[idx] || "";
        });
        return {
          title,
          lists: listCountFromRow(table.headers, row),
          ranks,
        };
      });
      return {
        heading: table.heading,
        headers: table.headers,
        entries,
      };
    });
    const ranked = [];
    const seen = new Map();
    for (const table of tables) {
      for (const entry of table.entries) {
        const key = entry.title.toLowerCase();
        if (!entry.title) continue;
        const current = {
          title: entry.title,
          lists: entry.lists,
          ranks: entry.ranks,
          table: table.heading,
        };
        if (!seen.has(key)) {
          seen.set(key, ranked.length);
          ranked.push(current);
        } else if (entry.lists > ranked[seen.get(key)].lists) {
          ranked[seen.get(key)] = current;
        }
      }
    }
    ranked.sort((a, b) => b.lists - a.lists || a.title.localeCompare(b.title));
    consensus[medium.id] = {
      id: medium.id,
      label: medium.label,
      overlapSlug,
      methodsSlug,
      overlapTitle: overlap.title,
      methodsTitle: methods ? methods.title : methodsSlug,
      tables,
      highlights: ranked.slice(0, 12),
      entryCount: ranked.length,
    };
  }
  return consensus;
}

function collectWikiFiles() {
  const files = [];
  const indexPath = path.join(WIKI_DIR, "index.md");
  if (!fs.existsSync(indexPath)) {
    fail("research/wiki/index.md is missing");
    return files;
  }
  files.push({ slug: "index", category: "index", filePath: indexPath });

  for (const section of WIKI_SECTIONS) {
    const dir = path.join(WIKI_DIR, section);
    if (!fs.existsSync(dir)) {
      fail(`Missing wiki section directory: ${section}`);
      continue;
    }
    const names = fs.readdirSync(dir).filter((name) => name.endsWith(".md")).sort();
    for (const name of names) {
      files.push({
        slug: name.replace(/\.md$/, ""),
        category: section,
        filePath: path.join(dir, name),
      });
    }
  }

  const extras = fs.readdirSync(WIKI_DIR);
  for (const name of extras) {
    if (EXCLUDED_WIKI_FILES.has(name)) continue;
    const full = path.join(WIKI_DIR, name);
    if (fs.statSync(full).isFile() && name.endsWith(".md") && name !== "index.md") {
      fail(`Unexpected wiki markdown at wiki root: ${name}`);
    }
  }
  return files;
}

function copyStaticAssets() {
  const indexSrc = path.join(SITE_SRC, "index.html");
  const cssSrc = path.join(SITE_SRC, "css", "styles.css");
  const jsSrc = path.join(SITE_SRC, "js", "app.js");
  const iconSrc = path.join(SITE_SRC, "favicon.svg");
  for (const filePath of [indexSrc, cssSrc, jsSrc, iconSrc]) {
    if (!fs.existsSync(filePath)) fail(`Missing site asset: ${path.relative(ROOT, filePath)}`);
  }
  writeFile(path.join(OUT_DIR, "index.html"), readUtf8(indexSrc));
  writeFile(path.join(OUT_DIR, "css", "styles.css"), readUtf8(cssSrc));
  writeFile(path.join(OUT_DIR, "js", "app.js"), readUtf8(jsSrc));
  writeFile(path.join(OUT_DIR, "favicon.svg"), readUtf8(iconSrc));
  writeFile(path.join(OUT_DIR, ".nojekyll"), "");
}

function walkOutput(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const rel = path.relative(OUT_DIR, full);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walkOutput(full, files);
    else files.push(rel);
  }
  return files;
}

function validateAllowlist() {
  if (!fs.existsSync(OUT_DIR)) {
    fail("_site/ was not created");
    return;
  }
  const rootNames = fs.readdirSync(OUT_DIR);
  for (const name of rootNames) {
    const full = path.join(OUT_DIR, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (!ALLOWED_DIRS.has(name)) fail(`Disallowed directory in _site/: ${name}`);
    } else if (!ALLOWED_ROOT_FILES.has(name)) {
      fail(`Disallowed file in _site/: ${name}`);
    }
  }

  const cssDir = path.join(OUT_DIR, "css");
  const jsDir = path.join(OUT_DIR, "js");
  const dataDir = path.join(OUT_DIR, "data");
  if (fs.existsSync(cssDir)) {
    for (const name of fs.readdirSync(cssDir)) {
      if (!ALLOWED_CSS.has(name)) fail(`Disallowed CSS file: css/${name}`);
    }
  } else fail("Missing _site/css/");
  if (fs.existsSync(jsDir)) {
    for (const name of fs.readdirSync(jsDir)) {
      if (!ALLOWED_JS.has(name)) fail(`Disallowed JS file: js/${name}`);
    }
  } else fail("Missing _site/js/");
  if (!fs.existsSync(dataDir)) {
    fail("Missing _site/data/");
  } else {
    for (const name of fs.readdirSync(dataDir)) {
      const full = path.join(dataDir, name);
      if (name === "pages" && fs.statSync(full).isDirectory()) {
        for (const page of fs.readdirSync(full)) {
          if (!page.endsWith(".json")) fail(`Disallowed page data file: data/pages/${page}`);
        }
      } else if (name !== "catalog.json") {
        fail(`Disallowed data file: data/${name}`);
      }
    }
  }

  const outputFiles = walkOutput(OUT_DIR);
  for (const rel of outputFiles) {
    const lower = rel.toLowerCase();
    for (const forbidden of FORBIDDEN_NAMES) {
      if (lower.split(path.sep).includes(forbidden.toLowerCase()) || lower.endsWith(forbidden.toLowerCase())) {
        fail(`Forbidden path leaked into _site/: ${rel}`);
      }
    }
    if (lower.includes("research/") || lower.includes("findings") || lower.includes("program.md")) {
      fail(`Research provenance leaked into _site/: ${rel}`);
    }
  }

  const indexHtml = readUtf8(path.join(OUT_DIR, "index.html"));
  if (/(?:href|src)="\//.test(indexHtml)) {
    fail("index.html uses a root-absolute path; GitHub Pages needs relative ./ paths");
  }
  if (!indexHtml.includes("./css/styles.css") || !indexHtml.includes("./js/app.js")) {
    fail("index.html must load CSS and JS with relative ./ paths");
  }
}

function validatePages(pages, titleBySlug) {
  if (!pages.length) fail("No wiki pages were parsed");
  const slugs = new Set(pages.map((page) => page.slug));
  for (const page of pages) {
    if (!page.title) fail(`Empty title: ${page.slug}`);
    if (!page.html || !stripMarkdown(page.markdown).trim()) fail(`Empty parsed entry: ${page.slug}`);
    if (!page.text) fail(`Empty search text: ${page.slug}`);
    for (const link of page.links) {
      if (!slugs.has(link) && link !== "index") {
        fail(`Broken wiki link on ${page.slug}: [[${link}]]`);
      }
    }
    const hrefs = page.html.match(/href="#\/wiki\/([^"]+)"/g) || [];
    for (const href of hrefs) {
      const slug = decodeURIComponent(href.slice('href="#/wiki/'.length, -1));
      if (!titleBySlug.has(slug)) fail(`Broken rendered link on ${page.slug}: ${slug}`);
    }
    if (/\[\[[^\]]+\]\]/.test(page.html.replace(/<pre[\s\S]*?<\/pre>/g, "").replace(/<code>[\s\S]*?<\/code>/g, ""))) {
      fail(`Raw wiki-link artifact left in HTML for ${page.slug}`);
    }
  }

  for (const medium of MEDIA) {
    if (!slugs.has(OVERLAP_PAGES[medium.id])) fail(`Missing overlap synthesis: ${OVERLAP_PAGES[medium.id]}`);
    if (!slugs.has(METHOD_PAGES[medium.id])) fail(`Missing methods synthesis: ${METHOD_PAGES[medium.id]}`);
  }
  if (!slugs.has("defensible-top-250")) fail("Missing synthesis: defensible-top-250");
}

function validateConsensus(consensus) {
  for (const medium of MEDIA) {
    const block = consensus[medium.id];
    if (!block) {
      fail(`Consensus block missing for ${medium.id}`);
      continue;
    }
    if (!block.tables.length) fail(`No comparison tables parsed for ${medium.id}`);
    if (!block.entryCount) fail(`No consensus entries parsed for ${medium.id}`);
    for (const table of block.tables) {
      if (!table.headers.length) fail(`Empty table headers on ${medium.id} / ${table.heading}`);
      if (!table.entries.length) fail(`Empty table rows on ${medium.id} / ${table.heading}`);
    }
  }
}

function build() {
  errors.length = 0;
  if (!fs.existsSync(WIKI_DIR)) {
    console.error("research/wiki/ is missing");
    process.exit(1);
  }

  rmDir(OUT_DIR);
  ensureDir(OUT_DIR);

  const indexMarkdown = readUtf8(path.join(WIKI_DIR, "index.md"));
  const indexEntries = parseIndex(indexMarkdown);
  const files = collectWikiFiles();
  const titleBySlug = new Map();
  const rawPages = [];

  for (const file of files) {
    const markdown = readUtf8(file.filePath);
    const titleMatch = markdown.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1].trim() : file.slug;
    titleBySlug.set(file.slug, title);
    rawPages.push({ ...file, markdown, title });
  }

  const pages = [];
  const pagesBySlug = new Map();
  for (const raw of rawPages) {
    const rendered = renderMarkdown(raw.markdown, titleBySlug);
    const status = extractStatus(raw.markdown);
    const indexMeta = indexEntries.get(raw.slug);
    const summary = clipSummary(
      (indexMeta && indexMeta.summary) ||
        stripMarkdown(raw.markdown.split(/\n\n/)[1] || raw.markdown)
    );
    const page = {
      slug: raw.slug,
      title: raw.title,
      category: raw.category,
      media: inferMedia(raw.slug, raw.title, raw.markdown),
      status: status.tokens,
      statusRaw: status.raw,
      summary,
      markdown: raw.markdown,
      html: rendered.html,
      headings: rendered.headings,
      tables: rendered.tables,
      links: extractWikiLinks(raw.markdown),
      text: stripMarkdown(raw.markdown),
    };
    pages.push(page);
    pagesBySlug.set(page.slug, page);
  }

  const consensus = buildConsensus(pagesBySlug);
  const catalog = {
    title: "Top 250",
    generatedFrom: "research/wiki",
    media: MEDIA,
    categories: [
      { id: "syntheses", label: "Syntheses" },
      { id: "sources", label: "Sources" },
      { id: "concepts", label: "Concepts" },
      { id: "entities", label: "Entities" },
      { id: "index", label: "Catalog" },
    ],
    stats: {
      pages: pages.length,
      sources: pages.filter((p) => p.category === "sources").length,
      concepts: pages.filter((p) => p.category === "concepts").length,
      entities: pages.filter((p) => p.category === "entities").length,
      syntheses: pages.filter((p) => p.category === "syntheses").length,
    },
    pages: pages.map((page) => ({
      slug: page.slug,
      title: page.title,
      category: page.category,
      media: page.media,
      status: page.status,
      summary: page.summary,
      text: page.text,
    })),
    consensus,
    featured: {
      rule: "defensible-top-250",
      methods: METHOD_PAGES,
      overlap: OVERLAP_PAGES,
    },
  };

  copyStaticAssets();
  writeFile(path.join(OUT_DIR, "data", "catalog.json"), JSON.stringify(catalog));
  for (const page of pages) {
    writeFile(
      path.join(OUT_DIR, "data", "pages", `${page.slug}.json`),
      JSON.stringify({
        slug: page.slug,
        title: page.title,
        category: page.category,
        media: page.media,
        status: page.status,
        statusRaw: page.statusRaw,
        summary: page.summary,
        html: page.html,
        headings: page.headings,
        links: page.links,
      })
    );
  }

  validatePages(pages, titleBySlug);
  validateConsensus(consensus);
  validateAllowlist();

  if (!fs.existsSync(path.join(OUT_DIR, ".nojekyll"))) fail("Missing _site/.nojekyll");
  if (!fs.existsSync(path.join(OUT_DIR, "data", "catalog.json"))) fail("Missing catalog.json");

  if (errors.length) {
    console.error(`Build failed with ${errors.length} error(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
  }

  console.log(
    `Built ${pages.length} wiki pages into _site/ (${catalog.stats.sources} sources, ${catalog.stats.syntheses} syntheses).`
  );
}

build();
