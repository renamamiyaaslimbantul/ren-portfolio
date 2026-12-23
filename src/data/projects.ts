export type ProjectCategory = "all" | "open-source" | "systems" | "fullstack" | "frontend";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  description: string;
  highlights: string[];
  role?: string;
  meta: string;
  tech: string[];
  repoUrl: string;
  repoLabel: string;
  liveUrl?: string;
  featured?: boolean;
  preview: "serein" | "secretscan" | "pesenwa" | "eventhub" | "anivault";
}

export interface PullRequest {
  number: number;
  scope: string;
  type: "feat" | "fix";
  title: string;
  mergedDate: string;
  additions: number;
  deletions: number;
  files: number;
  url: string;
}

export const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "open-source", label: "Open Source" },
  { id: "systems", label: "Systems / CLI" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "frontend", label: "Frontend" },
];

export const PROJECTS: Project[] = [
  {
    id: "serein",
    title: "Serein (Open Source Contributions)",
    subtitle: "Native Rust Discord client · ~2.5k GitHub stars",
    category: "open-source",
    categoryLabel: "Open Source",
    description:
      "Authored and merged 7 pull requests upstream into ViceVerse-cz/Serein — adding Discord Stage channel voice support, transport-only encryption compatibility, per-server profile editing, inline blurred spoiler media, and desktop platform fixes.",
    highlights: [
      "7 merged PRs totaling +13,815 / -839 lines across Rust voice, media, UI, and platform layers",
      "Built end-to-end Stage channel support (#1364) and followed up with transport-only encryption support (#1413)",
      "Shipped UX & reliability fixes including blurred spoiler previews, guild tag info popovers, taskbar tray theme sync, and silent video fallback",
    ],
    role: "External Contributor",
    meta: "Dec 2026 · 7 Merged PRs",
    tech: ["Rust", "Voice / Encryption", "Desktop UI", "Platform APIs"],
    repoUrl: "https://github.com/ViceVerse-cz/Serein/pulls?q=is%3Apr+author%3Arenamamiyaaslimbantul+is%3Amerged",
    repoLabel: "View Merged PRs",
    featured: true,
    preview: "serein",
  },
  {
    id: "secretscan",
    title: "SecretScan",
    subtitle: "Windows-first local CLI secret scanner",
    category: "systems",
    categoryLabel: "Systems / CLI",
    description:
      "Offline single-binary Go tool that detects leaked tokens, private keys, and connection strings before commit or push — with zero network calls and redacted output.",
    highlights: [
      "Combines provider regexes, Shannon entropy, assignment context, confidence scoring, and placeholder filtering",
      "Includes Git index pre-commit hook integration, YAML rules, JSON/text reporters, and unit tests across 7 internal packages",
      "Passing GitHub Actions CI with MIT license, SECURITY.md, CONTRIBUTING.md, and CHANGELOG.md",
    ],
    meta: "2026 · MIT · CI Passing",
    tech: ["Go 1.23", "CLI", "Git Hooks", "GitHub Actions"],
    repoUrl: "https://github.com/renamamiyaaslimbantul/SecretScan",
    repoLabel: "Source Code",
    preview: "secretscan",
  },
  {
    id: "pesenwa",
    title: "PesenWA",
    subtitle: "Digital menu-to-WhatsApp catalog for local culinary MSMEs",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    description:
      "Mobile-first Next.js app helping Yogyakarta food stalls turn browsing into structured WhatsApp orders, complete with printable table QR codes and a multi-tenant admin dashboard.",
    highlights: [
      "Customer flow: category tabs, live search, variant/spice modal, floating cart, and Dine-in / Takeaway / Delivery order builder",
      "Merchant /admin dashboard: multi-store switcher, stock toggles, store profile editor, and 300-DPI-ready table QR cards",
      "Auto-formats structured wa.me order messages covered by unit tests (tests/whatsapp.test.ts)",
    ],
    meta: "2026 · Micro-SaaS",
    tech: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"],
    repoUrl: "https://github.com/renamamiyaaslimbantul/PesenWA",
    repoLabel: "Source Code",
    preview: "pesenwa",
  },
  {
    id: "eventhub",
    title: "EventHub",
    subtitle: "Campus seminar & workshop registration platform",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    description:
      "Full-stack event registration app where students browse and register with seat-quota enforcement while admins manage events, rosters, and attendance states.",
    highlights: [
      "Built the PHP 8.2 native MVC REST API from scratch: custom Router, Controllers, PDO Models, and Validator/Sanitizer helpers",
      "Implemented JWT authentication (firebase/php-jwt), Role/CORS middlewares, SQL migrations, seeder, Postman collection, and smoke tests",
      "Collaborated with 3 teammates who delivered the Vite + Web Components frontend consuming the API",
    ],
    role: "Team Lead & Backend Developer",
    meta: "2026 · Team of 4",
    tech: ["PHP 8.2", "MySQL", "JWT", "Vite", "Web Components"],
    repoUrl: "https://github.com/renamamiyaaslimbantul/eventhub",
    repoLabel: "Source Code",
    preview: "eventhub",
  },
  {
    id: "anivault",
    title: "AniVault",
    subtitle: "Anime discovery SPA powered by Jikan API v4",
    category: "frontend",
    categoryLabel: "Frontend",
    description:
      "Fast, responsive dark-themed anime browser redesigned with the Midnight Archive UI — featuring debounced real-time search, layered filters, trailer modals, and local favorites.",
    highlights: [
      "Multi-facet filtering by Status, Type, and Genres with debounced API calls and skeleton loading states",
      "Detail modals with synopsis, studio metadata, scores, and embedded official YouTube trailers",
      "Persistent client-side watchlist via localStorage and deployed live on Netlify",
    ],
    meta: "2026 · Live Demo",
    tech: ["JavaScript (ES6+)", "Tailwind CSS", "Jikan API v4", "localStorage"],
    repoUrl: "https://github.com/renamamiyaaslimbantul/anivault",
    repoLabel: "Source Code",
    liveUrl: "https://aniv4ult.netlify.app/",
    preview: "anivault",
  },
];

