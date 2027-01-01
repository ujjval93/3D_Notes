import fs from "node:fs";
import { bookDestination } from "./book-links.mjs";
const load = (file) => JSON.parse(fs.readFileSync("dist/" + file, "utf8"));
const catalog = [];
const add = (subject, grade, unit, file, chapter, book) => {
  const id = String(chapter.id);
  const key = [subject, grade, unit, id].join("-");
  if (catalog.some((row) => row.key === key))
    throw Error("Duplicate lesson " + key);
  for (const q of chapter.quiz ?? []) {
    if (!q.options?.[q.correct]?.text) throw Error("Invalid answer in " + key);
  }
  catalog.push({
    key,
    subject,
    grade,
    unit,
    id,
    title: chapter.title,
    file: "/books/" + file,
    book: "/books/" + book,
    questions: chapter.quiz?.length || 0,
    models: subject === "Science" ? chapter.scenes.length : 0,
  });
};
for (const n of [9, 10, 11, 12]) {
  const science = load("data/class-" + n + ".json");
  for (const b of science.books || [
    { id: "science", file: "class-" + n + ".json" },
  ]) {
    const file = "data/" + b.file;
    for (const c of load(file).chapters)
      add(
        "Science",
        n,
        b.id,
        file,
        c,
        "science.html?subject=" + b.id + "#class-" + n + "/" + c.id,
      );
  }
  const file = "math/data/class-" + n + ".json";
  for (const c of load(file).chapters)
    add("Maths", n, "math", file, c, "math/index.html#class-" + n + "/" + c.id);
}
for (const course of load("learn/catalogue.json")) {
  for (const grade of [9, 10]) {
    const groups =
      grade === 9 ? course.groups : course.classes?.[grade]?.groups;
    for (const g of groups || [])
      for (const chapter of g.chapters) {
        const file = "learn/data/" + chapter.id + ".json";
        if (chapter.available === false || !fs.existsSync("dist/" + file))
          continue;
        add(
          { social: "Social Science", english: "English", art: "Art" }[
            course.id
          ],
          grade,
          g.id,
          file,
          load(file),
          course.id + "/index.html?class=" + grade + "#" + chapter.id,
        );
      }
  }
}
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
fs.mkdirSync("app/talent/generated", { recursive: true });
for (let grade = 6; grade <= 12; grade++) {
  const bank = buildBank(grade, catalog);
  const counts = {};
  for (const { subject } of bank) counts[subject] = (counts[subject] ?? 0) + 1;
  talent[grade] = { counts, total: bank.length };
  fs.writeFileSync(
    "app/talent/generated/" + grade + ".json",
    JSON.stringify(bank),
  );
}
fs.writeFileSync(
  "app/talent/counts.json",
  JSON.stringify(talent, null, 2) + "\n",
);
