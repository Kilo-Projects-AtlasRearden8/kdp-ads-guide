import { readFileSync, existsSync, readdirSync } from "node:fs";
import { strict as assert } from "node:assert";
import { test } from "node:test";

const ROOT = process.cwd();

function read(path) {
  return readFileSync(path, "utf8");
}

const REQUIRED_DOCS = [
  "docs/campaign-setup.md",
  "docs/keyword-selection.md",
  "docs/budget-caps.md",
  "docs/reading-reports.md",
];

const STATIC_PAGES = ["static/index.html", "static/campaign-planner.html"];

test("README.md exists", () => {
  assert.ok(existsSync("README.md"), "README.md must exist");
});

test("README.md has a Usage section", () => {
  const readme = read("README.md");
  assert.ok(/^#+\s*Usage$/m.test(readme), "README.md must have a Usage heading");
});

test("README.md has copy-paste commands", () => {
  const readme = read("README.md");
  const codeBlocks = readme.match(/```[\s\S]*?```/g) || [];
  assert.ok(codeBlocks.length >= 1, "README must contain copy-paste code blocks");
});

test("LICENSE exists with exact copyright line", () => {
  assert.ok(existsSync("LICENSE"), "LICENSE must exist");
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must contain exact copyright line"
  );
});

test("README credits Asdale Dynamics, LLC", () => {
  const readme = read("README.md");
  assert.ok(
    /Asdale Dynamics, LLC/.test(readme),
    "README must credit Asdale Dynamics, LLC"
  );
});

test("all required docs exist", () => {
  for (const doc of REQUIRED_DOCS) {
    assert.ok(existsSync(doc), `${doc} must exist`);
  }
});

test("there are 3 or more docs", () => {
  const docs = readdirSync("docs").filter((f) => f.endsWith(".md"));
  assert.ok(docs.length >= 3, `expected 3+ docs, found ${docs.length}`);
});

test("docs total at least 3000 words", () => {
  let total = 0;
  for (const doc of REQUIRED_DOCS) {
    const text = read(doc);
    const words = text.split(/\s+/).filter((w) => w.length > 0);
    total += words.length;
  }
  assert.ok(total >= 3000, `docs must total 3000+ words, found ${total}`);
});

test("no stubs, TODOs, or placeholders in docs", () => {
  const patterns = [/TODO/i, /FIXME/i, /placeholder/i, /XXX/i, /lorem ipsum/i];
  for (const doc of REQUIRED_DOCS) {
    const text = read(doc);
    for (const pat of patterns) {
      assert.ok(!pat.test(text), `${doc} contains placeholder text matching ${pat}`);
    }
  }
});

test("static pages exist", () => {
  for (const page of STATIC_PAGES) {
    assert.ok(existsSync(page), `${page} must exist`);
  }
});

function linksResolve(pagePath) {
  const html = read(pagePath);
  const baseDir = pagePath.split("/").slice(0, -1).join("/");
  const links = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  const missing = [];
  for (const link of links) {
    if (link.startsWith("http") || link.startsWith("#")) continue;
    const target = baseDir ? `${baseDir}/${link}` : link;
    if (!existsSync(target)) missing.push(link);
  }
  return missing;
}

test("static index links resolve to existing files", () => {
  const missing = linksResolve("static/index.html");
  assert.ok(
    missing.length === 0,
    `links in static/index.html point to missing files: ${missing.join(", ")}`
  );
});

test("static planner links resolve to existing files", () => {
  const missing = linksResolve("static/campaign-planner.html");
  assert.ok(
    missing.length === 0,
    `links in static/campaign-planner.html point to missing files: ${missing.join(", ")}`
  );
});

test("idea.md exists with VERDICT: BUILD", () => {
  assert.ok(existsSync("idea.md"), "idea.md must exist");
  const idea = read("idea.md");
  assert.ok(/^VERDICT: BUILD$/m.test(idea), "idea.md must end with VERDICT: BUILD");
});

test("README.md has required quality sections", () => {
  const readme = read("README.md");
  const required = [
    "What this is",
    "What's inside",
    "Usage",
    "Who this is for",
    "Credit",
    "License",
  ];
  for (const section of required) {
    assert.ok(
      new RegExp(`^#+\\s*${section.replace(/\*/g, "\\*")}`, "m").test(readme),
      `README.md must have a "${section}" section`
    );
  }
});
