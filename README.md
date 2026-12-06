# p4cketw0lf — macOS Software Showcase

A lightweight, zero-build static website for GitHub Pages showcasing native macOS apps—starting with **FolioRun**.

## Structure

- `index.html` — Main showcase hub page (automatically reads featured & catalog apps from `data/projects.js`).
- `apps/foliorun/index.html` — Dedicated FolioRun landing page with real macOS screenshot gallery (Organize, Saved & Scheduled, History & Undo) with click-to-zoom lightbox, feature breakdown, install steps, privacy summary, and FAQ.
- `data/projects.js` — Central project catalog. Add new apps here to list them on the home page automatically.
- `assets/css/styles.css` — Shared responsive design system with Light & Dark mode.
- `assets/js/site.js` — Theme switcher, catalog renderer, live GitHub Releases version/DMG updater, and interactive preview controls.
- `assets/images/` — App icons and favicons (`foliorun-icon.png`, `favicon.png`).

## Preview Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Adding More Apps Later

1. Drop the app's PNG icon into `assets/images/<app-slug>-icon.png`.
2. Add a new project entry to `window.SITE_PROJECTS` in `data/projects.js`.
3. Duplicate `apps/foliorun/index.html` to `apps/<app-slug>/index.html` and customize the copy and features.

## Publishing to GitHub Pages

1. Push this repository to GitHub (for a root user site at `https://p4cketw0lf.github.io`, name the repository `p4cketw0lf.github.io`; or any repo name for `https://p4cketw0lf.github.io/<repo-name>/`).
2. Make the repository public when ready to publish on GitHub Free, then enable **Settings → Pages → Source: Deploy from a branch (`main` / `/ (root)`)**.
3. Once the `FolioRun` repository is public, the site automatically fetches the latest release version tag and `.dmg` download link from the GitHub Releases API (falling back to the values in `data/projects.js` otherwise).
