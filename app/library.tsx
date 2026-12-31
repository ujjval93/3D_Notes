"use client";
import { Highlight } from "./highlight";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Box, ArrowUpRight, ArrowRight } from "lucide-react";
import { Words, useText } from "./shell";
import { Quiz, Question } from "./quiz";
import { LabView, MathView, Scene } from "./lab";
import catalog from "./catalog.json";
import dynamic from "next/dynamic";
const ScienceReader = dynamic(() => import("./learn/science/reader"));
type Entry = (typeof catalog)[number];
type QA = { question: Words; answer: Words };
type Note = {
  title: Words;
  paragraphs?: Words[];
  points?: Words[];
  body?: Words;
  formula?: Words;
  question?: Words;
  answer?: Words;
  inTextQuestion?: QA;
};
export type Chapter = {
  engine: string;
  id: string;
  goal: Words;
  quiz: Question[];
  notes: Note[];
  scenes: Scene[];
  examples: (QA & {
    title?: Words;
    steps?: Words[];
    given?: Words;
    find?: Words;
    formula?: Words;
    well?: Words;
    improve?: Words;
  })[];
  revision?: Words[] | { question: Words; solution: Words; takeaway: Words };
};
const path = (practice: boolean) => (practice ? "/practice" : "/learn");
const url = (entry: Entry, practice = false) =>
  path(practice) + "?lesson=" + encodeURIComponent(entry.key);
