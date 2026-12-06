# p4cketw0lf | macOS Software Showcase

A lightweight, zero-build static website for GitHub Pages showcasing native macOS apps, including **FolioRun** and **EchoHop**.

## Structure

- `index.html`: Main showcase hub page (automatically reads featured and catalog apps from `data/projects.js`).
- `apps/foliorun/index.html`: Dedicated FolioRun landing page with macOS screenshot gallery (Organize, Saved & Scheduled, History & Undo), click-to-zoom lightbox, feature breakdown, install steps, privacy summary, and FAQ.
- `apps/echohop/index.html`: Dedicated EchoHop landing page with Ping Monitor screenshot showcase, feature breakdown, install steps, privacy summary, and FAQ.
- `data/projects.js`: Central project catalog. Add new apps here to list them on the home page automatically.
- `assets/css/styles.css`: Shared responsive design system with Light and Dark mode.
- `assets/js/site.js`: Theme switcher, catalog renderer, live GitHub Releases version/DMG updater, and screenshot lightbox.
- `assets/images/`: App icons, favicons, and full-resolution macOS screenshots.

## Preview Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Adding More Apps Later

1. Drop the app's PNG icon into `assets/images/<app-slug>-icon.png`.
2. Add a new project entry to `window.SITE_PROJECTS` in `data/projects.js`.
3. Duplicate an existing app page to `apps/<app-slug>/index.html` and customize the copy and features.

## Publishing to GitHub Pages

1. Push this repository to GitHub (for a root user site at `https://p4cketw0lf.github.io`, name the repository `p4cketw0lf.github.io`; or any repo name for `https://p4cketw0lf.github.io/<repo-name>/`).
2. Make the repository public when ready to publish on GitHub Free, then enable **Settings -> Pages -> Source: Deploy from a branch (`main` / `/ (root)`)**.
3. Once each app repository is public, the site automatically fetches the latest release version tag and `.dmg` download link from the GitHub Releases API (falling back to the values in `data/projects.js` otherwise).
