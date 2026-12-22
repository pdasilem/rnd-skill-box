import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { listFiles } from "../scripts/lib/tree.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS = path.join(ROOT, "src", "overlay", "skills");
const RELATIVE_FILE = /(?:\.\.\/)?[A-Za-z0-9-]+\/[A-Za-z0-9-]+\.md|\]\(([A-Za-z0-9-]+\.md)\)/g;

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "manifest.json"), "utf8"));
const flows = manifest.skills.map((s) => s.name).filter((name) => name.startsWith("flow-rnd-"));

function unknownFlows(file) {
  const text = fs.readFileSync(file, "utf8");
  return flows.filter((name) => !text.includes("`" + name + "`"));
}

function brokenLinks(rel) {
  const full = path.join(SKILLS, rel);
  const text = fs.readFileSync(full, "utf8");
  return [...text.matchAll(RELATIVE_FILE)]
    .map((match) => match[1] ?? match[0])
    .filter((target) => target.startsWith("../") || !target.includes("/"))
    .filter((target) => !fs.existsSync(path.resolve(path.dirname(full), target)))
    .map((target) => rel + " -> " + target);
}

test("the pack ships eight flows", () => {
  assert.equal(flows.length, 8);
});

test("the router names every flow", () => {
  assert.deepEqual(unknownFlows(path.join(SKILLS, "rnd-flow", "SKILL.md")), []);
});

test("the readme names every flow", () => {
  assert.deepEqual(unknownFlows(path.join(ROOT, "README.md")), []);
});

test("links between skill files resolve", () => {
  const files = listFiles(SKILLS).filter((rel) => rel.endsWith(".md"));
  assert.deepEqual(files.flatMap(brokenLinks), []);
});
