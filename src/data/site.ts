export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: "github" | "discord" | "email" | "linkedin";
}

export const SITE = {
  name: "Ren",
  fullHandle: "renamamiyaaslimbantul",
  role: "Informatics Student & Software Developer",
  location: "Yogyakarta, ID",
  availability: "Open to internships & collaborations",
  title: "Ren — Software Developer",
  description:
    "Portfolio of Ren, an informatics student and developer building reliable tools across Rust open source, Go security CLIs, and full-stack web apps.",
  headline: "I build reliable software across systems, web, and developer tooling.",
  intro:
    "Informatics student shipping practical code — from merged Rust features in Serein and a zero-telemetry Go secret scanner to full-stack web applications.",
  githubUrl: "https://github.com/renamamiyaaslimbantul",
  // Drop in your email or LinkedIn URL anytime to surface them in the Contact section
  email: "",
  linkedinUrl: "",
  discordUrl: "https://discord.com/users/1196410251784757261",
  socials: [
    {
      label: "GitHub",
      handle: "@renamamiyaaslimbantul",
      href: "https://github.com/renamamiyaaslimbantul",
      icon: "github",
    },
    {
      label: "Discord",
      handle: "Direct message",
      href: "https://discord.com/users/1196410251784757261",
      icon: "discord",
    },
  ] satisfies SocialLink[],
} as const;

export const STACK_GROUPS = [
  {
    category: "Languages",
    items: ["Rust", "Go", "TypeScript", "JavaScript (ES6+)", "PHP 8.2", "Python"],
  },
  {
    category: "Frontend",
    items: ["Next.js 15", "React 19", "Astro", "Tailwind CSS", "Web Components", "Vite"],
  },
  {
    category: "Backend & Data",
    items: ["REST APIs", "Native MVC (PSR-4)", "MySQL / MariaDB", "PDO", "JWT Auth", "LocalStorage"],
  },
  {
    category: "Tooling & Security",
    items: ["Git Hooks", "GitHub Actions CI", "Secret Scanning", "Unit Testing", "Postman", "Netlify"],
  },
] as const;
