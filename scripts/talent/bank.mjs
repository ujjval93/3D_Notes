import { readFileSync } from "node:fs";
import { practice } from "./practice.mjs";
const load = (s) =>
  JSON.parse(readFileSync(new URL("../../dist/" + s, import.meta.url), "utf8"));
const papers = load("data/talent.json");
const info = readFileSync(new URL("./school.txt", import.meta.url), "utf8")
  .trim()
  .split(/^# /m)
  .slice(1);
export const text = (v, lang = "en") => (typeof v === "string" ? v : v?.[lang]);
export function buildBank(grade, catalog) {
  const lines = info[grade - 6].trim().split(/\r?\n/);
  if (+lines.shift() !== grade || lines.length !== papers[grade].length)
    throw Error("School key mismatch");
  const items = papers[grade].map((q, i) => {
    const [subject, reason] = lines[i].split("|");
    if (!subject || !(q.why || reason))
      throw Error("Missing solution " + grade + " " + i);
    return {
      subject,
      question: q.question,
      options: q.options.map((text) => ({ text })),
      correct: q.correct,
      why: q.why || reason,
      source: "SKIC · " + q.source.replaceAll("_", " ") + " · Q" + q.number,
    };
  });
  const original = practice(grade);
  items.push(...original);
  const cache = new Map();
  for (const lesson of catalog.filter(
    (c) => c.grade === grade && c.questions,
  )) {
    const file = lesson.file.slice("/books/".length);
    if (!cache.has(file)) cache.set(file, load(file));
    const data = cache.get(file);
    const chapter =
      data.chapters?.find((x) => String(x.id) === lesson.id) ?? data;
    const subject =
      lesson.subject === "Science" && grade >= 11
        ? lesson.unit[0].toUpperCase() + lesson.unit.slice(1)
        : lesson.subject;
    for (const q of chapter.quiz) {
      items.push({
        subject,
        question: q.question,
        options: q.options.map(({ text }) => ({ text })),
        correct: q.correct,
        why: q.options[q.correct].reason,
        source: lesson.title,
        family: lesson.key,
      });
    }
  }
  const seen = new Set();
  const questions = items.filter((q) => {
    const keys = ["en", "hi"].map((lang) =>
      text(q.question, lang).trim().toLowerCase().replace(/\s+/g, " "),
    );
    if (keys.some((k) => seen.has(k))) return false;
    for (const lang of ["en", "hi"]) {
      if (
        !text(q.why, lang)?.trim() ||
        !q.options[q.correct] ||
        !q.options.every((x) => text(x.text, lang)?.trim())
      )
        throw Error("Invalid question " + JSON.stringify(q));
      if (
        new Set(q.options.map((x) => text(x.text, lang).trim())).size !==
        q.options.length
      )
        return false;
    }
    keys.forEach((k) => seen.add(k));
    return true;
  });
  // Vary the position of the answer in authored tasks. Keep imported options in
  // source order, since a few choices refer to previous options.
  let seed = 1000 + grade;
  for (const q of original) {
    const answer = q.options[q.correct];
    for (let i = q.options.length - 1; i > 0; i--) {
      seed = (seed * 16807) % 2147483647;
      const j = Math.floor((seed / 2147483647) * (i + 1));
      [q.options[i], q.options[j]] = [q.options[j], q.options[i]];
    }
    q.correct = q.options.indexOf(answer);
  }
  return questions;
}
