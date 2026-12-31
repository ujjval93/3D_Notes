"use client";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  Check,
  ExternalLink,
  Zap,
} from "lucide-react";
import { useText, save, read } from "../shell";
import { Quiz } from "../quiz";
import { rounds } from "./revision";
import papers from "./papers.json";
import "./papers.css";

const names: Record<string, [string, string]> = {
  hindi: ["Hindi", "हिन्दी"],
  "hindi-general": ["General Hindi", "सामान्य हिन्दी"],
  english: ["English", "अंग्रेज़ी"],
  mathematics: ["Mathematics", "गणित"],
  science: ["Science", "विज्ञान"],
  "social-science": ["Social Science", "सामाजिक विज्ञान"],
  physics: ["Physics", "भौतिक विज्ञान"],
  chemistry: ["Chemistry", "रसायन विज्ञान"],
  biology: ["Biology", "जीव विज्ञान"],
  history: ["History", "इतिहास"],
  geography: ["Geography", "भूगोल"],
  economics: ["Economics", "अर्थशास्त्र"],
  "nagrik-shastra": ["Civics", "नागरिक शास्त्र"],
  accountancy: ["Accountancy", "लेखाशास्त्र"],
  "business-studies": ["Business Studies", "व्यवसाय अध्ययन"],
  psychology: ["Psychology", "मनोविज्ञान"],
  sociology: ["Sociology", "समाजशास्त्र"],
  computer: ["Computer", "कम्प्यूटर"],
  "home-science": ["Home Science", "गृह विज्ञान"],
  sanskrit: ["Sanskrit", "संस्कृत"],
};
const languages: Record<string, string> = {
  both: "हिन्दी + English",
  hi: "हिन्दी",
  en: "English",
  sa: "संस्कृत",
};
const years = [2026, 2025, 2024, 2023, 2022];
export default function Page() {
  const t = useText();
  const [study, change] = useState(false);
  return (
    <div className="paperHub">
      <div className="eyebrow">
        <BookOpen size={18} />
        {t("Exam preparation", "परीक्षा की तैयारी")}
      </div>
      <h2>{t("Papers & revision", "प्रश्नपत्र और रिवीजन")}</h2>
      <div className="row switcher">
        <button
          className={!study ? "selected" : ""}
          aria-pressed={!study}
          onClick={() => change(false)}
        >
          <FileText size={18} />
          {t("UP Board papers", "यूपी बोर्ड पेपर")}
        </button>
        <button
          className={study ? "selected" : ""}
          aria-pressed={study}
          onClick={() => change(true)}
        >
          <Zap size={18} />
          {t("Study material", "अध्ययन सामग्री")}
        </button>
      </div>
      {study ? <Revision /> : <Archive />}
    </div>
  );
}

