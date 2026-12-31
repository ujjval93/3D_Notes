import { useEffect, useRef } from "react";
import { Printer, ArrowUp } from "lucide-react";
import { useText, type Words } from "../../shell";
import type { Chapter } from "../../library";
import { guides } from "./guides";
import glossary from "./definitions.json";
import "./reader.css";

const definitions: Record<string, Words> = glossary;
function Highlight({
  children,
  definition = false,
}: {
  children: React.ReactNode;
  definition?: boolean;
}) {
  const t = useText();
  return (
    <div className={definition ? "snDefinition" : "snAnswer"}>
      <strong>
        {definition ? t("Definition", "परिभाषा") : t("Answer", "उत्तर")}
      </strong>
      {children}
    </div>
  );
}

type ScienceChapter = Chapter & {
  summary: Words[];
  mistake: Words;
  formulas: { expression: string; meaning: Words; units: Words }[];
  written: { question: Words; answer: Words }[];
};

export default function ScienceReader({ data }: { data: Chapter }) {
  const c = data as ScienceChapter,
    g = guides[c.id],
    t = useText();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let closed: HTMLDetailsElement[] = [];
    function expand() {
      root.current
        ?.querySelectorAll<HTMLDetailsElement>("details:not([open])")
        .forEach((d) => {
          closed.push(d);
          d.open = true;
        });
    }
    function restore() {
      closed.forEach((d) => (d.open = false));
      closed = [];
    }
    window.addEventListener("beforeprint", expand);
    window.addEventListener("afterprint", restore);
    return () => {
      window.removeEventListener("beforeprint", expand);
      window.removeEventListener("afterprint", restore);
    };
  }, []);
  const revision = t("Quick revision", "त्वरित पुनरावृत्ति"),
    exam = t("Written practice", "लिखित अभ्यास"),
    example = t("Solved example", "हल सहित उदाहरण");
  const jump = (id: string) => {
    const el = document.getElementById(id);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "start" });
  };
  return (
    <div className="scienceNotes" ref={root}>
      <section className="panel" id="overview" tabIndex={-1}>
        <div className="snTools">
          <select
            aria-label={t("Jump to topic", "विषय चुनें")}
            value=""
            onChange={(e) => jump(e.target.value)}
          >
            <option value="" disabled>
              {t("Jump to topic", "विषय चुनें")}
            </option>
            <option value="worked">{example}</option>
            {c.notes.map((n, i) => (
              <option key={i} value={"topic" + i}>
                {i + 1}. {t(n.title)}
              </option>
            ))}
            <option value="review">{revision}</option>
            <option value="written">{exam}</option>
          </select>
          <button onClick={() => jump("review")}>{revision}</button>
          <button onClick={() => window.print()}>
            <Printer size={16} /> {t("Print / Save PDF", "प्रिंट / PDF")}
          </button>
        </div>
        <p>{t(c.goal)}</p>
        <h3>{t(g.focus)}</h3>
        <ol className="snFlow">
          {g.path.map((step, i) => (
            <li key={i}>{t(step)}</li>
          ))}
        </ol>
        <table>
          <caption>{t("Compare the concepts", "अवधारणाओं की तुलना")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("Feature", "आधार")}</th>
              {g.compare.map((x, i) => (
                <th scope="col" key={i}>
                  {t(x)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {g.rows.map(([label, a, b], i) => (
              <tr key={i}>
                <th scope="row">{t(label)}</th>
                <td>{t(a)}</td>
                <td>{t(b)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="panel" id="worked" tabIndex={-1}>
        <strong className="green">{example}</strong>
        <h3>{t(g.question)}</h3>
        <ol>
          {g.solution.map((v, i) => (
            <li key={i}>
              {i === g.solution.length - 1 ? (
                <Highlight>{t(v)}</Highlight>
              ) : (
                t(v)
              )}
            </li>
          ))}
        </ol>
      </section>
      {c.notes.map((n, i) => {
        const definition = t(
          definitions[typeof n.title === "string" ? n.title : n.title.en],
        );
        const question = n.inTextQuestion;
        const points = n.points?.filter((v) => t(v) !== t(question?.answer));
        const repeated =
          question &&
          c.written.some((q) => t(q.question) === t(question.question));
        return (
          <article key={i} className="panel" tabIndex={-1} id={"topic" + i}>
            <h3>
              <span>{String(i + 1).padStart(2, "0")} · </span>
              {t(n.title)}
            </h3>
            {definition && <Highlight definition>{definition}</Highlight>}
            {n.paragraphs?.map((v, j) => {
              const text = t(v);
              const body =
                j === 0 && definition && text.startsWith(definition)
                  ? text.slice(definition.length).trimStart()
                  : text;
              return body ? <p key={j}>{body}</p> : null;
            })}
            {points && points.length > 0 && (
              <ul>
                {points.map((v, j) => (
                  <li key={j}>{t(v)}</li>
                ))}
              </ul>
            )}
            {question && (
              <div className={repeated ? "snRepeated" : undefined}>
                <h4>{t(question.question)}</h4>
                <Highlight>{t(question.answer)}</Highlight>
              </div>
            )}
          </article>
        );
      })}
      <section className="panel" tabIndex={-1} id="review">
        <h3>{revision}</h3>
        <ul>
          {c.summary.map((x, i) => (
            <li key={i}>{t(x)}</li>
          ))}
        </ul>
        <aside>
          <b>{t("Watch out", "ध्यान दें")} · </b>
          {t(c.mistake)}
        </aside>
        <h3>{t("Key formulas & relationships", "मुख्य सूत्र और संबंध")}</h3>
        {c.formulas.map((f, i) => (
          <div className="snFormula" key={i}>
            <b>{f.expression}</b>
            <div>{t(f.meaning)}</div>
            <small>{t(f.units)}</small>
          </div>
        ))}
      </section>
      <section className="panel" id="written" tabIndex={-1}>
        <h3>{exam}</h3>
        <p>
          {t(
            "Write your answer first, then open the question to check it.",
            "पहले अपना उत्तर लिखें, फिर जाँचने के लिए प्रश्न खोलें।",
          )}
        </p>
        {c.written.map((q, i) => (
          <details key={i}>
            <summary>
              {i + 1}. {t(q.question)}
            </summary>
            <Highlight>{t(q.answer)}</Highlight>
          </details>
        ))}
      </section>
      <button className="snBack" onClick={() => jump("overview")}>
        <ArrowUp size={16} />
        {t("Chapter overview", "अध्याय का सार")}
      </button>
    </div>
  );
}
