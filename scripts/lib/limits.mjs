export const SKILL_BYTE_LIMIT = 6144;

export function skillSizeError(name, text) {
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes <= SKILL_BYTE_LIMIT) return null;
  return "skills/" + name + ": SKILL.md is " + bytes + " bytes, the limit is " + SKILL_BYTE_LIMIT;
}
