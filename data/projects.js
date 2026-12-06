/**
 * Central project catalog for p4cketw0lf's macOS Software Showcase.
 *
 * To add a new app later:
 * 1. Add a new object to SITE_PROJECTS below.
 * 2. Place its icon in assets/images/<slug>-icon.png.
 * 3. Create apps/<slug>/index.html (you can duplicate apps/foliorun/index.html as a starting point).
 */

window.SITE_CONFIG = {
  brand: "p4cketw0lf",
  tagline: "Independent macOS software crafted with Swift & SwiftUI.",
  githubUser: "p4cketw0lf",
  githubUrl: "https://github.com/p4cketw0lf",
  year: new Date().getFullYear(),
};

window.SITE_PROJECTS = [
  {
    id: "foliorun",
    name: "FolioRun",
    tagline: "Automatic, safe folder organization for macOS.",
    summary:
      "Organize Downloads, Desktop, Documents, or any custom folder by file type, either as a one-time cleanup or on a recurring schedule, with Dry Run previews, Always Ignore rules, a menu bar companion, and one-click Undo.",
    category: "Productivity · File Management",
    platform: "macOS 14+",
    stack: "Swift · SwiftUI",
    version: "v1.0.3",
    downloadSize: "990 KB",
    signed: "Apple Signed & Notarized",
    privacy: "100% Local · Zero Tracking",
    icon: "assets/images/foliorun-icon.png",
    previewImage: "assets/images/screenshots/foliorun-organize.png",
    pageUrl: "apps/foliorun/",
    repo: "p4cketw0lf/FolioRun",
    repoUrl: "https://github.com/p4cketw0lf/FolioRun",
    releaseUrl: "https://github.com/p4cketw0lf/FolioRun/releases/latest",
    dmgUrl: "https://github.com/p4cketw0lf/FolioRun/releases/download/v1.0.3/FolioRun.dmg",
    featured: true,
    status: "available",
    highlights: [
      "Multi-folder selection & custom extension presets",
      "Dry Run preview before a single file moves",
      "One-time runs or native LaunchAgent schedules",
      "Full move history with instant one-click Undo",
    ],
  },
];
