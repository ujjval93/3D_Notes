import fs from "node:fs";
import { bookDestination } from "./book-links.mjs";
import { catalog } from "./catalog.mjs";
fs.rmSync("public/books", { recursive: true, force: true });
fs.cpSync("dist", "public/books", { recursive: true });
// The standalone distribution stays intact. Only the Next.js copy redirects.
const links = catalog.map(({ key, subject, grade, id, models, book }) => ({
  key,
  subject,
  grade,
  id,
  models,
  book,
}));
for (const row of links) {
  const target = new URL(bookDestination(row.book, links), "https://localhost");
  if (target.searchParams.get("lesson") !== row.key) {
    throw Error("Ambiguous book link " + row.book);
  }
}
const routes = new Set([
  "/books/index.html",
  "/books/talent.html",
  ...links.map((row) => row.book.split(/[?#]/)[0]),
]);
for (const path of routes) {
  const rows = links.filter((row) => row.book.split(/[?#]/)[0] === path);
  const json = JSON.stringify(rows).replaceAll("<", "\\u003c");
  fs.writeFileSync(
    "public" + path,
    `<!doctype html><meta charset="utf-8"><title>Vigyan Darshan</title>
    <script>location.replace((${bookDestination})(location.href, ${json}))</script>
    <a href="/learn">Open lessons · अध्याय खोलें</a>`,
  );
}
fs.writeFileSync(
  "app/catalog.json",
  JSON.stringify(catalog.map(({ book, ...item }) => item)),
);
console.log(
  catalog.length,
  "lessons;",
  catalog.reduce((n, c) => n + c.questions, 0),
  "questions",
);

const { buildBank } = await import("./talent/bank.mjs");
const talent = {};
for (let grade = 6; grade <= 12; grade++) {
  const bank = buildBank(grade, catalog);
  const counts = {};
  for (const { subject } of bank) counts[subject] = (counts[subject] ?? 0) + 1;
  talent[grade] = { counts, total: bank.length };
}
fs.writeFileSync(
  "app/talent/counts.json",
  JSON.stringify(talent, null, 2) + "\n",
);
