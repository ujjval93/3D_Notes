"use client";
import { useState, useEffect } from "react";
import bank from "../../dist/data/talent.json";
import { Quiz, Question } from "../quiz";
import { useText, read } from "../shell";
import { Trophy } from "lucide-react";
export default function Talent() {
  const t = useText();
  const [grade, g] = useState<keyof typeof bank>("9"),
    [size, n] = useState(10),
    [items, start] = useState<Question[]>([]),
    [best, setBest] = useState(-1);
  useEffect(() => {
    setBest(read("talent-v1-" + grade + "-" + size, -1));
  }, [grade, size, items]);
  function begin() {
    const pool = bank[grade].slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    start(
      pool
        .slice(0, size)
        .map((q) => ({
          question: q.question,
          correct: q.correct,
          options: q.options.map((text) => ({ text })),
          source: "Class " + q.source.replaceAll("_", " ") + " · Q" + q.number,
          why: "why" in q ? String(q.why) : undefined,
        })),
    );
  }
  return (
    <div className="narrow">
      <div className="eyebrow">
        <Trophy size={18} />
        SKIC · Talent Hunt
      </div>
      {items.length ? (
        <>
          <Quiz
            exam
            items={items}
            id={"talent-v1-" + grade}
            title={"Talent Hunt · " + grade}
          />
          <button
            onClick={() => {
              if (confirm(t("Leave this round?", "क्विज़ छोड़ें?"))) start([]);
            }}
          >
            {t("Change class", "कक्षा बदलें")}
          </button>
        </>
      ) : (
        <section className="panel">
          <h2>{t("Choose your class", "कक्षा चुनें")}</h2>
          <p>
            {t(
              "Mixed subjects · One point per correct answer. Review solutions at the end.",
              "मिश्रित विषय · हर सही उत्तर का 1 अंक। अंत में हल देखें।",
            )}
          </p>
          <div className="row">
            {(Object.keys(bank) as (keyof typeof bank)[]).map((x) => (
              <button
                className={grade === x ? "selected" : ""}
                key={x}
                onClick={() => g(x)}
              >
                {x}
              </button>
            ))}
          </div>
          <h3>{t("Round length", "प्रश्नों की संख्या")}</h3>
          <div className="row">
            {[10, 20].map((x) => (
              <button
                key={x}
                className={size === x ? "selected" : ""}
                onClick={() => n(x)}
              >
                {x} {t("questions", "प्रश्न")}
              </button>
            ))}
          </div>
          <p>
            {best >= 0
              ? t("Personal best", "सर्वश्रेष्ठ") + " · " + best + "/" + size
              : ""}
          </p>
          <button className="primary" onClick={begin}>
            {t("Start round", "शुरू करें")} →
          </button>
          <p>
            <small>
              {t(
                "Questions retain their original language. Practice answers are unofficial.",
                "प्रश्न मूल भाषा में हैं। अभ्यास के उत्तर आधिकारिक नहीं हैं।",
              )}
            </small>
          </p>
        </section>
      )}
    </div>
  );
}
