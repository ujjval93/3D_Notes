import { test } from "node:test";
import assert from "node:assert/strict";
import { bookDestination } from "../scripts/book-links.mjs";
const rows = [
  {
    key: "Science-9-science-matter",
    subject: "Science",
    id: "matter",
    grade: 9,
    book: "/books/science.html?subject=science#class-9/matter",
    models: 4,
  },
  {
    key: "Maths-10-math-1",
    subject: "Maths",
    id: "1",
    grade: 10,
    book: "/books/math/index.html#class-10/1",
    models: 0,
  },
  {
    key: "Maths-9-math-1",
    subject: "Maths",
    id: "1",
    grade: 9,
    book: "/books/math/index.html#class-9/1",
    models: 0,
  },
  {
    key: "Social Science-9-history-history-1",
    subject: "Social Science",
    id: "history-1",
    grade: 9,
    book: "/books/social/index.html?class=9#history-1",
    models: 0,
  },
];
test("Short science bookmarks go straight to the shared 3D tab", () => {
  assert.equal(
    bookDestination("/books/science.html#matter", rows),
    "/learn?lesson=Science-9-science-matter&lab=1",
  );
});
test("Legacy book URLs preserve subject, grade and chapter", () => {
  for (const row of rows) {
    const target = new URL(
      bookDestination(row.book, rows),
      "https://localhost",
    );
    assert.equal(target.pathname, "/learn");
    assert.equal(target.searchParams.get("lesson"), row.key);
  }
  assert.equal(
    bookDestination("/books/science.html#unknown", rows),
    "/learn?subject=Science",
  );
  assert.equal(bookDestination("/books/index.html", rows), "/learn");
});