export const SEREIN_PRS: PullRequest[] = [
  {
    number: 1413,
    scope: "voice",
    type: "fix",
    title: "support transport-only encryption on guild Stage channels",
    mergedDate: "Dec 15, 2026",
    additions: 2175,
    deletions: 156,
    files: 15,
    url: "https://github.com/ViceVerse-cz/Serein/pull/1413",
  },
  {
    number: 1404,
    scope: "video",
    type: "fix",
    title: "fall back to silent playback when audio output is unavailable",
    mergedDate: "Dec 15, 2026",
    additions: 331,
    deletions: 24,
    files: 3,
    url: "https://github.com/ViceVerse-cz/Serein/pull/1404",
  },
  {
    number: 1403,
    scope: "platform",
    type: "fix",
    title: "follow system taskbar theme for tray icon",
    mergedDate: "Dec 9, 2026",
    additions: 418,
    deletions: 69,
    files: 5,
    url: "https://github.com/ViceVerse-cz/Serein/pull/1403",
  },
  {
    number: 1346,
    scope: "ui",
    type: "fix",
    title: "show server info when clicking a guild tag",
    mergedDate: "Dec 9, 2026",
    additions: 1759,
    deletions: 45,
    files: 32,
    url: "https://github.com/ViceVerse-cz/Serein/pull/1346",
  },
  {
    number: 1381,
    scope: "ui",
    type: "feat",
    title: "render spoiler images and videos as blurred inline previews",
    mergedDate: "Dec 7, 2026",
    additions: 771,
    deletions: 76,
    files: 28,
    url: "https://github.com/ViceVerse-cz/Serein/pull/1381",
  },
  {
    number: 1364,
    scope: "voice",
    type: "feat",
    title: "support Discord Stage channels",
    mergedDate: "Dec 7, 2026",
    additions: 5577,
    deletions: 229,
    files: 44,
    url: "https://github.com/ViceVerse-cz/Serein/pull/1364",
  },
  {
    number: 1331,
    scope: "profile",
    type: "feat",
    title: "add per-server profile editing",
    mergedDate: "Dec 3, 2026",
    additions: 2784,
    deletions: 240,
    files: 28,
    url: "https://github.com/ViceVerse-cz/Serein/pull/1331",
  },
];

export const SEREIN_TOTALS = {
  prs: SEREIN_PRS.length,
  additions: SEREIN_PRS.reduce((sum, pr) => sum + pr.additions, 0),
  deletions: SEREIN_PRS.reduce((sum, pr) => sum + pr.deletions, 0),
  stars: "2,478",
};
