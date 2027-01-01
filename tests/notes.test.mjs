import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const books = JSON.parse(
  readFileSync(new URL("../app/notes/index.json", import.meta.url), "utf8"),
);
test("Notes include KG-1, KG-2 and Classes 1 through 12 in order", () => {
  assert.deepEqual(
    books.map((b) => b.grade),
    ["kg1", "kg2", ...Array.from({ length: 12 }, (_, i) => String(i + 1))],
  );
});
for (const { grade, topics } of books) {
  test("Local PDF matches the bilingual page index for " + grade, () => {
    const pdf = readFileSync(
      new URL("../public/notes/" + grade + ".pdf", import.meta.url),
    ).toString("latin1");
    assert.ok(pdf.startsWith("%PDF-"));
    assert.equal(pdf.match(/\/Type\s*\/Page\b/g)?.length, topics.length);
    assert.ok(pdf.includes("Kalam-Regular") && pdf.includes("Kalam-Bold"));
    assert.ok(topics.length > 0);
    for (const { subject, title } of topics)
      assert.ok(subject && title.en.trim() && title.hi.trim());
  });
}