function Archive() {
  const t = useText();
  const [grade, setGrade] = useState(10),
    [year, setYear] = useState(0),
    [subject, select] = useState(""),
    [language, medium] = useState(""),
    [done, setDone] = useState<string[]>([]),
    [pending, filter] = useState(false);
  useEffect(() => setDone(read("up-papers-done", [])), []);
  const pool = papers.filter((p) => p.grade === grade);
  const subjects = Object.keys(names).filter((s) =>
    pool.some((p) => p.subject === s),
  );
  const shown = pool
    .filter(
      (p) =>
        (!subject || p.subject === subject) &&
        (!year || p.year === year) &&
        (!language ||
          language === p.medium ||
          (p.medium === "both" && ["hi", "en"].includes(language))) &&
        (!pending || !done.includes(p.url)),
    )
    .sort(
      (a, b) =>
        b.year - a.year ||
        subjects.indexOf(a.subject) - subjects.indexOf(b.subject),
    );
  const solved = pool.filter((p) => done.includes(p.url)).length;
  const missing = subjects.flatMap((s) =>
    years
      .filter((y) => !pool.some((p) => p.subject === s && p.year === y))
      .map((y) => t(...names[s]) + " " + y),
  );
  function reset() {
    select("");
    medium("");
    setYear(0);
    filter(false);
  }
  return (
    <>
      <section className="panel paperFilters">
        <div className="between">
          <div className="row">
            {[10, 12].map((n) => (
              <button
                key={n}
                aria-pressed={grade === n}
                className={grade === n ? "selected" : ""}
                onClick={() => {
                  setGrade(n);
                  reset();
                }}
              >
                {t("Class", "कक्षा")} {n}
              </button>
            ))}
          </div>
          <span className="green">
            {solved} / {pool.length} {t("completed", "पूरे हुए")}
          </span>
        </div>
        <div className="track">
          <i style={{ width: (solved / pool.length) * 100 + "%" }} />
        </div>
        <div className="filters">
          <select
            aria-label="Subject"
            value={subject}
            onChange={(e) => select(e.target.value)}
          >
            <option value="">{t("All subjects", "सभी विषय")}</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {t(...names[s])}
              </option>
            ))}
          </select>
          <select
            aria-label="Exam year"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            <option value={0}>2022 – 2026</option>
            {years.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
          <select
            aria-label="Language of paper"
            value={language}
            onChange={(e) => medium(e.target.value)}
          >
            <option value="">{t("All languages", "सभी भाषाएँ")}</option>
            {Object.entries(languages)
              .filter(([k]) => grade === 10 || k !== "sa")
              .map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
          </select>
          <label>
            <input
              type="checkbox"
              checked={pending}
              onChange={(e) => filter(e.target.checked)}
            />{" "}
            {t("Unfinished only", "केवल बाकी पेपर")}
          </label>
          <button onClick={reset}>{t("Reset", "रीसेट")}</button>
        </div>
        <small>
          {t(
            "Choose Hindi or English under subject for language exams. Bilingual papers appear under both language filters.",
            "भाषा के पेपर के लिए विषय में हिन्दी या अंग्रेज़ी चुनें। द्विभाषी पेपर दोनों भाषाओं के फ़िल्टर में मिलेंगे।",
          )}
        </small>
      </section>
      <div className="between">
        <strong role="status">
          {shown.length} {t("papers", "प्रश्नपत्र")}
        </strong>
        <a
          className="more"
          href={
            grade === 10
              ? "https://www.upboardonline.com/"
              : "https://www.upboardonline.com/up-board-class-12.html"
          }
          target="_blank"
          rel="noopener noreferrer"
        >
          UPBoardOnline <ExternalLink size={14} />
        </a>
      </div>
      <p className="sourceNote">
        {t(
          "One set per available exam. PDFs open on an independent archive. Missing from this list",
          "हर उपलब्ध परीक्षा का एक सेट। PDF बाहरी संग्रह पर खुलती है। इस सूची में उपलब्ध नहीं",
        )}{" "}
        — {missing.join(", ")}.
      </p>
      {!shown.length && (
        <p>
          {t(
            "No match. Try a different filter.",
            "कोई पेपर नहीं मिला। फ़िल्टर बदलें।",
          )}
        </p>
      )}
      <div className="chapters">
        {shown.map((p) => {
          const complete = done.includes(p.url);
          return (
            <article className="panel paper" key={p.url}>
              <div className="between">
                <b>{p.year}</b>
                <small>{languages[p.medium]}</small>
              </div>
              <h3>{t(...names[p.subject])}</h3>
              <small>
                {t("Code", "कोड")} {p.code} · {p.pages} {t("pages", "पृष्ठ")}
              </small>
              <div className="between">
                <a
                  className="primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={p.url}
                  aria-label={t(...names[p.subject]) + " " + p.year + " PDF"}
                >
                  {t("Open PDF", "PDF खोलें")} <ArrowUpRight size={17} />
                </a>
                <button
                  aria-pressed={complete}
                  className={complete ? "done" : ""}
                  onClick={() => {
                    const next = complete
                      ? done.filter((x) => x !== p.url)
                      : [...done, p.url];
                    setDone(next);
                    save("up-papers-done", next);
                  }}
                >
                  <Check size={16} />
                  {complete ? t("Done", "पूरा") : t("Mark done", "पूरा करें")}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

function Revision() {
  const t = useText();
  const [grade, choose] = useState(10);
  const resources = [
    [
      "Vedantu",
      t("Chapter-wise important questions", "अध्यायवार महत्वपूर्ण प्रश्न"),
      "https://www.vedantu.com/cbse/important-questions-class-" + grade,
    ],
    [
      "ALLEN",
      grade === 10
        ? t("Revision notes and formulas", "रिवीजन नोट्स और सूत्र")
        : t("NCERT solutions", "NCERT के हल"),
      grade === 10
        ? "https://allen.in/cbse-notes/class-10-notes"
        : "https://allen.in/ncert-solutions/class-" + grade,
    ],
    ...(grade === 10
      ? ["maths", "science"].map((s, i) => [
          "ALLEN",
          i
            ? t("Science notes", "विज्ञान नोट्स")
            : t("Maths formulas", "गणित के सूत्र"),
          "https://allen.in/cbse-notes/class-10-" + s + "-notes",
        ])
      : []),
    ...(grade === 12
      ? [
          [
            "ALLEN",
            t("Maths solutions", "गणित के हल"),
            "https://allen.in/ncert-solutions/class-12-maths",
          ],
          [
            "ALLEN",
            t("Electric charges and fields", "वैद्युत आवेश तथा क्षेत्र"),
            "https://allen.in/jee/physics/class-12-chapter-1-electric-charges-and-fields",
          ],
        ]
      : []),
  ];
  return (
    <>
      <div className="row">
        {[9, 10, 11, 12].map((n) => (
          <button
            key={n}
            aria-pressed={grade === n}
            className={n === grade ? "selected" : ""}
            onClick={() => choose(n)}
          >
            {t("Class", "कक्षा")} {n}
          </button>
        ))}
      </div>
      <div className="revisionCols">
        <section>
          <h3>{t("Chapter resources", "अध्यायवार सामग्री")}</h3>
          <p>
            {t(
              "These external CBSE, NCERT and JEE resources are for extra practice. Check topic overlap with your UP Board syllabus.",
              "ये बाहरी CBSE, NCERT और JEE लिंक अतिरिक्त अभ्यास के लिए हैं। अपने यूपी बोर्ड पाठ्यक्रम से विषय मिलाएँ।",
            )}
          </p>
          {resources.map(([provider, name, url]) => (
            <a
              className="panel between"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              key={url}
            >
              <div>
                <small>{provider}</small>
                <strong>{name}</strong>
              </div>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </section>
        <section>
          <h3>
            {t("Original practice with solutions", "हल सहित नए अभ्यास प्रश्न")}
          </h3>
          <Quiz
            key={grade}
            title={t("Revision", "रिवीजन") + " · " + grade}
            items={rounds[grade]}
            id={"revision-" + grade}
          />
        </section>
      </div>
    </>
  );
}
