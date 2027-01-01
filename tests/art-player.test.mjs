import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const code = ts.transpileModule(
  readFileSync(new URL("../app/learn/art/design.ts", import.meta.url), "utf8"),
  {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2020,
    },
  },
).outputText;
const { drawing } = await import(
  "data:text/javascript;base64," + Buffer.from(code).toString("base64")
);

for (const shape of ["circle", "square", "rectangle"]) {
  test("Art playback order and palette for " + shape, () => {
    const lines = drawing(shape);
    const stages = lines.map((line) => line.stage);
    assert.deepEqual([...new Set(stages)], [0, 1, 2, 3]);
    assert.deepEqual(stages, [...stages].sort());
    for (const { d, transform, width } of lines) {
      assert.match(d, /^M/);
      assert.doesNotMatch(d + transform, /NaN|undefined|Infinity/);
      assert.ok(width > 0);
    }
    const colours = new Set(lines.map((line) => line.color));
    for (const pigment of ["#137d76", "#de4460", "#f5ad32"])
      assert.ok(colours.has(pigment));
  });
}
