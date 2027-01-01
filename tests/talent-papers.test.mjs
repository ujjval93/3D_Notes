import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import ts from "typescript";
import { buildBank, text } from "../scripts/talent/bank.mjs";

const read = (path) =>
  readFileSync(new URL("../" + path, import.meta.url), "utf8");
const code = ts.transpileModule(read("app/talent/paper.ts"), {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;
const { makePaper } = await import(
  "data:text/javascript;base64," + Buffer.from(code).toString("base64")
);
const catalog = existsSync(new URL("../app/catalog.json", import.meta.url))
  ? JSON.parse(read("app/catalog.json"))
  : [];
const totals = JSON.parse(read("app/talent/counts.json"));
for (let grade = 6; grade <= 12; grade++) {
  test("Talent Hunt — Class " + grade, () => {
    const pool = buildBank(grade, catalog);
    assert.equal(
      pool.filter(
        (q) => typeof q.source === "string" && q.source.startsWith("SKIC"),
      ).length,
      20,
    );
    if (catalog.length) {
      assert.equal(pool.length, totals[grade].total);
      const bundled = JSON.parse(read(`app/talent/generated/${grade}.json`));
      assert.deepEqual(bundled, pool);
      for (const subject of ["Mixed", ...Object.keys(totals[grade].counts)]) {
        const paper = makePaper(bundled, subject, 20);
        assert.equal(paper.length, 20);
        assert.ok(paper.every(q => subject === "Mixed" || q.subject === subject));
      }
    }
    for (const lang of ["en", "hi"]) {
      assert.equal(
        new Set(pool.map((q) => text(q.question, lang))).size,
        pool.length,
      );
      for (const q of pool) {
        assert.ok(text(q.why, lang)?.trim());
        assert.ok(q.options[q.correct]);
      }
    }
    const subjects = new Set(pool.map((q) => q.subject));
    for (const subject of subjects) {
      const n = pool.filter((q) => q.subject === subject).length;
      if (catalog.length) assert.equal(n, totals[grade].counts[subject]);
      const paper = makePaper(pool, subject, Math.min(n, 20));
      assert.ok(paper.every((q) => q.subject === subject));
      assert.equal(new Set(paper).size, Math.min(n, 20));
      assert.throws(() => makePaper(pool, subject, n + 1));
    }
    const mix = makePaper(pool, "Mixed", 20);
    assert.equal(new Set(mix).size, 20);
    const counts = [...subjects].map(
      (s) => mix.filter((q) => q.subject === s).length,
    );
    assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
  });
}
