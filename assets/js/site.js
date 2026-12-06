(function () {
  "use strict";

  /* ---------- Theme Switcher ---------- */
  const THEME_KEY = "p4cketw0lf_theme";
  const root = document.documentElement;

  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.innerHTML =
        theme === "dark"
          ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
          : `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    }
  }

  applyTheme(getPreferredTheme());

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(getPreferredTheme());

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        const next =
          root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }

    // Footer year
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Home page dynamic catalog rendering
    renderHomeCatalog();

    // Live GitHub release check (fails silently if repo is still private or rate-limited)
    hydrateLatestReleases();

    // Screenshot tabs & click-to-zoom lightbox
    initShowcaseTabs();
    initLightbox();
  });

  function renderHomeCatalog() {
    const spotlightListEl = document.getElementById("featured-list");
    const gridEl = document.getElementById("apps-grid");
    if (!spotlightListEl && !gridEl) return;

    const projects = window.SITE_PROJECTS || [];
    const featuredApps = projects.filter((p) => p.featured);
    const otherApps = projects.filter((p) => !p.featured);

    if (spotlightListEl && featuredApps.length) {
      spotlightListEl.innerHTML = featuredApps
        .map(
          (app) => `
      <article class="spotlight-card">
        <div>
          <div class="app-identity">
            <img class="app-icon-lg" src="${app.icon}" alt="${app.name} app icon" />
            <div>
              <h3 class="app-title">${app.name}</h3>
              <div class="app-meta-row">
                <span class="pill pill-accent" data-release-version="${app.repo}">${app.version}</span>
                <span class="pill">${app.platform}</span>
                <span class="pill pill-mint">${app.signed}</span>
              </div>
            </div>
          </div>
          <p class="app-summary">${app.summary}</p>
          <ul class="checklist">
            ${app.highlights
              .map(
                (item) => `
              <li>
                <span class="check-icon" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </span>
                <span>${item}</span>
              </li>`
              )
              .join("")}
          </ul>
          <div class="spotlight-actions">
            <a class="btn btn-primary" href="${app.pageUrl}">
              Explore ${app.shortName || app.name}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a class="btn btn-secondary" href="${app.dmgUrl}" data-release-dmg="${app.repo}">
              Download DMG
            </a>
            <a class="btn btn-secondary" href="${app.repoUrl}" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
        ${
          app.previewImage
            ? `<a class="spotlight-shot" href="${app.pageUrl}" aria-label="View ${app.name} screenshots and details">
          <img src="${app.previewImage}" alt="${app.name} macOS app interface screenshot" />
        </a>`
            : `<a class="card" href="${app.pageUrl}" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:14px;padding:32px;background:var(--bg);border-radius:var(--radius-lg);border:1px solid var(--border-strong);">
          <img src="${app.icon}" alt="${app.name} app icon" style="width:112px;height:112px;border-radius:24px;" />
          <div style="font-weight:700;font-size:16px;">${app.name}</div>
          <div style="font-size:13.5px;color:var(--text-secondary);max-width:280px;">${app.tagline}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;">
            <span class="pill">${app.stack}</span>
            <span class="pill">${app.downloadSize}</span>
          </div>
        </a>`
        }
      </article>`
        )
        .join("");
    }

    if (gridEl) {
      const section = document.getElementById("more-apps-section");
      if (otherApps.length === 0) {
        if (section) section.style.display = "none";
      } else {
        if (section) section.style.display = "";
        gridEl.innerHTML = otherApps
          .map(
            (app) => `
          <a class="card" href="${app.pageUrl}">
            <div class="app-identity" style="margin-bottom: 12px;">
              <img src="${app.icon}" alt="${app.name} icon" style="width:48px;height:48px;border-radius:12px;" />
              <div>
                <h3 style="margin:0;">${app.name}</h3>
                <span style="font-size:12.5px;color:var(--text-muted);">${app.platform} · ${app.version}</span>
              </div>
            </div>
            <p>${app.tagline}</p>
          </a>`
          )
          .join("");
      }
    }
  }

  function hydrateLatestReleases() {
    const repos = new Set();
    document
      .querySelectorAll("[data-release-version], [data-release-dmg]")
      .forEach((el) => {
        const repo =
          el.getAttribute("data-release-version") ||
          el.getAttribute("data-release-dmg");
        if (repo) repos.add(repo);
      });

    repos.forEach((repo) => {
      fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json" },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!data || !data.tag_name) return;
          document
            .querySelectorAll(`[data-release-version="${repo}"]`)
            .forEach((el) => {
              el.textContent = data.tag_name;
            });

          const dmgAsset = (data.assets || []).find((a) =>
            a.name.toLowerCase().endsWith(".dmg")
          );
          if (dmgAsset && dmgAsset.browser_download_url) {
            document
              .querySelectorAll(`[data-release-dmg="${repo}"]`)
              .forEach((el) => {
                el.setAttribute("href", dmgAsset.browser_download_url);
              });
          }
        })
        .catch(() => {
          // Graceful fallback to static version/URL in data/projects.js
        });
    });
  }

  function initShowcaseTabs() {
    const tabButtons = document.querySelectorAll(".showcase-tab");
    if (!tabButtons.length) return;

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-tab");
        tabButtons.forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        document.querySelectorAll(".tab-panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === `panel-${target}`);
        });
      });
    });
  }

  function initLightbox() {
    const triggers = document.querySelectorAll("[data-lightbox]");
    if (!triggers.length) return;

    const overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Screenshot preview");
    overlay.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="Close preview">&times;</button>
      <div class="lightbox-content">
        <img src="" alt="" />
        <div class="lightbox-caption"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    const imgEl = overlay.querySelector("img");
    const capEl = overlay.querySelector(".lightbox-caption");
    const closeBtn = overlay.querySelector(".lightbox-close");

    function close() {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }

    triggers.forEach((el) => {
      el.addEventListener("click", function () {
        const src = el.getAttribute("data-lightbox");
        const caption = el.getAttribute("data-caption") || "";
        imgEl.src = src;
        imgEl.alt = caption || "FolioRun screenshot";
        capEl.textContent = caption;
        overlay.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("open")) close();
    });
  }
})();
