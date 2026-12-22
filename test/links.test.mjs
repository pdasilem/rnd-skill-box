import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { listFiles } from "../scripts/lib/tree.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS = path.join(ROOT, "skills");
const RELATIVE_LINK = /\]\((?!https?:|#|\.\/src\/)([^)\s#]+\.md)(?:#[^)]*)?\)|`(\.\.\/[a-z0-9-]+\/[A-Za-z0-9-]+\.md)`/g;
const SKILL_FILE = /`((?:references|scripts|assets)\/[A-Za-z0-9_./-]+\.[a-z]+)`/g;
const PACK_NAME = /`((?:flow-)?rnd-[a-z-]+[a-z])`/g;
const FOREIGN = /sdlcsb|sdlc-skill-box|context-mode|haft_|compound-engineering|\bce-[a-z]+|mattpocock|lfg\b/i;

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "manifest.json"), "utf8"));
const flows = manifest.skills.map((s) => s.name).filter((name) => name.startsWith("flow-rnd-"));
const shipped = new Set([...manifest.skills, ...manifest.agents].map((s) => s.name));
const texts = ["skills", "agents"].flatMap((dir) =>
  listFiles(path.join(ROOT, dir)).map((rel) => ({ rel: dir + "/" + rel, text: fs.readFileSync(path.join(ROOT, dir, rel), "utf8") })),
);
const markdown = texts.filter((file) => file.rel.endsWith(".md"));

function unknownFlows(file) {
  const text = fs.readFileSync(file, "utf8");
  return flows.filter((name) => !text.includes("`" + name + "`"));
}

function missing(file, pattern, rootOf) {
  return [...file.text.matchAll(pattern)]
    .map((match) => match[1] ?? match[2])
    .filter((target) => !fs.existsSync(path.resolve(rootOf(file.rel), target)))
    .map((target) => file.rel + " -> " + target);
}

const ownDir = (rel) => path.dirname(path.join(ROOT, rel));
const skillRoot = (rel) => path.join(ROOT, ...rel.split("/").slice(0, 2));

test("the pack ships eight flows", () => {
  assert.equal(flows.length, 8);
});

test("the router names every flow", () => {
  assert.deepEqual(unknownFlows(path.join(SKILLS, "rnd-flow", "SKILL.md")), []);
});

test("the readme names every skill", () => {
  const text = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
  assert.deepEqual([...shipped].filter((name) => !text.includes("`" + name + "`")), []);
});

test("links between skill files resolve", () => {
  assert.deepEqual(markdown.flatMap((file) => missing(file, RELATIVE_LINK, ownDir)), []);
});

test("files a skill names exist in that skill", () => {
  const files = markdown.filter((file) => file.rel.startsWith("skills/"));
  assert.deepEqual(files.flatMap((file) => missing(file, SKILL_FILE, skillRoot)), []);
});

test("every named skill of the pack is shipped", () => {
  const unknown = texts.flatMap((file) =>
    [...file.text.matchAll(PACK_NAME)].filter((match) => !shipped.has(match[1])).map((match) => file.rel + " -> " + match[1]),
  );
  assert.deepEqual(unknown, []);
});

test("no shipped file names another pack", () => {
  assert.deepEqual(texts.filter((file) => FOREIGN.test(file.text)).map((file) => file.rel + ": " + FOREIGN.exec(file.text)[0]), []);
});
