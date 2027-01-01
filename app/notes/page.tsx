"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Download,
  FileText,
  Search,
} from "lucide-react";
import { useText } from "../shell";
import books from "./index.json";
import "./notes.css";

const names: Record<string, string> = {
  English: "अंग्रेज़ी",
  Hindi: "हिंदी",
  Maths: "गणित",
  "Our World": "हमारी दुनिया",
  "Art & Play": "कला और खेल",
  EVS: "पर्यावरण अध्ययन",
  Art: "कला",
  Science: "विज्ञान",
  "Social Science": "सामाजिक विज्ञान",
  Sanskrit: "संस्कृत",
  Physics: "भौतिक विज्ञान",
  Chemistry: "रसायन विज्ञान",
  Biology: "जीव विज्ञान",
};
export default function Notes() {
  const t = useText();
  const [grade, select] = useState("10");
  const [subject, filter] = useState("");
  const [query, search] = useState("");
  const book = books.find((b) => b.grade === grade)!;
  const subjects = [...new Set(book.topics.map((x) => x.subject))];
  const file = "/notes/" + grade + ".pdf?v=handwritten";
  const title = (g: string) =>
    g.startsWith("kg") ? "KG-" + g.slice(-1) : t("Class ", "कक्षा ") + g;
  const results = book.topics
    .map((x, i) => ({ ...x, page: i + 1 }))
    .filter(
      (x) =>
        (!subject || x.subject === subject) &&
        [x.title.en, x.title.hi, x.subject, names[x.subject]]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    );
  return (
    <section className="pdfLibrary">
      <div className="pdfHead">
        <BookOpen size={20} /> Vigyan Darshan &nbsp; / &nbsp; PDF
      </div>
      <h1>{t("Handwritten revision notes", "हैंडरिटन रिवीज़न नोट्स")}</h1>
      <p>
        {t(
          "Choose your class. Each PDF uses digital handwriting for Hindi and English notes, questions and answers.",
          "अपनी कक्षा चुनें। हर PDF में हिंदी और अंग्रेज़ी के नोट्स, अभ्यास प्रश्न और उत्तर डिजिटल हस्तलिपि में हैं।",
        )}
      </p>
      <div
        className="classGrid"
        role="group"
        aria-label={t("Choose a class", "कक्षा चुनें")}
      >
        {books.map((b) => (
          <button
            key={b.grade}
            aria-pressed={grade === b.grade}
            onClick={() => {
              select(b.grade);
              search("");
              filter("");
            }}
          >
            {title(b.grade)}
            <small>
              {b.topics.length} {t("pages", "पृष्ठ")}
            </small>
          </button>
        ))}
      </div>
      <div className="pdfBook">
        <div className="pdfCover" aria-hidden="true">
          <FileText size={23} />
          <b>{grade.startsWith("kg") ? title(grade) : grade}</b>
        </div>
        <div className="pdfMeta">
          <h2>
            {title(grade)} · {t("Handwritten PDF", "हैंडरिटन PDF")}
          </h2>
          <span>
            {subjects.length} {t("subjects", "विषय")} &nbsp;·&nbsp;{" "}
            {book.topics.length} {t("topics", "पृष्ठ")} &nbsp;·&nbsp; हिंदी +
            English
          </span>
        </div>
        <div className="pdfActions">
          <a className="button" target="_blank" rel="noopener" href={file}>
            {t("Open PDF", "PDF खोलें")} <ArrowUpRight size={17} />
          </a>
          <a
            className="primary"
            download={"VigyanDarshan-" + grade + ".pdf"}
            href={file}
          >
            <Download size={17} />
            {t("Download", "डाउनलोड")}
          </a>
        </div>
      </div>
      <div className="pdfFilters">
        <h3>{t("Inside this PDF", "PDF के अध्याय")}</h3>
        <label>
          <Search size={17} />
          <input
            aria-label={t("Search topics", "विषय खोजें")}
            type="search"
            placeholder={t("Search topics…", "विषय खोजें…")}
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <select
          aria-label={t("Subject", "विषय")}
          value={subject}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">{t("All subjects", "सभी विषय")}</option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {t(s, names[s])}
            </option>
          ))}
        </select>
      </div>
      <div className="pdfTopics">
        {results.map((x) => (
          <a
            key={x.page}
            href={file + "#page=" + x.page}
            target="_blank"
            rel="noopener"
          >
            <span>
              {t("p.", "पृ.")} {x.page}
            </span>
            <div>
              <small>{t(x.subject, names[x.subject])}</small>
              <strong>{t(x.title)}</strong>
            </div>
            <ArrowUpRight size={17} />
          </a>
        ))}
      </div>
      {!results.length && (
        <div className="row">
          <p>{t("No matching topics.", "कोई विषय नहीं मिला।")}</p>
          <button
            onClick={() => {
              filter("");
              search("");
            }}
          >
            {t("Clear filters", "फ़िल्टर हटाएँ")}
          </button>
        </div>
      )}
    </section>
  );
}
