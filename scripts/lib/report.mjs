export function formatReport({ version, sources, changes, unshipped, assembled, authorDiffs, own }) {
  const out = ["# Отчёт о сборке", "", "Версия набора: " + version, ""];
  out.push("## Источники", "");
  for (const s of sources) out.push("- " + s.key + ": " + s.sha + " (прошлая сборка: " + (s.previousSha ?? "нет") + ")");
  out.push("", "## Что изменилось в источниках", "");
  for (const c of changes) {
    out.push("### " + c.key, "");
    if (c.state === "unchanged") out.push("С прошлой сборки изменений нет.");
    else if (c.state === "no-previous") out.push("Прошлой сборки этого источника нет.");
    else if (c.state === "unavailable") out.push("Прошлый коммит в источнике недоступен, сравнения нет.");
    else if (c.stat === "") out.push("Коммит другой, но нужные набору файлы не изменились.");
    else out.push("```", c.stat, "```");
    out.push("");
  }
  out.push("## Ссылки на скиллы, которых в наборе нет", "");
  if (unshipped.size === 0) out.push("Нет.");
  for (const [name, where] of [...unshipped].sort(([a], [b]) => a.localeCompare(b))) {
    out.push("- `" + name + "`: " + where.join(", "));
  }
  out.push("", "## Собранные скиллы, у которых изменились источники", "");
  if (assembled.length === 0) out.push("Нет.");
  for (const a of assembled) {
    out.push("### " + a.name, "");
    out.push("```", a.stat, "```", "");
  }
  out.push("", "## Написано Claude целиком", "");
  if (own.length === 0) out.push("Нет.");
  for (const name of own) out.push("- " + name);
  out.push("", "## Отличия от текста автора", "", "Минус: строка автора. Плюс: строка набора.", "");
  if (authorDiffs.length === 0) out.push("Нет.");
  for (const a of authorDiffs) {
    out.push("### " + a.name, "");
    if (a.diff === "") out.push("Отличий нет.", "");
    else out.push("`````diff", a.diff, "`````", "");
  }
  return out.join("\n") + "\n";
}
