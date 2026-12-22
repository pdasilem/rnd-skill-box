import assert from "node:assert/strict";
import test from "node:test";
import { SKILL_BYTE_LIMIT, skillSizeError } from "../scripts/lib/limits.mjs";

test("accepts a skill at the limit", () => {
  assert.equal(skillSizeError("a", "x".repeat(SKILL_BYTE_LIMIT)), null);
});

test("rejects a skill over the limit and names both sizes", () => {
  const error = skillSizeError("a", "x".repeat(SKILL_BYTE_LIMIT + 1));
  assert.ok(error.includes("skills/a"));
  assert.ok(error.includes(String(SKILL_BYTE_LIMIT + 1)));
  assert.ok(error.includes(String(SKILL_BYTE_LIMIT)));
});

test("counts bytes, not characters", () => {
  assert.notEqual(skillSizeError("a", "я".repeat(SKILL_BYTE_LIMIT / 2 + 1)), null);
});
