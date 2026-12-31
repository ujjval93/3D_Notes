import fs from "node:fs";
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
fs.writeFileSync("app/catalog.json", JSON.stringify(catalog));
console.log(
  catalog.length,
  "lessons;",
  catalog.reduce((n, c) => n + c.questions, 0),
  "questions",
);
