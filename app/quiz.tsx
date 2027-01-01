"use client";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  RotateCcw,
  Timer,
  Flame,
  X,
  Zap,
} from "lucide-react";
import { read, save, useText, Words } from "./shell";
export type Question = {
  question: Words;
  options: { text: Words; reason?: Words }[];
  correct: number;
  source?: Words;
  tag?: Words;
  why?: Words;
};
export type Result = {
  id: string;
  title: string;
  score: number;
  total: number;
  when: number;
  seconds: number;
};
export function Quiz({
  items,
  title,
  id,
  mini = false,
  exam = false,
  onFinish,
}: {
  items: Question[];
  title: string;
  id: string;
  mini?: boolean;
  exam?: boolean;
  onFinish?: (finished: boolean) => void;
}) {
  const t = useText();
  const [list, setList] = useState(items),
    [index, setIndex] = useState(0),
    [answers, answer] = useState<number[]>([]),
    [checked, check] = useState(false),
    [finished, finish] = useState(false),
    [review, setReview] = useState(false);
  const [onlyWrong, filterWrong] = useState(false);
  const [seconds, time] = useState(0),
    [active, run] = useState(!mini),
    [retry, setRetry] = useState(false);
  const current = list[index],
    choice = answers[index],
    total = list.length;
  const correct = (q: Question, i: number) => q.correct === answers[i];
  const score = list.filter(correct).length;
  const wrong = list.filter((q, i) => !correct(q, i));
  const streak = list
    .slice(0, index + Number(checked))
    .reduce((n, q, i) => (correct(q, i) ? n + 1 : 0), 0);
  useEffect(() => {
    if (!active || finished) return;
    const start = Date.now();
    const timer = setInterval(
      () => time(Math.floor((Date.now() - start) / 1000)),
      1000,
    );
    return () => clearInterval(timer);
  }, [active, finished, list]);
  function reset(subset: Question[], mistakes = false) {
    setList([...subset]);
    setIndex(0);
    answer([]);
    check(false);
    finish(false);
    onFinish?.(false);
    filterWrong(false);
    setReview(false);
    time(0);
    setRetry(mistakes);
  }
  function submit() {
    if (exam) {
      const missing = list.findIndex((_, i) => answers[i] === undefined);
      if (missing >= 0) {
        setIndex(missing);
        return;
      }
    }
    finish(true);
    onFinish?.(true);
    const history = read<Result[]>("vd-attempts", []);
    save(
      "vd-attempts",
      [
        {
          id,
          title: title + (retry ? " · Retry" : ""),
          total,
          score,
          when: Date.now(),
          seconds,
        },
        ...history,
      ].slice(0, 100),
    );
    if (exam && !retry) {
      const key = id + "-" + total;
      save(key, Math.max(score, read<number>(key, 0)));
    }
  }
  function next() {
    if (!exam && !checked) {
      check(true);
      return;
    }
    if (index === total - 1) {
      submit();
      return;
    }
    setIndex(index + 1);
    check(false);
  }
  if (finished) {
    const summary = new Map<string, { score: number; total: number }>();
    list.forEach((q, i) => {
      if (!q.tag) return;
      const label = t(q.tag);
      const row = summary.get(label) ?? { score: 0, total: 0 };
      row.total++;
      if (correct(q, i)) row.score++;
      summary.set(label, row);
    });
    return (
      <section className="panel quiz results">
        <div className="eyebrow">
          <Check size={16} />
          {t("Round complete", "अभ्यास पूरा")}
        </div>
        <h2>
          {score} / {total} · {Math.round((score / total) * 100)}%
        </h2>
        <p>
          {title} · {seconds}s
        </p>
        {summary.size > 1 && (
          <div className="breakdown">
            {[...summary].map(([label, row]) => (
              <span key={label}>
                {label} ·{" "}
                <b>
                  {row.score}/{row.total}
                </b>
              </span>
            ))}
          </div>
        )}
        <div className="row">
          <button
            className={exam ? "" : "primary"}
            onClick={() => reset(items)}
          >
            <RotateCcw size={16} />
            {t("Try again", "फिर से")}
          </button>
          {wrong.length > 0 && (
            <button onClick={() => reset(wrong, true)}>
              {t("Retry mistakes", "गलत प्रश्न दोहराएँ")} ({wrong.length})
            </button>
          )}
          <button
            className={exam ? "primary" : ""}
            aria-expanded={review}
            onClick={() => setReview(!review)}
          >
            {review ? t("Close", "बंद करें") : t("Review answers", "उत्तर देखें")}
          </button>
        </div>
        {review && exam && wrong.length > 0 && (
          <div className="row" style={{ marginTop: 16 }}>
            <button
              className={!onlyWrong ? "selected" : ""}
              aria-pressed={!onlyWrong}
              onClick={() => filterWrong(false)}
            >
              {t("All answers", "सभी उत्तर")} ({total})
            </button>
            <button
              className={onlyWrong ? "selected" : ""}
              aria-pressed={onlyWrong}
              onClick={() => filterWrong(true)}
            >
              {t("Incorrect", "गलत उत्तर")} ({wrong.length})
            </button>
          </div>
        )}
        {review &&
          list.map((q, i) => {
            if (onlyWrong && correct(q, i)) return null;
            const why = t(q.why || q.options[q.correct].reason);
            return (
              <article key={i}>
                {exam && (
                  <small>
                    {[t(q.tag), t(q.source)].filter(Boolean).join(" · ")}
                  </small>
                )}
                <h3>
                  {i + 1}. {t(q.question)}
                </h3>
                {!correct(q, i) && (
                  <p className="red">
                    ✗ {t("Your answer", "आपका उत्तर")} ·{" "}
                    {t(q.options[answers[i]].text)}
                  </p>
                )}
                <p className="green">
                  ✓{" "}
                  {correct(q, i)
                    ? t("You got it right", "आपका उत्तर सही है")
                    : t("Correct answer", "सही उत्तर")}{" "}
                  · {t(q.options[q.correct].text)}
                </p>
                {why && (
                  <div className="reviewReason">
                    <b>{t("Explanation", "समझें क्यों")}</b> {why}
                  </div>
                )}
              </article>
            );
          })}
      </section>
    );
  }
  return (
    <section className={"panel quiz " + (mini ? "mini" : "")}>
      <div className="between">
        <strong className="quiztitle">
          <Zap size={18} fill="currentColor" />
          {mini ? t("Quick Quiz", "झटपट क्विज़") : title}
        </strong>
        <span className="clock">
          <Timer size={16} />
          {String(Math.floor(seconds / 60)).padStart(2, "0")}:
          {String(seconds % 60).padStart(2, "0")}
        </span>
      </div>
      <div className="track">
        <i style={{ width: ((index + 1) / total) * 100 + "%" }} />
      </div>
      <div className="between">
        <small>
          {t("Question", "प्रश्न")} {index + 1} / {total}
        </small>
        {exam ? (
          <small>
            {answers.filter((a) => a !== undefined).length}{" "}
            {t("answered", "हल किए")}
          </small>
        ) : (
          <span className="streak">
            <Flame size={15} fill="currentColor" />
            {streak} {t("streak", "लगातार सही")}
          </span>
        )}
      </div>
      {exam && (
        <div className="steps">
          {list.map((_, i) => (
            <button
              key={i}
              className={
                i === index
                  ? "selected"
                  : answers[i] !== undefined
                    ? "done"
                    : ""
              }
              onClick={() => setIndex(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
      {(current.tag || current.source) && (
        <small>
          {[t(current.tag), t(current.source)].filter(Boolean).join(" · ")}
        </small>
      )}
      <h3 aria-live="polite">{t(current.question)}</h3>
      <div className="choices">
        {current.options.map((o, i) => {
          const right = checked && i === current.correct,
            bad = checked && choice === i && !right;
          return (
            <button
              key={i}
              aria-pressed={choice === i}
              disabled={checked}
              className={
                right ? "right" : bad ? "bad" : choice === i ? "selected" : ""
              }
              onClick={() => {
                run(true);
                answer((old) => {
                  const copy = old.slice();
                  copy[index] = i;
                  return copy;
                });
              }}
            >
              <b>{"ABCD"[i]}</b>
              <span>{t(o.text)}</span>
              {right ? <Check /> : bad ? <X /> : <i />}
            </button>
          );
        })}
      </div>
      {checked && (
        <div role="status" className="explanation">
          <strong className={choice === current.correct ? "green" : "red"}>
            {choice === current.correct
              ? t("Correct!", "सही!")
              : t("Not quite", "गलत उत्तर")}
          </strong>{" "}
          {t(current.why || current.options[current.correct].reason)}
        </div>
      )}
      <div className="row controls">
        {exam && (
          <button disabled={!index} onClick={() => setIndex(index - 1)}>
            {t("Back", "पिछला")}
          </button>
        )}
        <button
          className="primary"
          disabled={!exam && choice === undefined}
          onClick={next}
        >
          {!exam && !checked
            ? t("Check answer", "उत्तर जाँचें")
            : index < total - 1
              ? t("Next question", "अगला प्रश्न")
              : exam && answers.filter((a) => a !== undefined).length < total
                ? t("Go to unanswered", "छूटे प्रश्न पर जाएँ")
                : t("See results", "परिणाम देखें")}
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
