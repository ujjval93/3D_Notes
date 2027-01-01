import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { catalog as lessons } from "../scripts/catalog.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const js = ts.transpileModule(read("../app/learn/science/guides.ts"), {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;
const { guides } = await import(
  "data:text/javascript;base64," + Buffer.from(js).toString("base64")
);
const { chapters } = JSON.parse(read("../dist/data/class-10.json"));
const catalog = lessons.filter(
  (e) => e.grade === 10 && e.subject === "Science",
);
test("All Class 10 science lessons link to a chapter guide", () => {
  assert.equal(chapters.length, 13);
  for (const keys of [catalog.map((e) => e.id), Object.keys(guides)])
    assert.deepEqual(keys.sort(), chapters.map((c) => c.id).sort());
});
for (const c of chapters)
  test("Bilingual study guide and practice for " + c.id, () => {
    const g = guides[c.id];
    assert.ok(
      g.path.length >= 3 && g.rows.length >= 2 && g.solution.length >= 3,
    );
    assert.ok(c.formulas.length && c.summary.length && c.written.length);
    for (const value of [
      g.focus,
      ...g.path,
      ...g.compare,
      ...g.rows.flat(),
      g.question,
      ...g.solution,
      c.mistake,
      ...c.summary,
      ...c.formulas.flatMap((f) => [f.meaning, f.units]),
      ...c.examples.flatMap((e) => [e.given, e.find, e.formula]),
      ...c.written.flatMap((q) => [q.question, q.answer]),
    ]) {
      for (const lang of ["en", "hi"])
        assert.ok(value[lang]?.trim(), JSON.stringify(value));
    }
  });
const definitions = JSON.parse(read("../app/learn/science/definitions.json"));
test("Each science topic has a bilingual definition and a direct answer", () => {
  const notes = chapters.flatMap((c) => c.notes);
  assert.equal(Object.keys(definitions).length, notes.length);
  for (const n of notes) {
    for (const lang of ["hi", "en"]) {
      assert.ok(definitions[n.title.en]?.[lang]?.trim(), n.title.en);
      assert.ok(n.inTextQuestion?.answer[lang]?.trim(), n.title.en);
    }
  }
});
