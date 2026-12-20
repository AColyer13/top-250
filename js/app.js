(function () {
  "use strict";

  const app = document.getElementById("app");
  const searchInput = document.getElementById("search-input");
  const searchForm = document.getElementById("search-form");
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const pageCache = new Map();

  let catalog = null;
  let keepSearchFocus = false;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseHash() {
    const raw = (location.hash || "#/").replace(/^#/, "") || "/";
    const [pathPart, queryPart] = raw.split("?");
    const path = pathPart.replace(/\/+$/, "") || "/";
    const params = new URLSearchParams(queryPart || "");
    const parts = path.split("/").filter(Boolean);
    return { path, parts, params, query: params.get("q") || "" };
  }

  function setNav(route) {
    document.querySelectorAll(".site-nav a").forEach((link) => {
      const current = link.getAttribute("data-route") === route;
      if (current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function badges(status) {
    return (status || [])
      .map((token) => `<span class="badge ${token.toLowerCase()}">${escapeHtml(token)}</span>`)
      .join("");
  }

  function mediaLabel(id) {
    const found = (catalog.media || []).find((item) => item.id === id);
    return found ? found.label : id;
  }

  async function loadPage(slug) {
    if (pageCache.has(slug)) return pageCache.get(slug);
    const response = await fetch(`./data/pages/${encodeURIComponent(slug)}.json`);
    if (!response.ok) throw new Error("Page not found");
    const data = await response.json();
    pageCache.set(slug, data);
    return data;
  }

  function renderHome() {
    const stats = catalog.stats;
    const mediaCards = catalog.media
      .map((medium) => {
        const block = catalog.consensus[medium.id];
        const top = (block.highlights || [])
          .slice(0, 3)
          .map((item) => escapeHtml(item.title))
          .join(" · ");
        return `<a class="medium-card" href="#/medium/${medium.id}">
          <p class="kicker">${escapeHtml(medium.label)}</p>
          <h2>${block.entryCount} overlapping titles</h2>
          <p class="muted">${top || "See the opened lists."}</p>
        </a>`;
      })
      .join("");

    app.innerHTML = `
      <section class="hero">
        <p class="kicker">Opened lists only</p>
        <h1>The best books, movies, TV, albums, and games, counted across lists.</h1>
        <p class="lede">
          Top 250 is a cross-list consensus. A title enters only when it was read on an opened,
          dated list. If fewer than 250 titles meet the rule, the list stays shorter than 250.
        </p>
        <div class="stats">
          <div class="stat"><strong>${stats.pages}</strong><span>wiki pages</span></div>
          <div class="stat"><strong>${stats.sources}</strong><span>opened sources</span></div>
          <div class="stat"><strong>${stats.syntheses}</strong><span>syntheses</span></div>
          <div class="stat"><strong>5</strong><span>media</span></div>
        </div>
      </section>
      <section class="medium-grid">${mediaCards}</section>
      <section class="panel">
        <p class="kicker">Inclusion rule</p>
        <h2>A consensus slot needs two named lists</h2>
        <p class="lede">
          One list is evidence about that list’s method. Absence from a scoped list is not a vote
          against a title. Critic polls, user votes, and review scores stay side by side.
        </p>
        <p><a href="#/consensus">Read the consensus views</a> · <a href="#/wiki/defensible-top-250">Read the full rule</a></p>
      </section>
    `;
  }

  function rankPills(entry) {
    return Object.entries(entry.ranks || {})
      .filter(([header, value]) => !/^(title|album|lists|earlier row)$/i.test(header) && value && value !== "—")
      .map(([header, value]) => `<span>${escapeHtml(header)} ${escapeHtml(value)}</span>`)
      .join("");
  }

  function renderConsensus(mediumId) {
    const media = mediumId ? catalog.media.filter((item) => item.id === mediumId) : catalog.media;
    const filters = catalog.media
      .map(
        (item) =>
          `<button type="button" data-medium="${item.id}" aria-pressed="${mediumId === item.id}">${escapeHtml(
            item.label
          )}</button>`
      )
      .join("");

    const sections = media
      .map((medium) => {
        const block = catalog.consensus[medium.id];
        const tables = block.tables
          .map((table) => {
            const head = table.headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("");
            const body = table.entries
              .map((entry) => {
                const cells = table.headers
                  .map((header) => `<td>${escapeHtml(entry.ranks[header] || "")}</td>`)
                  .join("");
                return `<tr>${cells}</tr>`;
              })
              .join("");
            return `<h3>${escapeHtml(table.heading || "Comparison")}</h3>
              <div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
          })
          .join("");
        const highlights = block.highlights
          .slice(0, 8)
          .map(
            (entry) => `<article class="card">
              <h3>${escapeHtml(entry.title)}</h3>
              <p class="muted">${entry.lists} opened lists in this table set</p>
              <div class="rank-pills">${rankPills(entry)}</div>
            </article>`
          )
          .join("");
        return `<section class="panel" id="medium-${medium.id}">
          <p class="kicker">${escapeHtml(medium.label)}</p>
          <h2>${escapeHtml(block.overlapTitle)}</h2>
          <p>
            <a href="#/wiki/${block.overlapSlug}">Overlap notes</a> ·
            <a href="#/wiki/${block.methodsSlug}">List methods</a>
          </p>
          <div class="highlight-grid card-grid">${highlights}</div>
          ${tables}
        </section>`;
      })
      .join("");

    app.innerHTML = `
      <section class="hero">
        <p class="kicker">Comparison</p>
        <h1>Consensus across opened lists</h1>
        <p class="lede">
          These tables are the overlap counts recorded in the wiki. Later snapshots that the wiki
          left unrebuilt stay in the notes, not as invented columns.
        </p>
        <div class="filter-bar" id="medium-filters">
          <button type="button" data-medium="" aria-pressed="${!mediumId}">All media</button>
          ${filters}
        </div>
      </section>
      ${sections}
    `;

    document.getElementById("medium-filters").addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      const next = button.getAttribute("data-medium");
      location.hash = next ? `#/consensus/${next}` : "#/consensus";
    });
  }

  function searchScore(page, q) {
    const title = page.title.toLowerCase();
    const summary = (page.summary || "").toLowerCase();
    if (title === q) return 4;
    if (title.includes(q)) return 3;
    if (summary.includes(q)) return 2;
    return 1;
  }

  function filteredPages(state) {
    const q = (state.query || "").trim().toLowerCase();
    const category = state.params.get("category") || "";
    const medium = state.params.get("medium") || "";
    const pages = catalog.pages.filter((page) => {
      if (category && page.category !== category) return false;
      if (medium && !(page.media || []).includes(medium)) return false;
      if (!q) return true;
      const hay = `${page.title} ${page.summary} ${page.slug} ${page.text}`.toLowerCase();
      return q.split(/\s+/).every((term) => hay.includes(term));
    });
    if (!q) return pages;
    return pages.sort(
      (a, b) => searchScore(b, q) - searchScore(a, q) || a.title.localeCompare(b.title)
    );
  }

  function renderWiki(state) {
    const pages = filteredPages(state);
    const category = state.params.get("category") || "";
    const medium = state.params.get("medium") || "";
    const q = state.query || "";
    if (!keepSearchFocus && document.activeElement !== searchInput) searchInput.value = q;

    const categoryButtons = [{ id: "", label: "All kinds" }]
      .concat(catalog.categories)
      .map(
        (item) =>
          `<button type="button" data-filter="category" data-value="${item.id}" aria-pressed="${
            category === item.id
          }">${escapeHtml(item.label)}</button>`
      )
      .join("");
    const mediumButtons = [{ id: "", label: "All media" }]
      .concat(catalog.media)
      .map(
        (item) =>
          `<button type="button" data-filter="medium" data-value="${item.id}" aria-pressed="${
            medium === item.id
          }">${escapeHtml(item.label)}</button>`
      )
      .join("");

    const cards = pages
      .map(
        (page) => `<article class="card">
          <p class="meta">${escapeHtml(page.category)}${
            page.media && page.media.length ? " · " + page.media.map(mediaLabel).join(", ") : ""
          }</p>
          <h2><a class="title-link" href="#/wiki/${encodeURIComponent(page.slug)}">${escapeHtml(page.title)}</a></h2>
          <p>${badges(page.status)}</p>
          <p>${escapeHtml(page.summary)}</p>
        </article>`
      )
      .join("");

    app.innerHTML = `
      <section class="hero">
        <p class="kicker">Catalog</p>
        <h1>${state.path.startsWith("/search") ? "Search" : "Wiki"}</h1>
        <p class="lede">${pages.length} page${pages.length === 1 ? "" : "s"} match the current filters.</p>
        <div class="filter-bar" id="wiki-filters">${categoryButtons}</div>
        <div class="filter-bar" id="medium-filters">${mediumButtons}</div>
      </section>
      <section class="card-grid">${cards || `<p class="empty">No pages match that search.</p>`}</section>
    `;

    app.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const params = new URLSearchParams();
        const nextCategory =
          button.getAttribute("data-filter") === "category" ? button.getAttribute("data-value") : category;
        const nextMedium =
          button.getAttribute("data-filter") === "medium" ? button.getAttribute("data-value") : medium;
        if (q) params.set("q", q);
        if (nextCategory) params.set("category", nextCategory);
        if (nextMedium) params.set("medium", nextMedium);
        const base = state.path.startsWith("/search") ? "#/search" : "#/wiki";
        const qs = params.toString();
        location.hash = qs ? `${base}?${qs}` : base;
      });
    });
  }

  async function renderArticle(slug) {
    app.innerHTML = `<p class="loading">Opening ${escapeHtml(slug)}…</p>`;
    try {
      const page = await loadPage(slug);
      const toc = (page.headings || [])
        .filter((heading) => heading.level > 1 && heading.level < 4)
        .map((heading) => `<li><a href="#/wiki/${encodeURIComponent(slug)}?h=${encodeURIComponent(heading.id)}">${escapeHtml(heading.text)}</a></li>`)
        .join("");
      app.innerHTML = `
        <article class="article">
          <p class="kicker">${escapeHtml(page.category)}</p>
          <h1>${escapeHtml(page.title)}</h1>
          <p>${badges(page.status)}</p>
          <p class="muted">${(page.media || []).map(mediaLabel).join(" · ")}</p>
          ${toc ? `<nav class="toc" aria-label="On this page"><strong>On this page</strong><ol>${toc}</ol></nav>` : ""}
          <div class="article-body">${page.html}</div>
        </article>
      `;
      const heading = parseHash().params.get("h");
      if (heading) {
        const target = document.getElementById(heading);
        if (target) target.scrollIntoView();
      }
    } catch (error) {
      app.innerHTML = `<section class="panel"><h1>Page not found</h1><p>No wiki page is filed at <code>${escapeHtml(
        slug
      )}</code>.</p><p><a href="#/wiki">Return to the catalog</a></p></section>`;
    }
  }

  async function renderAbout() {
    const page = await loadPage("defensible-top-250");
    app.innerHTML = `
      <section class="hero">
        <p class="kicker">Method</p>
        <h1>How a Top 250 can stay defensible</h1>
        <p class="lede">
          The site does not invent ranks. It publishes the inclusion rule, the opened lists, and
          the disagreements those lists print.
        </p>
      </section>
      <article class="article">
        <div class="article-body">${page.html}</div>
      </article>
    `;
  }

  async function route() {
    if (!catalog) return;
    const state = parseHash();
    if (!keepSearchFocus) {
      header.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }

    try {
      if (state.path === "/" || state.path === "") {
        setNav("home");
        renderHome();
        return;
      }
      if (state.parts[0] === "consensus") {
        setNav("consensus");
        renderConsensus(state.parts[1] || "");
        return;
      }
      if (state.parts[0] === "medium" && state.parts[1]) {
        setNav("consensus");
        renderConsensus(state.parts[1]);
        return;
      }
      if (state.parts[0] === "wiki" && state.parts[1]) {
        setNav("wiki");
        await renderArticle(decodeURIComponent(state.parts[1]));
        return;
      }
      if (state.parts[0] === "wiki" || state.parts[0] === "search") {
        setNav("wiki");
        renderWiki(state);
        return;
      }
      if (state.parts[0] === "about") {
        setNav("about");
        await renderAbout();
        return;
      }
      setNav("");
      app.innerHTML = `<section class="panel"><h1>Not found</h1><p><a href="#/">Return home</a></p></section>`;
    } finally {
      restoreSearchFocus();
    }
  }

  function restoreSearchFocus() {
    if (!keepSearchFocus) return;
    header.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    searchInput.focus();
    const end = searchInput.value.length;
    try {
      searchInput.setSelectionRange(end, end);
    } catch (error) {
      /* Some input types do not support selection ranges. */
    }
    keepSearchFocus = false;
  }

  function liveSearch() {
    const raw = searchInput.value;
    const q = raw.trim();
    const state = parseHash();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (state.params.get("category") && (state.parts[0] === "wiki" || state.parts[0] === "search")) {
      params.set("category", state.params.get("category"));
    }
    if (state.params.get("medium") && (state.parts[0] === "wiki" || state.parts[0] === "search")) {
      params.set("medium", state.params.get("medium"));
    }
    const qs = params.toString();
    const next = q ? `#/search?${qs}` : "#/wiki";
    if (location.hash !== next) location.hash = next;
    else if (state.parts[0] === "wiki" || state.parts[0] === "search") renderWiki(parseHash());
  }

  document.getElementById("skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("main").focus();
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    liveSearch();
  });
  searchInput.addEventListener("input", () => {
    keepSearchFocus = true;
    liveSearch();
  });

  navToggle.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  window.addEventListener("hashchange", route);

  fetch("./data/catalog.json")
    .then((response) => {
      if (!response.ok) throw new Error("catalog missing");
      return response.json();
    })
    .then((data) => {
      catalog = data;
      if (!location.hash) location.hash = "#/";
      return route();
    })
    .catch(() => {
      app.innerHTML = `<section class="panel"><h1>Could not load the compiled wiki</h1><p>Run <code>node scripts/build.js</code> and open the site from <code>_site/</code>.</p></section>`;
    });
})();
