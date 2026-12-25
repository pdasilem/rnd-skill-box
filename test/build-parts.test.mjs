import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { isReferenceOnly } from "../scripts/lib/manifest.mjs";
import { formatReport } from "../scripts/lib/report.mjs";
import { authorDiff, git } from "../scripts/lib/source.mjs";

function repoWith(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rndsb-test-"));
  git(dir, ["init", "-q"]);
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text);
  }
  git(dir, ["add", "-A"]);
  git(dir, ["-c", "user.name=t", "-c", "user.email=t@localhost", "commit", "-qm", "x"]);
  return { dir, sha: git(dir, ["rev-parse", "HEAD"]).trim() };
}

test("a source used only by assembled skills is reference only", () => {
  const entries = [
    { name: "a", overlay: true, assembledFrom: [{ source: "x", path: "p" }, { source: "y", path: "p" }] },
    { name: "b", from: { source: "y", path: "q" } },
  ];
  assert.equal(isReferenceOnly(entries, "x"), true);
  assert.equal(isReferenceOnly(entries, "y"), false);
});

test("the author diff compares the built skill with the author's text", () => {
  const { dir, sha } = repoWith({ "skills/a/SKILL.md": "one\ntwo\n", "skills/a/same.md": "same\n" });
  const built = fs.mkdtempSync(path.join(os.tmpdir(), "rndsb-test-"));
  fs.writeFileSync(path.join(built, "SKILL.md"), "one\nthree\n");
  fs.writeFileSync(path.join(built, "same.md"), "same\n");
  const diff = authorDiff({ gitDir: dir, base: sha, parts: [{ path: "skills/a", to: "" }], builtPath: built });
  assert.ok(diff.includes("-two"));
  assert.ok(diff.includes("+three"));
  assert.ok(!diff.includes("same.md"));
  assert.ok(!diff.includes(built));
  fs.rmSync(dir, { recursive: true });
  fs.rmSync(built, { recursive: true });
});

test("the author diff of an unchanged skill is empty", () => {
  const { dir, sha } = repoWith({ "skills/a/SKILL.md": "one\n" });
  const built = fs.mkdtempSync(path.join(os.tmpdir(), "rndsb-test-"));
  fs.writeFileSync(path.join(built, "SKILL.md"), "one\n");
  assert.equal(authorDiff({ gitDir: dir, base: sha, parts: [{ path: "skills/a", to: "" }], builtPath: built }), "");
  fs.rmSync(dir, { recursive: true });
  fs.rmSync(built, { recursive: true });
});

test("the author diff covers parts put into the skill and a single file", () => {
  const { dir, sha } = repoWith({ "skills/a/SKILL.md": "one\n", "tasks/t.md": "old\n", "agents/x.md": "agent\n" });
  const built = fs.mkdtempSync(path.join(os.tmpdir(), "rndsb-test-"));
  fs.mkdirSync(path.join(built, "tasks"));
  fs.writeFileSync(path.join(built, "SKILL.md"), "one\n");
  fs.writeFileSync(path.join(built, "tasks", "t.md"), "new\n");
  fs.writeFileSync(path.join(built, "x.md"), "changed\n");
  const skill = authorDiff({ gitDir: dir, base: sha, parts: [{ path: "skills/a", to: "" }, { path: "tasks", to: "tasks" }], builtPath: built });
  assert.ok(skill.includes("-old") && skill.includes("+new"));
  const agent = authorDiff({ gitDir: dir, base: sha, parts: [{ path: "agents/x.md", to: "" }], builtPath: path.join(built, "x.md") });
  assert.ok(agent.includes("-agent") && agent.includes("+changed"));
  fs.rmSync(dir, { recursive: true });
  fs.rmSync(built, { recursive: true });
});

test("the report lists the difference of every skill from its author", () => {
  const report = formatReport({
    version: "1.0.0",
    sources: [],
    changes: [],
    unshipped: new Map(),
    assembled: [],
    authorDiffs: [{ name: "a", diff: "-two\n+three" }, { name: "b", diff: "" }],
    own: ["skills/c"],
  });
  assert.ok(report.includes("## Отличия от текста автора"));
  assert.ok(report.includes("### a"));
  assert.ok(report.includes("+three"));
  assert.ok(report.includes("- skills/c"));
  assert.ok(/### b\n\nОтличий нет\./.test(report));
});
