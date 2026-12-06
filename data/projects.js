/**
 * Central project catalog for p4cketw0lf's macOS Software Showcase.
 *
 * To add a new app later:
 * 1. Add a new object to SITE_PROJECTS below.
 * 2. Place its icon in assets/images/<slug>-icon.png.
 * 3. Create apps/<slug>/index.html (you can duplicate an existing app page as a starting point).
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
  {
    id: "echohop",
    name: "EchoHop",
    tagline: "Continuous multi-target ping monitoring and visual traceroute for macOS.",
    summary:
      "A native macOS network diagnostics app built with Swift and SwiftUI. Monitor multiple hosts with live sparklines, interactive Swift Charts latency telemetry, packet logs, and hop-by-hop visual traceroute mapping without root privileges.",
    category: "Utilities · Network Diagnostics",
    platform: "macOS 14+ · Apple Silicon",
    stack: "Swift · SwiftUI",
    version: "v1.0.0",
    downloadSize: "2.6 MB",
    signed: "Apple Signed & Notarized",
    privacy: "Unprivileged ICMP · Zero Tracking",
    icon: "assets/images/echohop-icon.png",
    previewImage: "assets/images/screenshots/echohop-main.png",
    pageUrl: "apps/echohop/",
    repo: "p4cketw0lf/EchoHop",
    repoUrl: "https://github.com/p4cketw0lf/EchoHop",
    releaseUrl: "https://github.com/p4cketw0lf/EchoHop/releases/latest",
    dmgUrl: "https://github.com/p4cketw0lf/EchoHop/releases/download/v1.0.0/EchoHop-1.0.0-arm64.dmg",
    featured: true,
    status: "available",
    highlights: [
      "Native unprivileged ICMPv4 & ICMPv6 engine (no root required)",
      "Multi-target ping monitor with live sparklines & jitter metrics",
      "Interactive Swift Charts latency graphs (1m to 24h) & CSV/JSON export",
      "Visual traceroute with GeoIP/ASN enrichment & MapKit route map",
    ],
  },
  {
    id: "cache-inspector",
    name: "Content Caching Inspector",
    shortName: "Inspector",
    tagline: "Monitor and inspect Apple's macOS Content Caching service.",
    summary:
      "A native macOS SwiftUI app that monitors Apple's Content Caching (AssetCache) service, visualizes 24h to 30d bandwidth and cache hit-rate metrics with Swift Charts, and safely inspects cached App Store apps, OS updates, system assets, and Aerials directly from disk.",
    category: "Utilities · System & Server",
    platform: "macOS 14+ · Universal",
    stack: "Swift · SwiftUI",
    version: "v1.0.0",
    downloadSize: "3.5 MB",
    signed: "Apple Signed & Notarized",
    privacy: "Read-Only · Zero Tracking",
    icon: "assets/images/cache-inspector-icon.png",
    previewImage: "assets/images/screenshots/cacheinspector-overview.png",
    pageUrl: "apps/cache-inspector/",
    repo: "p4cketw0lf/CacheServerInspector",
    repoUrl: "https://github.com/p4cketw0lf/CacheServerInspector",
    releaseUrl: "https://github.com/p4cketw0lf/CacheServerInspector/releases/latest",
    dmgUrl: "https://github.com/p4cketw0lf/CacheServerInspector/releases/download/v1.0.0/CacheServerInspector-1.0.0.dmg",
    featured: true,
    status: "available",
    highlights: [
      "Live AssetCache status, capacity gauge, and category donut chart",
      "Searchable cached items inventory with App Store & OS catalog matching",
      "Swift Charts bandwidth & request analytics over 24h, 7d, and 30d",
      "Safe read-only database inspection with optional SMAppService helper",
    ],
  },
];
