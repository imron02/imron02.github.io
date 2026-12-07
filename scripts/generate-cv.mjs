#!/usr/bin/env node
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

import { experience } from "../src/data/experience.ts";
import { profile } from "../src/data/profile.ts";
import { projects } from "../src/data/projects.ts";
import { skillCategories } from "../src/data/skills.ts";
import { CV_PATH } from "../src/lib/cv.ts";

const execFileAsync = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = path.join(root, "public", CV_PATH);
const displayFontPath = path.join(
  root,
  "node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
);
const sansFontPath = path.join(
  root,
  "node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
);
const monoFontPath = path.join(
  root,
  "node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
);
const displayFontUrl = pathToFileURL(displayFontPath).href;
const sansFontUrl = pathToFileURL(sansFontPath).href;
const monoFontUrl = pathToFileURL(monoFontPath).href;

/** Curated CV selection. Content still comes from `src/data/projects.ts`. */
const CV_PROJECT_IDS = ["q001", "q002", "q003", "q019"];
const EXPECTED_PAGES = 2;

const chromeCandidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);

const HTML_ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
}

function displayUrl(href) {
  return href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function humanizeDate(value) {
  if (value.toUpperCase() === "PRESENT") return "Present";
  return value.toLowerCase().replace(/\b[a-z]/g, (character) => character.toUpperCase());
}

function dateRange(item) {
  return `${humanizeDate(item.start)} – ${humanizeDate(item.end)}`;
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function titleCase(value) {
  const acronyms = new Map([
    ["ai", "AI"],
    ["api", "API"],
    ["ui", "UI"],
    ["ux", "UX"],
  ]);

  return value
    .toLowerCase()
    .split(/\s+/)
    .map((word) => acronyms.get(word) ?? `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(" ");
}

function roleTitle(item) {
  return item.role.replace(/\s*·\s*(Part-time|Freelance)$/i, "");
}

function roleMeta(item) {
  if (item.active) return "Current · Full-time";
  if (/part-time/i.test(item.role)) return "Part-time";
  if (/freelance/i.test(item.role)) return "Freelance";
  if (item.parallel) return "Contract";
  return "Full-time";
}

const CONTACT_ICONS = {
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>',
  github:
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path>',
  linkedin:
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle>',
  globe:
    '<circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path>',
};

function contactIcon(name) {
  const pathData = CONTACT_ICONS[name] ?? CONTACT_ICONS.globe;
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${pathData}</svg>`;
}

function renderContacts() {
  const items = [
    { icon: "mail", value: profile.email, href: `mailto:${profile.email}` },
    { icon: "globe", value: displayUrl(profile.website), href: profile.website },
    ...profile.socials
      .filter((social) => social.label !== "Email")
      .map((social) => ({
        icon: social.label.toLowerCase(),
        value: displayUrl(social.href),
        href: social.href,
      })),
  ];

  return items
    .map((item) => {
      const content = `${contactIcon(item.icon)}<span>${escapeHtml(item.value)}</span>`;
      return item.href
        ? `<a class="contact-item" href="${escapeHtml(item.href)}">${content}</a>`
        : `<span class="contact-item">${content}</span>`;
    })
    .join("");
}

function renderStats() {
  const years = profile.yearsOfExperience.replace(/\s*years?/i, "").trim();
  const stats = [
    { value: `${years} Years`, label: "Production Engineering" },
    { value: `${projects.length} Shipped`, label: "Web & Mobile Products" },
    {
      value: profile.preferredStack.replace(/\s*\/\s*/g, " · "),
      label: "Design Systems & UI Craft",
    },
  ];

  return stats
    .map(
      (stat) => `<div class="metric">
        <p class="metric-value">${escapeHtml(stat.value)}</p>
        <p class="metric-label">${escapeHtml(stat.label)}</p>
      </div>`,
    )
    .join("");
}

function sectionHead(title, note, id) {
  return `<div class="section-head">
    <h2${id ? ` id="${escapeHtml(id)}"` : ""}>${escapeHtml(title)}</h2>
    <span>${escapeHtml(note)}</span>
  </div>`;
}

function renderExperiencePageOne() {
  return experience
    .slice(0, 4)
    .map((item, index) => {
      const achievements =
        index === 0 && item.achievements?.length
          ? `<ul class="achievements">${item.achievements
              .slice(0, 4)
              .map((entry) => `<li>${escapeHtml(entry)}</li>`)
              .join("")}</ul>`
          : "";

      return `<article class="role">
        <div class="role-date">
          <span class="role-dates">${escapeHtml(dateRange(item))}</span>
          <span class="${item.active ? "role-current" : ""}">${escapeHtml(roleMeta(item))}</span>
        </div>
        <div class="role-body">
          <h3 class="role-title">${escapeHtml(roleTitle(item))}<span class="role-company"> — ${escapeHtml(item.company)}</span></h3>
          ${item.summary ? `<p class="role-summary">${escapeHtml(item.summary)}</p>` : ""}
          ${achievements}
          <div class="tech-chips">${item.technologies
            .map((technology) => `<span class="tech-chip">${escapeHtml(technology)}</span>`)
            .join("")}</div>
        </div>
      </article>`;
    })
    .join("");
}

function renderEarlierExperience() {
  return experience
    .slice(4)
    .map(
      (item) => `<div class="earlier-row">
        <span class="earlier-date">${escapeHtml(dateRange(item))}</span>
        <div class="earlier-role">
          <strong>${escapeHtml(roleTitle(item))}</strong>
          <span> — ${escapeHtml(item.company)}</span>
        </div>
        <span class="earlier-stack">${item.technologies.map(escapeHtml).join(" · ")}</span>
      </div>`,
    )
    .join("");
}

function getCvProjects() {
  return CV_PROJECT_IDS.map((id) => {
    const project = projects.find((entry) => entry.id === id);
    if (!project) {
      throw new Error(`Unknown CV project id: ${id}. Check CV_PROJECT_IDS.`);
    }
    return project;
  });
}

function renderProjects() {
  return getCvProjects()
    .map((project) => {
      const link = project.demoUrl
        ? `<a class="project-link" href="${escapeHtml(project.demoUrl)}">${escapeHtml(displayUrl(project.demoUrl))}</a>`
        : `<span class="project-state">Ongoing</span>`;

      return `<article class="project-card">
        <div class="project-head">
          <h3>${escapeHtml(project.title)}</h3>
          ${link}
        </div>
        <p class="project-sector">${escapeHtml(project.sector)}</p>
        <p class="project-copy">${escapeHtml(project.summary ?? project.description)}</p>
        <div class="tech-chips">${project.technologies
          .map((technology) => `<span class="tech-chip">${escapeHtml(technology)}</span>`)
          .join("")}</div>
      </article>`;
    })
    .join("");
}

function renderSkills() {
  return skillCategories
    .map(
      (category) => `<div class="skill-row">
        <h3>${escapeHtml(category.id === "exploration" ? "AI Exploration" : titleCase(category.title))}</h3>
        <p>${category.artifacts.map((artifact) => escapeHtml(artifact.name)).join(", ")}</p>
      </div>`,
    )
    .join("");
}

const CV_STYLES = `
@font-face {
  font-family: "CV Display";
  src: url("${displayFontUrl}") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}

@font-face {
  font-family: "CV Sans";
  src: url("${sansFontUrl}") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}

@font-face {
  font-family: "CV Mono";
  src: url("${monoFontUrl}") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}

:root {
  --paper: #faf8ff;
  --surface: #ffffff;
  --surface-low: #f2f3ff;
  --ink: #131b2e;
  --ink-soft: #434655;
  --muted: #747686;
  --line: #c4c5d7;
  --blue: #1d4ed8;
  --blue-soft: #cad3ff;
  --teal: #006a63;
  --teal-soft: #99efe5;
}

* {
  box-sizing: border-box;
}

html {
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

body {
  margin: 0;
  background: #e9ecf7;
  color: var(--ink);
  font-family: "CV Sans", sans-serif;
  font-size: 9.6pt;
  line-height: 1.48;
  text-rendering: optimizeLegibility;
}

a {
  color: inherit;
  text-decoration: none;
}

main {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8mm;
  padding: 8mm 0;
}

.sheet {
  display: flex;
  flex-direction: column;
  gap: 6mm;
  width: 210mm;
  height: 297mm;
  padding: 14mm 15mm;
  background: var(--paper);
  break-after: page;
  page-break-after: always;
}

.sheet:last-child {
  break-after: auto;
  page-break-after: auto;
}

/* Masthead */
.masthead {
  border-bottom: 1px solid var(--line);
  padding-bottom: 3.5mm;
}

.masthead-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8mm;
}

.identity {
  display: flex;
  align-items: flex-start;
  gap: 4mm;
}

.monogram {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 12mm;
  height: 12mm;
  border-radius: 1mm;
  background: var(--blue);
  color: #ffffff;
  font-family: "CV Display", sans-serif;
  font-size: 12pt;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.identity-copy {
  display: flex;
  flex-direction: column;
  gap: 1.2mm;
}

.name {
  margin: 0;
  font-family: "CV Display", sans-serif;
  font-size: 26pt;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
}

.role-line {
  margin: 0;
  color: var(--blue);
  font-family: "CV Display", sans-serif;
  font-size: 12pt;
  font-weight: 600;
  line-height: 1.2;
}

.tagline {
  max-width: 120mm;
  margin: 0;
  color: var(--ink-soft);
  font-size: 9.4pt;
  line-height: 1.4;
  text-wrap: pretty;
}

.masthead-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.8mm;
  padding-top: 1mm;
  color: var(--muted);
  font-family: "CV Mono", monospace;
  font-size: 7.2pt;
  letter-spacing: 0.05em;
  text-align: right;
  text-transform: uppercase;
  white-space: nowrap;
}

.contact-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2mm 4mm;
  margin-top: 3.5mm;
  border-top: 1px solid var(--line);
  padding-top: 2.5mm;
}

.contact-item {
  display: inline-flex;
  align-items: center;
  gap: 1.5mm;
  color: var(--ink-soft);
  font-family: "CV Mono", monospace;
  font-size: 6.8pt;
  line-height: 1.2;
}

.contact-item svg {
  width: 3.2mm;
  height: 3.2mm;
  flex: 0 0 auto;
  fill: none;
  stroke: var(--blue);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

/* Metrics */
.metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 3mm;
}

.metric {
  display: flex;
  flex-direction: column;
  gap: 0.8mm;
  border: 1px solid var(--line);
  border-radius: 1mm;
  padding: 3mm;
  background: var(--surface-low);
}

.metric-value {
  margin: 0;
  color: var(--ink);
  font-family: "CV Display", sans-serif;
  font-size: 15pt;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.metric:nth-child(3) .metric-value {
  color: var(--blue);
}

.metric-label {
  margin: 0;
  color: var(--ink-soft);
  font-family: "CV Mono", monospace;
  font-size: 6.4pt;
  letter-spacing: 0.08em;
  line-height: 1.3;
  text-transform: uppercase;
}

/* Sections */
.section {
  display: flex;
  flex-direction: column;
  gap: 4mm;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 5mm;
  border-bottom: 1px solid var(--line);
  padding-bottom: 1.5mm;
}

.section-head h2 {
  margin: 0;
  font-family: "CV Display", sans-serif;
  font-size: 10.5pt;
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1.2;
  text-transform: uppercase;
}

.section-head span {
  color: var(--muted);
  font-family: "CV Mono", monospace;
  font-size: 6.8pt;
  letter-spacing: 0.05em;
  text-align: right;
  text-transform: uppercase;
}

.lede {
  margin: 0;
  color: var(--ink-soft);
  font-size: 9.9pt;
  line-height: 1.55;
  text-wrap: pretty;
}

/* Experience */
.role {
  display: grid;
  grid-template-columns: 37mm minmax(0, 1fr);
  gap: 8mm;
  border-bottom: 1px solid var(--line);
  padding-bottom: 4mm;
  break-inside: avoid;
}

.role:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.role-date {
  display: flex;
  flex-direction: column;
  gap: 0.8mm;
  color: var(--muted);
  font-family: "CV Mono", monospace;
  font-size: 6.8pt;
  letter-spacing: 0.05em;
  line-height: 1.35;
  text-transform: uppercase;
}

.role-dates {
  color: var(--blue);
  font-weight: 600;
}

.role-current {
  color: var(--teal);
}

.role-body {
  display: flex;
  flex-direction: column;
  gap: 2.4mm;
}

.role-title {
  margin: 0;
  font-family: "CV Display", sans-serif;
  font-size: 10.3pt;
  font-weight: 600;
  line-height: 1.3;
}

.role-company {
  color: var(--ink-soft);
  font-weight: 400;
}

.role-summary {
  margin: 0;
  color: var(--ink-soft);
  font-size: 9.1pt;
  line-height: 1.5;
  text-wrap: pretty;
}

.achievements {
  display: flex;
  flex-direction: column;
  gap: 1mm;
  margin: 0;
  padding-left: 4mm;
  color: var(--ink);
  font-size: 8.9pt;
  line-height: 1.45;
}

.achievements li::marker {
  color: var(--blue);
}

.tech-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2mm;
  margin-top: 0.5mm;
}

.tech-chip {
  border: 1px solid var(--line);
  border-radius: 0.8mm;
  padding: 0.6mm 1.8mm;
  background: var(--surface-low);
  color: var(--ink-soft);
  font-family: "CV Mono", monospace;
  font-size: 6.5pt;
  line-height: 1.2;
}

/* Earlier experience */
.earlier-list {
  display: flex;
  flex-direction: column;
  gap: 4mm;
}

.earlier-row {
  display: grid;
  grid-template-columns: 37mm minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 5mm;
  border-bottom: 1px solid var(--line);
  padding-bottom: 3mm;
}

.earlier-row:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.earlier-date {
  color: var(--blue);
  font-family: "CV Mono", monospace;
  font-size: 6.8pt;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.earlier-role {
  font-family: "CV Display", sans-serif;
  font-size: 8.8pt;
  line-height: 1.3;
}

.earlier-role strong {
  font-weight: 600;
}

.earlier-role span {
  color: var(--ink-soft);
  font-family: "CV Sans", sans-serif;
}

.earlier-stack {
  color: var(--muted);
  font-family: "CV Mono", monospace;
  font-size: 6.8pt;
  line-height: 1.35;
  text-align: right;
}

/* Projects */
.project-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4mm;
}

.project-card {
  display: flex;
  flex-direction: column;
  gap: 2.2mm;
  min-height: 55mm;
  border: 1px solid var(--line);
  border-radius: 1mm;
  padding: 4mm;
  background: var(--surface);
  break-inside: avoid;
}

.project-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 3mm;
}

.project-head h3 {
  margin: 0;
  font-family: "CV Display", sans-serif;
  font-size: 10.4pt;
  font-weight: 600;
  line-height: 1.25;
}

.project-link,
.project-state {
  flex: 0 0 auto;
  color: var(--blue);
  font-family: "CV Mono", monospace;
  font-size: 6.4pt;
  line-height: 1.2;
}

.project-state {
  color: var(--teal);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.project-sector {
  margin: 0;
  color: var(--teal);
  font-family: "CV Mono", monospace;
  font-size: 6.4pt;
  letter-spacing: 0.06em;
  line-height: 1.25;
  text-transform: uppercase;
}

.project-copy {
  margin: 0;
  color: var(--ink-soft);
  font-size: 8.7pt;
  line-height: 1.5;
  text-wrap: pretty;
}

.project-card .tech-chips {
  margin-top: auto;
}

/* Skills */
.skill-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6.5mm 9mm;
}

.skill-row {
  display: flex;
  flex-direction: column;
  gap: 0.8mm;
}

.skill-row h3 {
  margin: 0;
  font-family: "CV Display", sans-serif;
  font-size: 9pt;
  font-weight: 600;
  line-height: 1.25;
}

.skill-row p {
  margin: 0;
  color: var(--ink-soft);
  font-size: 8.2pt;
  line-height: 1.5;
  text-wrap: pretty;
}

/* Footer */
.page-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5mm;
  margin-top: auto;
  border-top: 1px solid var(--line);
  padding-top: 2mm;
  color: var(--muted);
  font-family: "CV Mono", monospace;
  font-size: 6.8pt;
  letter-spacing: 0.04em;
}

@media print {
  @page {
    size: A4;
    margin: 0;
  }

  body {
    background: #ffffff;
  }

  main {
    display: block;
    padding: 0;
  }

  .sheet {
    margin: 0;
    border: 0;
  }
}
`;

function buildHtml() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="author" content="${escapeHtml(profile.name)}" />
    <meta name="description" content="Curriculum vitae for ${escapeHtml(profile.name)}." />
    <title>${escapeHtml(profile.name)} — Curriculum Vitae</title>
    <style>
      ${CV_STYLES}
    </style>
  </head>
  <body>
    <main>
      <article class="sheet">
        <header class="masthead">
          <div class="masthead-top">
            <div class="identity">
              <div class="monogram" aria-hidden="true">${escapeHtml(initials(profile.name))}</div>
              <div class="identity-copy">
                <h1 class="name">${escapeHtml(profile.name)}</h1>
                <p class="role-line">${escapeHtml(profile.title)}</p>
                <p class="tagline">${escapeHtml(profile.tagline)}</p>
              </div>
            </div>
            <div class="masthead-meta">
              <span>${escapeHtml(profile.locationShort)} · ${escapeHtml(profile.utcOffsetLabel)}</span>
            </div>
          </div>
          <nav class="contact-strip" aria-label="Contact links">${renderContacts()}</nav>
        </header>

        <section class="metrics" aria-label="Career highlights">${renderStats()}</section>

        <section class="section" aria-labelledby="profile-heading">
          ${sectionHead("Profile", `${profile.currentFocus} · ${profile.alignment}`, "profile-heading")}
          <p class="lede">${escapeHtml(profile.aboutIntro)} ${escapeHtml(profile.bio)}</p>
        </section>

        <section class="section" aria-labelledby="experience-heading">
          ${sectionHead("Work Experience", "Recent First", "experience-heading")}
          <div class="role-list">${renderExperiencePageOne()}</div>
        </section>

        <footer class="page-footer">
          <span>${escapeHtml(profile.name)} · ${escapeHtml(profile.title)}</span>
          <span>Page 1 of 2</span>
        </footer>
      </article>

      <article class="sheet">
        <section class="section" aria-labelledby="earlier-heading">
          ${sectionHead("Earlier Experience", "2013 – 2018", "earlier-heading")}
          <div class="earlier-list">${renderEarlierExperience()}</div>
        </section>

        <section class="section" aria-labelledby="projects-heading">
          ${sectionHead("Selected Projects", "Production & R&D", "projects-heading")}
          <div class="project-grid">${renderProjects()}</div>
        </section>

        <section class="section" aria-labelledby="skills-heading">
          ${sectionHead("Technical Skills", "Production Stack", "skills-heading")}
          <div class="skill-grid">${renderSkills()}</div>
        </section>

        <footer class="page-footer">
          <span>${escapeHtml(profile.name)} · ${escapeHtml(displayUrl(profile.socials[0].href))}</span>
          <span>Page 2 of 2</span>
        </footer>
      </article>
    </main>
  </body>
</html>`;
}

function findChrome() {
  const match = chromeCandidates.find((candidate) => existsSync(candidate));
  if (!match) {
    throw new Error("Chrome/Chromium not found. Set CHROME_PATH to a Chrome executable and retry.");
  }
  return match;
}

async function main() {
  for (const requiredFont of [displayFontPath, sansFontPath, monoFontPath]) {
    if (!existsSync(requiredFont)) {
      throw new Error(`Missing font file: ${requiredFont}. Run pnpm install first.`);
    }
  }

  const chrome = findChrome();
  const tempDir = await mkdtemp(path.join(tmpdir(), "imron-cv-"));
  const htmlPath = path.join(tempDir, "cv.html");
  const pdfPath = path.join(tempDir, "cv.pdf");

  try {
    await writeFile(htmlPath, buildHtml(), "utf8");
    console.log(`Rendering ${path.relative(root, outputPath)}...`);

    await execFileAsync(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--disable-extensions",
        "--hide-scrollbars",
        "--allow-file-access-from-files",
        "--force-color-profile=srgb",
        "--run-all-compositor-stages-before-draw",
        "--no-pdf-header-footer",
        "--virtual-time-budget=5000",
        `--print-to-pdf=${pdfPath}`,
        pathToFileURL(htmlPath).href,
      ],
      { timeout: 120_000, maxBuffer: 10 * 1024 * 1024 },
    );

    const pdf = await readFile(pdfPath);
    if (pdf.subarray(0, 5).toString("latin1") !== "%PDF-") {
      throw new Error("Chrome did not produce a valid PDF.");
    }

    const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) ?? []).length;
    if (pages !== EXPECTED_PAGES) {
      throw new Error(`Expected ${EXPECTED_PAGES} pages, got ${pages}. Check sheet overflow.`);
    }

    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, pdf);

    const { size } = await stat(outputPath);
    console.log(
      `Wrote ${path.relative(root, outputPath)} (${pages} page${pages === 1 ? "" : "s"}, ${Math.round(size / 1024)} KB)`,
    );
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
