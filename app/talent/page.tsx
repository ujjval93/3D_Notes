"use client";
import { useState, useEffect } from "react";
import { Quiz, type Question } from "../quiz";
import { useText, read } from "../shell";
import {
  Trophy,
  ArrowRight,
  Shuffle,
  Check,
  FlaskConical,
  Atom,
  Leaf,
  Calculator,
  Brain,
  BookOpen,
  Languages,
  Globe,
  Landmark,
  Orbit,
  ClipboardList,
  RotateCcw,
} from "lucide-react";
import bank from "./counts.json";
import { makePaper } from "./paper";
import "./talent.css";

const subjects = {
  Mixed: ["मिश्रित पेपर", Shuffle, "#ff843e"],
  Maths: ["गणित", Calculator, "#47a5ee"],
  Science: ["विज्ञान", FlaskConical, "#32b98a"],
  Physics: ["भौतिक विज्ञान", Orbit, "#4a9df5"],
  Chemistry: ["रसायन विज्ञान", Atom, "#bc7df4"],
  Biology: ["जीव विज्ञान", Leaf, "#3bb885"],
  "Social Science": ["सामाजिक विज्ञान", Landmark, "#dd9760"],
  Hindi: ["हिंदी", Languages, "#e682a0"],
  English: ["अंग्रेज़ी", BookOpen, "#9888ff"],
  Reasoning: ["तर्कशक्ति", Brain, "#36b9c7"],
  GK: ["सामान्य ज्ञान", Globe, "#e6a827"],
} as const;
type Subject = keyof typeof subjects;
type Grade = keyof typeof bank;
type Item = Question & { subject: Subject; family?: string };
const sizes = [5, 10, 20, 30, 50];
const total = Object.values(bank).reduce((sum, g) => sum + g.total, 0);
export default function Talent() {
  const t = useText();
  const [grade, setGrade] = useState<Grade>("9"),
    [subject, setSubject] = useState<Subject>("Mixed");
  const [length, setLength] = useState(10),
    [items, setItems] = useState<Item[]>([]),
    [best, setBest] = useState(-1);
  const [loading, load] = useState(false),
    [error, fail] = useState(false),
    [finished, finish] = useState(false);
  const counts: Partial<Record<Subject, number>> = {
    Mixed: bank[grade].total,
    ...bank[grade].counts,
  };
  const count = counts[subject]!;
  const available = sizes.filter((x) => x <= count);
  const size = Math.min(length, available[available.length - 1]);
  const id = "talent-v1-" + grade + (subject === "Mixed" ? "" : "-" + subject);
  const name = (s: Subject) =>
    t(s === "Mixed" ? "Mixed paper" : s, subjects[s][0]);
  const title = t("Class", "कक्षा") + " " + grade + " · " + name(subject);
  useEffect(() => {
    setBest(read(id + "-" + size, -1));
  }, [id, size, items]);
  async function begin() {
    load(true);
    fail(false);
    try {
      // The selected grade travels with this build, even if public/books is stale.
      const { default: questions } = await import(`./generated/${grade}.json`);
      if (!Array.isArray(questions)) throw Error("Invalid question bank");
      setItems(makePaper(questions as Item[], subject, size));
      finish(false);
      window.scrollTo(0, 0);
    } catch (cause) {
      console.error("Talent Hunt could not start", grade, subject, cause);
      fail(true);
    } finally {
      load(false);
    }
  }
  if (items.length)
    return (
      <div className="narrow huntExam">
        <div className="between">
          <div className="eyebrow">
            <Trophy size={17} /> Talent Hunt
          </div>
          <button
            onClick={() => {
              if (
                finished ||
                confirm(t("Leave this unfinished paper?", "अधूरा पेपर छोड़ें?"))
              ) {
                setItems([]);
                window.scrollTo(0, 0);
              }
            }}
          >
            {finished
              ? t("Choose paper", "पेपर चुनें")
              : t("Exit paper", "पेपर छोड़ें")}
          </button>
        </div>
        <Quiz
          exam
          items={items.map((q) => ({
            ...q,
            tag: { en: q.subject, hi: subjects[q.subject][0] },
          }))}
          title={title}
          id={id}
          onFinish={finish}
        />
      </div>
    );
  return (
    <section className="hunt">
      <div className="huntTitle">
        <div className="huntCup">
          <Trophy size={34} />
        </div>
        <div>
          <h1>Talent Hunt</h1>
          <p>
            {t("Classes 6–12", "कक्षा 6–12")} · {total.toLocaleString("en-US")}{" "}
            {t("practice questions", "अभ्यास प्रश्न")}
          </p>
        </div>
      </div>
      <fieldset disabled={loading}>
        <div className="huntMain">
          <div className="huntSetup">
            <h2>{t("Choose your class", "कक्षा चुनें")}</h2>
            <div className="huntGrades">
              {(Object.keys(bank) as Grade[]).map((g) => (
                <button
                  key={g}
                  aria-pressed={g === grade}
                  onClick={() => {
                    setGrade(g);
                    setSubject("Mixed");
                    fail(false);
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
            <h2>{t("Choose a paper", "पेपर चुनें")}</h2>
            <div className="huntSubjects">
              {(Object.keys(subjects) as Subject[])
                .filter((s) => counts[s])
                .map((s) => {
                  const [, Icon, color] = subjects[s];
                  return (
                    <button
                      key={s}
                      className={s === "Mixed" ? "mixed" : ""}
                      aria-pressed={subject === s}
                      onClick={() => setSubject(s)}
                    >
                      <span
                        className="huntIcon"
                        style={{ backgroundColor: color + "22" }}
                      >
                        <Icon size={21} color={color} />
                      </span>
                      <span>
                        <strong>{name(s)}</strong>
                        <small>
                          {s === "Mixed" && t("All subjects · ", "सभी विषय · ")}
                          {counts[s]} {t("questions", "प्रश्न")}
                        </small>
                      </span>
                      <i>{subject === s && <Check size={14} />}</i>
                    </button>
                  );
                })}
            </div>
          </div>
          <aside className="huntSummary">
            <div className="eyebrow">
              <ClipboardList size={18} />
              {t("Your paper", "आपका पेपर")}
            </div>
            <h2>{title}</h2>
            <h3>{t("Number of questions", "प्रश्नों की संख्या")}</h3>
            <div className="huntSizes">
              {available.map((n) => (
                <button
                  key={n}
                  aria-pressed={size === n}
                  onClick={() => setLength(n)}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="huntInfo">
              <div>
                {t("Total marks", "कुल अंक")}
                <strong>{size}</strong>
              </div>
              <div>
                {t("Time limit", "समय सीमा")}
                <strong>{t("None", "कोई नहीं")}</strong>
              </div>
              <div>
                {t("Personal best", "सर्वश्रेष्ठ अंक")}
                <strong>{best >= 0 ? best + "/" + size : "—"}</strong>
              </div>
            </div>
            <p>
              {t(
                "One mark per correct answer. Review explanations after you finish.",
                "हर सही उत्तर का एक अंक। पेपर पूरा करने के बाद हर प्रश्न का हल देखें।",
              )}
            </p>
            {error && (
              <p role="alert">
                {t(
                  "Could not load the paper. Refresh the page and try again.",
                  "पेपर लोड नहीं हुआ। पेज रिफ्रेश करके फिर कोशिश करें।",
                )}
              </p>
            )}
            <button className="primary" onClick={begin}>
              {loading
                ? t("Preparing…", "तैयार हो रहा है…")
                : error
                  ? t("Retry", "फिर कोशिश करें")
                  : t("Start paper", "पेपर शुरू करें")}
              {error ? <RotateCcw size={18} /> : <ArrowRight size={18} />}
            </button>
            <small>
              {t(
                "Questions use their available languages. Practice answers are unofficial.",
                "प्रश्न उपलब्ध भाषा में हैं। अभ्यास के उत्तर आधिकारिक नहीं हैं।",
              )}
            </small>
          </aside>
        </div>
      </fieldset>
    </section>
  );
}
