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
const fontPath = path.join(
  root,
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
);
const fontUrl = pathToFileURL(fontPath).href;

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

function renderExperience() {
  return experience
    .map((item) => {
      const achievements = item.achievements?.length
        ? `<ul>${item.achievements.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul>`
        : "";
      return `<article class="entry">
        <div class="entry-head">
          <div>
            <h3 class="entry-title">${escapeHtml(item.role)}</h3>
            <p class="company">${escapeHtml(item.company)}</p>
          </div>
          <p class="dates">${escapeHtml(humanizeDate(item.start))} – ${escapeHtml(humanizeDate(item.end))}</p>
        </div>
        <p class="stack">${item.technologies.map(escapeHtml).join(" · ")}</p>
        ${item.summary ? `<p>${escapeHtml(item.summary)}</p>` : ""}
        ${achievements}
      </article>`;
    })
    .join("");
}

function renderProjects() {
  const projectsById = new Map(projects.map((project) => [project.id, project]));
  const experienceProjectIds = [
    ...new Set(experience.map((item) => item.projectId).filter(Boolean)),
  ];
  const selectedProjects = experienceProjectIds.map((id) => projectsById.get(id)).filter(Boolean);

  return selectedProjects
    .map(
      (project) => `<article class="project">
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-meta">${escapeHtml(project.sector)}</p>
        <p>${escapeHtml(project.summary ?? project.description)}</p>
        <p class="stack">${project.technologies.map(escapeHtml).join(" · ")}</p>
      </article>`,
    )
    .join("");
}

function renderSkills() {
  return skillCategories
    .map(
      (category) => `<div class="skill-row">
        <p class="skill-label">${escapeHtml(category.tabLabel.toLowerCase())}</p>
        <p class="skill-list">${category.artifacts.map((artifact) => escapeHtml(artifact.name)).join(" · ")}</p>
      </div>`,
    )
    .join("");
}

function renderContacts() {
  const socials = profile.socials
    .filter((social) => social.label !== "Email")
    .map(
      (social) => `<a href="${escapeHtml(social.href)}">${escapeHtml(displayUrl(social.href))}</a>`,
    )
    .join("");

  return `<a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>
    <span>${escapeHtml(profile.locationShort)} · ${escapeHtml(profile.utcOffsetLabel)}</span>
    ${socials}`;
}

const CV_STYLES = `
@font-face {
  font-family: "CV Sans";
  src: url("${fontUrl}") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}

@page {
  size: A4;
  margin: 13mm 14mm 12mm;
}

:root {
  --ink: #121522;
  --muted: #5a6072;
  --line: #d9dce6;
  --accent: #b0175a;
  --accent-soft: #fce8f0;
  --paper: #ffffff;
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
  background: var(--paper);
  color: var(--ink);
  font-family: "CV Sans", "Helvetica Neue", Arial, sans-serif;
  font-size: 9.4pt;
  line-height: 1.42;
}

a {
  color: inherit;
  text-decoration: none;
}

.header {
  display: flex;
  justify-content: space-between;
  gap: 20mm;
  border-bottom: 2px solid var(--ink);
  padding-bottom: 5mm;
}

.name {
  margin: 0;
  font-size: 25pt;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
}

.role {
  margin: 2mm 0 0;
  color: var(--accent);
  font-size: 9pt;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.contact {
  display: grid;
  align-content: start;
  gap: 1mm;
  min-width: 58mm;
  color: var(--muted);
  font-size: 8.4pt;
  text-align: right;
}

.contact a {
  color: var(--ink);
}

.summary {
  margin: 5mm 0 0;
  font-size: 10pt;
  line-height: 1.5;
}

.meta {
  margin: 2.5mm 0 0;
  color: var(--muted);
  font-size: 8.3pt;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.section {
  margin-top: 6mm;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 3mm;
  margin: 0 0 3mm;
  color: var(--accent);
  font-size: 9pt;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.section-title::after {
  flex: 1;
  height: 1px;
  background: var(--line);
  content: "";
}

.entry {
  break-inside: avoid;
  margin-bottom: 3.2mm;
  border-bottom: 1px solid var(--line);
  padding-bottom: 3.2mm;
}

.entry:last-child {
  margin-bottom: 0;
  border-bottom: 0;
  padding-bottom: 0;
}

.entry-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8mm;
}

.entry-title {
  margin: 0;
  font-size: 10.6pt;
  font-weight: 700;
}

.company {
  margin: 0.6mm 0 0;
  color: var(--accent);
  font-size: 9pt;
  font-weight: 600;
}

.dates {
  margin: 0;
  color: var(--muted);
  font-size: 8.2pt;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
}

.stack {
  margin: 1.8mm 0 0;
  color: var(--muted);
  font-size: 8.1pt;
}

.entry p {
  margin: 1.8mm 0 0;
}

.entry ul {
  margin: 1.4mm 0 0;
  padding-left: 4.2mm;
}

.entry li {
  margin: 0.7mm 0;
}

.projects {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3mm 7mm;
}

.project {
  break-inside: avoid;
  border-left: 2px solid var(--accent-soft);
  padding-left: 3mm;
}

.project h3 {
  margin: 0;
  font-size: 9.8pt;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.project-meta {
  margin: 0.8mm 0 0;
  color: var(--accent);
  font-size: 8pt;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.project p {
  margin: 1.2mm 0 0;
}

.skills {
  display: grid;
  gap: 1.8mm;
}

.skill-row {
  display: grid;
  grid-template-columns: 30mm 1fr;
  gap: 3mm;
  break-inside: avoid;
}

.skill-label {
  margin: 0;
  color: var(--accent);
  font-size: 8.4pt;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.skill-list {
  margin: 0;
  font-size: 8.8pt;
}

.footer {
  display: flex;
  justify-content: space-between;
  margin-top: 6mm;
  border-top: 1px solid var(--line);
  padding-top: 2.5mm;
  color: var(--muted);
  font-size: 7.6pt;
}
`;

function buildHtml() {
  const generated = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());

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
    <header class="header">
      <div>
        <h1 class="name">${escapeHtml(profile.name)}</h1>
        <p class="role">${escapeHtml(profile.title)}</p>
      </div>
      <div class="contact">${renderContacts()}</div>
    </header>

    <p class="summary">
      ${escapeHtml(profile.aboutIntro)} ${escapeHtml(profile.tagline)}
    </p>
    <p class="meta">
      ${escapeHtml(profile.yearsOfExperience)} experience · ${escapeHtml(profile.currentFocus)} · ${escapeHtml(profile.workMode)} · ${escapeHtml(profile.availability)}
    </p>

    <section class="section">
      <h2 class="section-title">Experience</h2>
      ${renderExperience()}
    </section>

    <section class="section">
      <h2 class="section-title">Selected Projects</h2>
      <div class="projects">${renderProjects()}</div>
    </section>

    <section class="section">
      <h2 class="section-title">Skills</h2>
      <div class="skills">${renderSkills()}</div>
    </section>

    <footer class="footer">
      <span>${escapeHtml(profile.name)} · ${escapeHtml(profile.title)}</span>
      <span>Generated from imron02.github.io · ${escapeHtml(generated)}</span>
    </footer>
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
  if (!existsSync(fontPath)) {
    throw new Error(`Missing font file: ${fontPath}. Run pnpm install first.`);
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
    if (pages < 1) {
      throw new Error("Generated PDF has no pages.");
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