export function Library({ practice = false }: { practice?: boolean }) {
  const params = useSearchParams(),
    t = useText();
  const entry = catalog.find((c) => c.key === params.get("lesson"));
  const [subject, choose] = useState(params.get("subject") || ""),
    [grade, select] = useState(""),
    [query, search] = useState("");
  useEffect(() => {
    choose(params.get("subject") || "");
    select("");
    search("");
  }, [params]);
  const source = catalog.filter((e) => !practice || e.questions);
  const rows = source.filter(
    (e) =>
      (!subject || e.subject === subject) &&
      (!grade || String(e.grade) === grade) &&
      [e.title.en, e.title.hi, e.subject, e.unit]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (entry)
    return (
      <Reader
        key={entry.key}
        entry={entry}
        practice={practice && !!entry.questions}
        lab={params.has("lab")}
      />
    );
  return (
    <section className="library">
      <div className="between">
        <h2>
          {practice
            ? t("Chapter practice", "अध्याय अभ्यास")
            : t("Explore lessons", "अध्याय चुनें")}
        </h2>
        <Link className="more" href="/talent">
          {t("Classes 6–12 · Talent Hunt", "कक्षा 6–12 · टैलेंट हंट")}{" "}
          <ArrowRight size={16} />
        </Link>
      </div>
      <div className="filters">
        <input
          type="search"
          aria-label="Search"
          autoFocus={params.has("search")}
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder={t("Search chapters, subjects…", "अध्याय या विषय खोजें…")}
        />
        <select
          aria-label="Subject"
          value={subject}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">{t("All subjects", "सभी विषय")}</option>
          {Array.from(new Set(source.map((c) => c.subject))).map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select
          aria-label="Class"
          value={grade}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">{t("All classes", "सभी कक्षाएँ")}</option>
          {[9, 10, 11, 12].map((x) => (
            <option value={x} key={x}>
              {t("Class", "कक्षा")} {x}
            </option>
          ))}
        </select>
      </div>
      <p>
        {rows.length} {t("chapters", "अध्याय")}
      </p>
      {!rows.length && (
        <button
          onClick={() => {
            search("");
            choose("");
            select("");
          }}
        >
          {t("Clear filters", "फ़िल्टर हटाएँ")}
        </button>
      )}
      <div className="chapters">
        {rows.map((c) => (
          <Link className="panel" key={c.key} href={url(c, practice)}>
            <small>
              {c.subject} · {t("Class", "कक्षा")} {c.grade} ·{" "}
              {c.unit.replace("ten-", " ")}
            </small>
            <h3>{t(c.title)}</h3>
            <div className="more">
              {practice ? (
                c.questions + t(" questions", " प्रश्न")
              ) : c.models ? (
                <>
                  <Box size={16} />
                  {c.models} {t("scenes", "दृश्य")}
                </>
              ) : (
                t("Open notes", "नोट्स खोलें")
              )}{" "}
              <ArrowUpRight size={16} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
function Reader({
  entry: e,
  practice,
  lab,
}: {
  entry: Entry;
  practice: boolean;
  lab: boolean;
}) {
  const [data, set] = useState<Chapter>(),
    [error, fail] = useState(false),
    [tab, open] = useState(lab && e.models ? "3D" : "Notes");
  const t = useText();
  useEffect(() => {
    const controller = new AbortController();
    fetch(e.file, { signal: controller.signal })
      .then((r) => r.json())
      .then((body) => {
        const c: Chapter = body.chapters
          ? body.chapters.find((x: Chapter) => String(x.id) === e.id)
          : body;
        if (!c) throw Error();
        set(c);
      })
      .catch(() => {
        if (!controller.signal.aborted) fail(true);
      });
    return () => controller.abort();
  }, [e]);
  const rev = data?.revision;
  return (
    <div className="narrow">
      <Link
        className="more"
        href={path(practice) + "?subject=" + encodeURIComponent(e.subject)}
      >
        ← {e.subject} · {t("Class", "कक्षा")} {e.grade}
      </Link>
      <h2>{t(e.title)}</h2>
      <div className="row tabs">
        {!practice &&
          [
            ["Notes", "नोट्स"],
            ["Examples", "उदाहरण"],
            ...(e.models
              ? [["3D", "3D"]]
              : e.subject === "Maths"
                ? [["Visual", "दृश्य"]]
                : []),
          ].map(([name, hi]) => (
            <button
              key={name}
              className={name === tab ? "selected" : ""}
              onClick={() => open(name)}
            >
              {t(name, hi)}
            </button>
          ))}
        {e.questions > 0 && (
          <Link className="button" href={url(e, !practice)}>
            {practice ? t("Read notes", "नोट्स पढ़ें") : t("Practice", "अभ्यास")} →
          </Link>
        )}
      </div>
      {error ? (
        <p>
          {t(
            "Could not load lesson. Refresh to retry.",
            "पाठ नहीं खुला। पेज दोबारा खोलें।",
          )}
        </p>
      ) : !data ? (
        <p>Loading…</p>
      ) : practice ? (
        <Quiz items={data.quiz} title={t(e.title)} id={e.key} />
      ) : tab === "Visual" ? (
        <section className="panel lab">
          <MathView chapter={data} />
        </section>
      ) : tab === "3D" ? (
        <section className="panel lab">
          <LabView scenes={data.scenes} />
        </section>
      ) : tab === "Examples" ? (
        data.examples.map((ex, i) => (
          <article className="panel" key={i}>
            <h3>
              {i + 1}. {t(ex.question || ex.title)}
            </h3>
            {e.grade === 10 && e.subject === "Science" && (
              <>
                <p>
                  <b>{t("Given", "दिया है")} · </b>
                  {t(ex.given)}
                </p>
                <p>
                  <b>{t("Find", "ज्ञात करें")} · </b>
                  {t(ex.find)}
                </p>
                <p>
                  <b>{t("Principle", "सिद्धांत")} · </b>
                  {t(ex.formula)}
                </p>
              </>
            )}
            <ol>
              {ex.steps?.map((s, j) => (
                <li key={j}>{t(s)}</li>
              ))}
            </ol>
            <p>{t(ex.well)}</p>
            {(ex.answer || ex.improve) && (
              <Highlight>{t(ex.answer || ex.improve)}</Highlight>
            )}
          </article>
        ))
      ) : e.grade === 10 && e.subject === "Science" ? (
        <ScienceReader data={data} />
      ) : (
        <>
          <p>{t(data.goal)}</p>
          {rev && (
            <article className="panel">
              <h3>{t("Quick revision", "दोहराएँ")}</h3>
              {Array.isArray(rev) ? (
                rev.map((v, i) => <p key={i}>{t(v)}</p>)
              ) : (
                <>
                  <details>
                    <summary>{t(rev.question)}</summary>
                    <Highlight>{t(rev.solution)}</Highlight>
                  </details>
                  <p>{t(rev.takeaway)}</p>
                </>
              )}
            </article>
          )}
          {data.notes.map((n, i) => (
            <Topic key={i} note={n} index={i} chapter={data.id} />
          ))}
        </>
      )}
      <a className="more" href={e.book}>
        {t("Open full interactive book", "पूरी इंटरएक्टिव पुस्तक खोलें")} ↗
      </a>
    </div>
  );
}

// Keep paired concepts together in the straight-line motion lesson.
const pairedTopics = new Set([
  "Distance and displacement",
  "Average speed and average velocity",
  "Instantaneous velocity and slope",
  "Acceleration and signs",
  "Velocity-time and acceleration-time graphs",
]);
function Topic({
  note: n,
  index,
  chapter,
}: {
  note: Note;
  index: number;
  chapter: string;
}) {
  const t = useText();
  const paragraphs = [n.body, ...(n.paragraphs ?? [])]
    .map((v) => t(v))
    .filter(Boolean);
  const first = paragraphs[0] || "";
  const title = typeof n.title === "string" ? n.title : n.title.en;
  const motion = chapter === "physics11-02";
  const count = motion && pairedTopics.has(title) ? 2 : 1;
  const ends = [
    ...first.matchAll(/।|[!?](?=\s|$)|\.(?=\s+[A-Z0-9\u0900-\u097F]|$)/gu),
  ];
  const end = ends[count - 1]?.index;
  const lead = end === undefined ? first : first.slice(0, end + 1);
  const definition =
    (motion && index < 5) ||
    /\b(means that|is defined as|is the rate of|is the ratio of|is called)\b/i.test(
      tEnglish(n.body ?? n.paragraphs?.[0]),
    );
  const answer = t(n.answer || n.inTextQuestion?.answer);
  const question = t(n.question || n.inTextQuestion?.question);
  const points = n.points
    ?.map((v) => t(v))
    .filter((v) => v !== answer && v !== lead);
  return (
    <article className="panel">
      <h3>
        {index + 1}. {t(n.title)}
      </h3>
      {lead && (
        <Highlight
          definition
          label={
            definition ? t("Definition", "परिभाषा") : t("Key point", "याद रखें")
          }
        >
          {lead}
        </Highlight>
      )}
      {[first.slice(lead.length).trimStart(), ...paragraphs.slice(1)].map(
        (v, j) => (v ? <p key={j}>{v}</p> : null),
      )}
      {n.formula && <strong>{t(n.formula)}</strong>}
      {points && points.length > 0 && (
        <ul>
          {points.map((v, j) => (
            <li key={j}>{v}</li>
          ))}
        </ul>
      )}
      {question && <h4 className="noteQuestion">{question}</h4>}
      {answer && <Highlight>{answer}</Highlight>}
    </article>
  );
}
function tEnglish(value?: Words) {
  return typeof value === "string" ? value : (value?.en ?? "");
}
