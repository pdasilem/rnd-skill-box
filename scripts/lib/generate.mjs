const REPOSITORY = "https://github.com/pdasilem/rnd-skill-box";
const AUTHOR = { name: "pdasilem", url: "https://github.com/pdasilem" };
const DESCRIPTION = "R&D skill box: from a question to a decision by the First Principles Framework (FPF) cycle, with hypotheses, evidence and decisions kept as records.";
const KEYWORDS = ["rnd", "research", "skills", "hypothesis", "evidence", "decision"];

export const GENERATED_FILES = [
  ".claude-plugin/plugin.json",
  ".claude-plugin/marketplace.json",
  ".codex-plugin/plugin.json",
  ".agents/plugins/marketplace.json",
  "gemini-extension.json",
];

export function generateManifests(version) {
  const base = {
    name: "rndsb",
    version,
    description: DESCRIPTION,
    author: AUTHOR,
    homepage: REPOSITORY,
    repository: REPOSITORY,
    license: "GPL-3.0",
    keywords: KEYWORDS,
  };
  const files = {};
  files[".claude-plugin/plugin.json"] = base;
  files[".claude-plugin/marketplace.json"] = {
    name: "rnd-skill-box",
    description: DESCRIPTION,
    owner: { name: AUTHOR.name },
    plugins: [{ name: "rndsb", source: "./", description: DESCRIPTION, version }],
  };
  files[".codex-plugin/plugin.json"] = {
    ...base,
    skills: "./skills/",
    interface: {
      displayName: "RnD Skill Box",
      shortDescription: "Hypotheses, evidence, decisions",
      longDescription: DESCRIPTION,
      developerName: AUTHOR.name,
      category: "Developer Tools",
      capabilities: [],
    },
  };
  files[".agents/plugins/marketplace.json"] = {
    name: "rnd-skill-box",
    interface: { displayName: "RnD Skill Box" },
    plugins: [
      {
        name: "rndsb",
        source: { source: "local", path: "./" },
        policy: { installation: "AVAILABLE", authentication: "ON_INSTALL" },
        category: "Developer Tools",
      },
    ],
  };
  files["gemini-extension.json"] = { name: "rndsb", version, description: DESCRIPTION };
  return Object.fromEntries(
    Object.entries(files).map(([file, json]) => [file, JSON.stringify(json, null, 2) + "\n"]),
  );
}
