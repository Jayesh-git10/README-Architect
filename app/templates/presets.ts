import { READMESection } from "../types";

export interface PresetTemplate {
  name: string;
  description: string;
  sections: READMESection[];
}

export const PRESET_TEMPLATES: Record<string, PresetTemplate> = {
  saas: {
    name: "SaaS Product (FinTrack)",
    description: "A modern Fintech analytics platform with interactive dashboards, API tables, and architecture diagrams.",
    sections: [
      {
        id: "sec-info",
        type: "project-info",
        title: "Project Header",
        isOpen: true,
        data: {
          title: "FinTrack Dashboard",
          subtitle: "An elegant, production-ready SaaS fintech application with real-time transaction tracking, predictive analytics, and automated reporting.",
          logoUrl: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=150&h=150&fit=crop&q=80",
          logoAlign: "center",
          logoSize: "100",
          bannerUrl: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=1200&h=400&fit=crop&q=80",
          websiteUrl: "https://fintrack.example.com",
          demoUrl: "https://demo.fintrack.example.com",
        },
      },
      {
        id: "sec-badges",
        type: "badges",
        title: "Badges",
        isOpen: false,
        data: {
          items: [
            { label: "Build", value: "passing", color: "emerald", style: "flat-square", link: "" },
            { label: "Version", value: "v2.1.0", color: "blue", style: "flat-square", link: "" },
            { label: "License", value: "MIT", color: "zinc", style: "flat-square", link: "" },
            { label: "Vercel", value: "deployed", color: "black", style: "flat-square", link: "https://vercel.com" },
          ],
        },
      },
      {
        id: "sec-tech",
        type: "tech-stack",
        title: "Technology Stack",
        isOpen: false,
        data: {
          displayStyle: "badges",
          categories: [
            {
              name: "Frontend",
              items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Recharts"],
            },
            {
              name: "Backend & DB",
              items: ["Node.js", "Prisma ORM", "PostgreSQL", "Redis"],
            },
            {
              name: "DevOps & Analytics",
              items: ["Docker", "Vercel", "GitHub Actions", "Stripe API"],
            },
          ],
        },
      },
      {
        id: "sec-features",
        type: "features",
        title: "Key Features",
        isOpen: false,
        data: {
          displayStyle: "cards",
          items: [
            { title: "Real-time Charting", desc: "Interactive charts for profit margins, income, and spending logs utilizing Recharts.", icon: "📈" },
            { title: "Multi-currency Support", desc: "Automated forex currency conversion with hourly rate updates via integration with exchange rate APIs.", icon: "💱" },
            { title: "Secure Stripe Billing", desc: "Pre-integrated subscription structures (Basic, Pro, Enterprise) using Stripe Checkout and customer portal.", icon: "💳" },
            { title: "Smart Auto-Categorization", desc: "Machine Learning model that auto-tags bank statement entries into standard accounting buckets.", icon: "🧠" },
          ],
        },
      },
      {
        id: "sec-install",
        type: "installation",
        title: "Getting Started",
        isOpen: false,
        data: {
          prerequisites: "Node.js v18+ and PostgreSQL database instance are required.",
          steps: [
            { title: "Clone the Repository", cmd: "git clone https://github.com/your-username/fintrack.git\ncd fintrack" },
            { title: "Install Dependencies", cmd: "npm install" },
            { title: "Environment Variables setup", cmd: "cp .env.example .env\n# Update local database connection strings in .env" },
            { title: "Database Migration & Seed", cmd: "npx prisma migrate dev\nnpx prisma db seed" },
          ],
          envVars: "DATABASE_URL=\"postgresql://johndoe:mypassword@localhost:5432/fintrack\"\nNEXTAUTH_SECRET=\"your-nextauth-secret-here\"\nSTRIPE_SECRET_KEY=\"sk_test_...\"",
        },
      },
      {
        id: "sec-api",
        type: "api-table",
        title: "API Reference",
        isOpen: false,
        data: {
          endpoints: [
            { method: "GET", path: "/api/v1/transactions", desc: "Fetches a paginated list of transactions.", request: "Query: ?page=1&limit=20", response: "200 OK: { data: Transaction[], total: number }" },
            { method: "POST", path: "/api/v1/transactions", desc: "Creates a new transaction entry.", request: "JSON: { amount: number, category: string, date: string }", response: "201 Created: { transaction: Transaction }" },
            { method: "DELETE", path: "/api/v1/transactions/:id", desc: "Deletes a specific transaction.", request: "Params: id", response: "200 OK: { success: true }" },
          ],
        },
      },
      {
        id: "sec-screenshots",
        type: "screenshots",
        title: "Screenshots & Demos",
        isOpen: false,
        data: {
          layout: "grid",
          items: [
            { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&q=80", caption: "FinTrack Main Dashboard view displaying charts and totals." },
            { url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=80", caption: "Detailed transaction history analysis filters and settings." },
          ],
        },
      },
      {
        id: "sec-mermaid",
        type: "mermaid",
        title: "System Flowchart",
        isOpen: false,
        data: {
          chartType: "flowchart",
          syntax: `graph TD
    User([User Client]) -->|1. Submit Transaction| WebApp[Next.js App Router]
    WebApp -->|2. Check Authentication| NextAuth[NextAuth.js]
    NextAuth -->|Authorized| DB[(PostgreSQL Database)]
    WebApp -->|3. Sync Event| Stripe[Stripe Webhook Portal]
    Stripe -->|4. Update Subscription| DB`,
        },
      },
      {
        id: "sec-license",
        type: "contributing-license",
        title: "Contributing & License",
        isOpen: false,
        data: {
          contributingText: "We welcome pull requests! For major changes, please open an issue first to discuss what you would like to change. Please update tests as appropriate.",
          licenseType: "MIT",
          authorName: "FinTrack Inc.",
          licenseText: "Copyright (c) 2026 FinTrack Inc. Permission is hereby granted, free of charge, to any person obtaining a copy...",
        },
      },
    ],
  },
  sdk: {
    name: "Open Source Library (QueryBuilder)",
    description: "Ideal for npm packages and tools, focusing on installation, quick examples, features, and API tables.",
    sections: [
      {
        id: "sdk-info",
        type: "project-info",
        title: "Project Header",
        isOpen: true,
        data: {
          title: "react-dynamic-query-builder",
          subtitle: "A high-performance, type-safe, and fully customizable drag-and-drop query builder component for React applications.",
          logoUrl: "",
          logoAlign: "left",
          logoSize: "80",
          bannerUrl: "",
          websiteUrl: "https://querybuilder.org",
          demoUrl: "https://codesandbox.io/s/react-query-builder",
        },
      },
      {
        id: "sdk-badges",
        type: "badges",
        title: "Badges",
        isOpen: false,
        data: {
          items: [
            { label: "npm", value: "v1.4.2", color: "red", style: "flat-square", link: "" },
            { label: "downloads", value: "45k/month", color: "blue", style: "flat-square", link: "" },
            { label: "coverage", value: "98%", color: "emerald", style: "flat-square", link: "" },
            { label: "size", value: "12kb gzipped", color: "violet", style: "flat-square", link: "" },
          ],
        },
      },
      {
        id: "sdk-tech",
        type: "tech-stack",
        title: "Technologies",
        isOpen: false,
        data: {
          displayStyle: "badges",
          categories: [
            { name: "Core Stack", items: ["React", "TypeScript", "Rollup", "ESLint"] },
            { name: "Testing", items: ["Jest", "Testing Library"] },
          ],
        },
      },
      {
        id: "sdk-features",
        type: "features",
        title: "Core Advantages",
        isOpen: false,
        data: {
          displayStyle: "list",
          items: [
            { title: "No Dependencies", desc: "Super lightweight bundle size with zero external npm dependencies.", icon: "⚡" },
            { title: "Full Keyboard Navigation", desc: "Built with accessibility in mind, conforming fully to WAI-ARIA standards.", icon: "⌨️" },
            { title: "Themeable", desc: "Easily style using standard CSS variables, CSS modules, or Tailwind class mappings.", icon: "🎨" },
          ],
        },
      },
      {
        id: "sdk-install",
        type: "installation",
        title: "Installation",
        isOpen: false,
        data: {
          prerequisites: "React 16.8+ (with Hooks support).",
          steps: [
            { title: "npm package manager", cmd: "npm install react-dynamic-query-builder" },
            { title: "yarn package manager", cmd: "yarn add react-dynamic-query-builder" },
          ],
          envVars: "",
        },
      },
      {
        id: "sdk-usage",
        type: "usage",
        title: "Basic Usage",
        isOpen: false,
        data: {
          description: "Getting up and running with a simple query tree structure.",
          steps: [
            {
              title: "Import and render the Component",
              desc: "Import both the Provider and the VisualBuilder into your page layout.",
              code: `import { QueryBuilder, Field } from 'react-dynamic-query-builder';
import '@import "react-dynamic-query-builder/dist/style.css";'

const fields: Field[] = [
  { name: 'firstName', label: 'First Name', type: 'string' },
  { name: 'age', label: 'Age', type: 'number' }
];

export default function App() {
  return (
    <QueryBuilder 
      fields={fields} 
      onChange={(query) => console.log(query)} 
    />
  );
}`,
            },
          ],
        },
      },
      {
        id: "sdk-license",
        type: "contributing-license",
        title: "License",
        isOpen: false,
        data: {
          contributingText: "To contribute, please fork the repo, create a feature branch, commit your changes, and make a PR.",
          licenseType: "MIT",
          authorName: "John Doe",
          licenseText: "Copyright (c) 2026 John Doe...",
        },
      },
    ],
  },
  cli: {
    name: "CLI Tool (csv-to-sqlite)",
    description: "Focused on speed, commands usage syntax, argument options list, and system design pipelines.",
    sections: [
      {
        id: "cli-info",
        type: "project-info",
        title: "Project Header",
        isOpen: true,
        data: {
          title: "csv-to-sqlite-cli",
          subtitle: "An ultra-fast CLI tool written in Python to load massive CSV datasets directly into optimized SQLite database targets with automatic schema parsing.",
          logoUrl: "",
          logoAlign: "left",
          logoSize: "100",
          bannerUrl: "",
          websiteUrl: "",
          demoUrl: "",
        },
      },
      {
        id: "cli-badges",
        type: "badges",
        title: "Badges",
        isOpen: false,
        data: {
          items: [
            { label: "Python", value: "3.9+", color: "green", style: "flat-square", link: "" },
            { label: "pypi", value: "v1.0.3", color: "orange", style: "flat-square", link: "" },
            { label: "downloads", value: "100k+", color: "blue", style: "flat-square", link: "" },
          ],
        },
      },
      {
        id: "cli-tech",
        type: "tech-stack",
        title: "Built With",
        isOpen: false,
        data: {
          displayStyle: "badges",
          categories: [
            { name: "Framework", items: ["Python", "Pandas", "Click", "SQLite3"] },
          ],
        },
      },
      {
        id: "cli-install",
        type: "installation",
        title: "Installation",
        isOpen: false,
        data: {
          prerequisites: "Python 3.9+ with pip installed.",
          steps: [
            { title: "Install from PyPI", cmd: "pip install csv-to-sqlite-cli" },
            { title: "Verify Installation", cmd: "csv-sqlite --help" },
          ],
          envVars: "",
        },
      },
      {
        id: "cli-usage",
        type: "usage",
        title: "Command Execution Reference",
        isOpen: false,
        data: {
          description: "Perform quick conversions from standard terminal prompts.",
          steps: [
            {
              title: "Basic Conversion",
              desc: "Convert raw csv files into sqlite db table structures.",
              code: "csv-sqlite convert --file transactions.csv --db records.sqlite --table history",
            },
            {
              title: "Automated Primary Indexing",
              desc: "Add primary indices or multi-column searches automatically during import.",
              code: "csv-sqlite convert --file users.csv --db records.sqlite --table users --index user_id",
            },
          ],
        },
      },
      {
        id: "cli-license",
        type: "contributing-license",
        title: "License & Author",
        isOpen: false,
        data: {
          contributingText: "Fork this repository, create your branch, and make your contribution. Please write pytest modules for new parser additions.",
          licenseType: "Apache 2.0",
          authorName: "DataOps Collective",
          licenseText: "Copyright 2026 DataOps Collective. Licensed under the Apache License...",
        },
      },
    ],
  },
};
