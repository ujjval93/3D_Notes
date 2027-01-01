"use client";
import { Activity } from "./activity";
import { Highlight } from "./highlight";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Box, ArrowUpRight, ArrowRight } from "lucide-react";
import { Words, useText, read, save } from "./shell";
import { Quiz, Question } from "./quiz";
import { LabView, MathView, Scene } from "./lab";
import catalog from "./catalog.json";
import dynamic from "next/dynamic";
const ArtPlayer = dynamic(() => import("./learn/art/player"));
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
  written?: QA[];
  shortAnswers?: QA[];
  formulas?: { expression: string; meaning: Words; units: Words }[];
  summary?: Words[];
  mistake?: Words;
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
const subjectHindi: Record<string, string> = {
  Science: "विज्ञान",
  Maths: "गणित",
  "Social Science": "सामाजिक विज्ञान",
  English: "अंग्रेज़ी",
  Art: "कला",
  physics: "भौतिक विज्ञान",
  chemistry: "रसायन विज्ञान",
  biology: "जीव विज्ञान",
};
const branches = ["physics", "chemistry", "biology"];
function matchesSubject(entry: Entry, subject: string) {
  return (
    !subject ||
    entry.subject === subject ||
    (entry.subject === "Science" && entry.unit === subject)
  );
}
function activityLabel(entry: Entry, t: ReturnType<typeof useText>) {
  switch (entry.subject) {
    case "Maths":
      return t("Interactive maths", "गणित गतिविधि");
    case "English":
      return t("Interactive reading", "पठन गतिविधि");
    case "Art":
      return t("Drawing activity", "चित्रकला गतिविधि");
    default:
      return t("Interactive visual", "दृश्य गतिविधि");
  }
}
export function Library({ practice = false }: { practice?: boolean }) {
  const params = useSearchParams(),
    t = useText();
  const entry = catalog.find((c) => c.key === params.get("lesson"));
  const [subject, choose] = useState(params.get("subject") || ""),
    [grade, select] = useState(params.get("grade") || ""),
    [query, search] = useState("");
  useEffect(() => {
    choose(params.get("subject") || "");
    select(params.get("grade") || "");
    search("");
  }, [params]);
  const lab = !practice && params.has("lab");
  const source = practice ? catalog.filter((e) => e.questions > 0) : catalog;
  const gradesFor = (value: string) =>
    Array.from(
      new Set(
        source.filter((e) => matchesSubject(e, value)).map((e) => e.grade),
      ),
    );
  const grades = gradesFor(subject);
  const subjects = Array.from(new Set(source.map((e) => e.subject)));
  const rows = source.filter(
    (e) =>
      matchesSubject(e, subject) &&
      (!grade || String(e.grade) === grade) &&
      [
        e.title.en,
        e.title.hi,
        e.subject,
        e.unit,
        subjectHindi[e.subject],
        subjectHindi[e.unit],
      ]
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
        tab={
          lab ? (entry.models ? "3D" : "Visual") : params.get("tab") || "Notes"
        }
      />
    );
  return (
    <section className="library">
      <div className="between">
        <h2>
          {lab
            ? t("3D Lab & activities", "3D लैब और गतिविधियाँ")
            : practice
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
          onChange={(e) => {
            const value = e.target.value;
            choose(value);
            if (grade && !gradesFor(value).includes(Number(grade))) select("");
          }}
        >
          <option value="">{t("All subjects", "सभी विषय")}</option>
          {subjects.map((x) => (
            <option key={x} value={x}>
              {t(x, subjectHindi[x])}
            </option>
          ))}
          {lab && (
            <optgroup
              label={t("Science · Classes 11–12", "विज्ञान · कक्षा 11–12")}
            >
              {branches.map((x) => (
                <option key={x} value={x}>
                  {t(x[0].toUpperCase() + x.slice(1), subjectHindi[x])}
                </option>
              ))}
            </optgroup>
          )}
        </select>
        <select
          aria-label="Class"
          value={grade}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">{t("All classes", "सभी कक्षाएँ")}</option>
          {grades.map((x) => (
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
          <Link
            className="panel"
            key={c.key}
            href={url(c, practice) + (lab ? "&lab=1" : "")}
          >
            <small>
              {t(c.subject, subjectHindi[c.subject])} · {t("Class", "कक्षा")}{" "}
              {c.grade}
              {c.unit !== "science" && c.unit !== "math" && (
                <>
                  {" "}
                  ·{" "}
                  {t(
                    c.unit[0].toUpperCase() + c.unit.slice(1),
                    subjectHindi[c.unit],
                  )}
                </>
              )}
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
              ) : lab ? (
                activityLabel(c, t)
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
  tab,
}: {
  entry: Entry;
  practice: boolean;
  tab: string;
}) {
  const [data, set] = useState<Chapter>(),
    [error, fail] = useState(false);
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
  const design =
    e.subject === "Art" && ["ten-art-4", "ten-art-5"].includes(e.id);
  return (
    <div className="narrow">
      <Link
        className="more"
        href={
          path(practice) +
          "?subject=" +
          encodeURIComponent(e.subject) +
          "&grade=" +
          e.grade +
          (tab === "3D" || tab === "Visual" ? "&lab=1" : "")
        }
      >
        ← {t(e.subject, subjectHindi[e.subject])} · {t("Class", "कक्षा")}{" "}
        {e.grade}
      </Link>
      <h2>{t(e.title)}</h2>
      <div className="row tabs">
        {[
          ["Notes", "नोट्स"],
          ["Examples", "उदाहरण"],
          ...(e.models
            ? [["3D", "3D"]]
            : [["Visual", design ? "आलेखन" : "दृश्य"]]),
          ...(e.subject === "English" ? [["Writing", "लेखन"]] : []),
          ...(e.questions ? [["Practice", "अभ्यास"]] : []),
        ].map(([name, hi]) => {
          const active = practice ? name === "Practice" : name === tab;
          const suffix =
            name === "3D"
              ? "&lab=1"
              : ["Notes", "Practice"].includes(name)
                ? ""
                : "&tab=" + name;
          return (
            <Link
              className={"button" + (active ? " selected" : "")}
              key={name}
              href={url(e, name === "Practice") + suffix}
              scroll={false}
              aria-current={active ? "page" : undefined}
            >
              {t(name === "Visual" && design ? "Draw along" : name, hi)}
            </Link>
          );
        })}
      </div>
      {!practice && data && <ChapterTools entry={e} tab={tab} />}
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
      ) : tab === "Visual" && design ? (
        <ArtPlayer key={e.key} chapter={data} />
      ) : (tab === "Writing" && e.subject === "English") ||
        (tab === "Visual" && !e.models && e.subject !== "Maths") ? (
        <Activity chapter={data} writing={tab === "Writing"} />
      ) : tab === "Visual" && e.subject === "Maths" ? (
        <section className="panel lab">
          <MathView chapter={data} />
        </section>
      ) : tab === "3D" && e.models ? (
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
          {design && (
            <Link className="button primary" href={url(e) + "&tab=Visual"}>
              {t("Play drawing", "आलेखन चलाएँ")}
            </Link>
          )}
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
          <Revision chapter={data} />
        </>
      )}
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

const oldStores: Record<string, string> = {
  Science: "vigyan-darshan-v3",
  Maths: "ganit-darshan-v1",
  English: "angrezi-darshan-v1",
  Art: "kala-darshan-v1",
  "Social Science": "samajik-darshan-v1",
};
function ChapterTools({ entry: e, tab }: { entry: Entry; tab: string }) {
  const t = useText();
  const router = useRouter();
  const [done, mark] = useState(false);
  const [score, setScore] = useState("");
  const key = "vd-complete-" + e.key;
  useEffect(() => {
    const old = read<{
      progress?: string[];
      complete?: Record<string, boolean>;
      scores?: Record<string, number>;
      scoreTotals?: Record<string, number>;
    }>(oldStores[e.subject], {});
    const id =
      e.grade === 9 || e.file.includes("/learn/") ? e.id : e.grade + ":" + e.id;
    mark(read(key, old.progress?.includes(id) ?? old.complete?.[id] ?? false));
    const best = old.scores?.[id];
    if (typeof best === "number")
      setScore(best + "/" + (old.scoreTotals?.[id] ?? e.questions));
  }, [e, key]);
  const others = catalog.filter(
    (row) => row.subject === e.subject && row.grade === e.grade,
  );
  return (
    <div className="chapterTools">
      <select
        aria-label={t("Change chapter", "अध्याय बदलें")}
        value={e.key}
        onChange={(event) => {
          const next = others.find((x) => x.key === event.target.value);
          if (next)
            router.push(
              url(next) +
                (tab === "3D" && next.models
                  ? "&lab=1"
                  : tab !== "Notes"
                    ? "&tab=" + encodeURIComponent(tab)
                    : ""),
            );
        }}
      >
        {others.map((row) => (
          <option key={row.key} value={row.key}>
            {t(row.title)}
          </option>
        ))}
      </select>
      <label>
        <input
          type="checkbox"
          checked={done}
          onChange={(event) => {
            mark(event.target.checked);
            save(key, event.target.checked);
          }}
        />{" "}
        {t("Chapter complete", "अध्याय पूरा")}
      </label>
      {score && (
        <small>
          {t("Earlier best", "पुराना सर्वश्रेष्ठ")} · {score}
        </small>
      )}
      {tab === "Notes" && !(e.grade === 10 && e.subject === "Science") && (
        <button onClick={() => window.print()}>
          {t("Print / Save PDF", "प्रिंट / PDF")}
        </button>
      )}
    </div>
  );
}
function Revision({ chapter: c }: { chapter: Chapter }) {
  const t = useText();
  const questions = c.written ?? c.shortAnswers ?? [];
  return (
    <>
      {(!!c.summary?.length || !!c.formulas?.length || c.mistake) && (
        <article className="panel">
          <h3>{t("Chapter recap", "अध्याय का सार")}</h3>
          <ul>
            {c.summary?.map((s, i) => (
              <li key={i}>{t(s)}</li>
            ))}
          </ul>
          {c.formulas?.map((f, i) => (
            <p key={i}>
              <b>{f.expression}</b> · {t(f.meaning)} <small>{t(f.units)}</small>
            </p>
          ))}
          {c.mistake && (
            <p>
              <b>{t("Watch out", "ध्यान दें")} · </b>
              {t(c.mistake)}
            </p>
          )}
        </article>
      )}
      {!!questions.length && (
        <article className="panel">
          <h3>{t("Written practice", "लिखित अभ्यास")}</h3>
          {questions.map((q, i) => (
            <details key={i}>
              <summary>{t(q.question)}</summary>
              <Highlight>{t(q.answer)}</Highlight>
            </details>
          ))}
        </article>
      )}
    </>
  );
}
