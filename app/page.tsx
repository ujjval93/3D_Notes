"use client";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  GraduationCap,
  Atom,
  Shapes,
  Earth,
  BookOpen,
  Palette,
  Trophy,
  Files,
  ArrowUpRight,
} from "lucide-react";
import catalog from "./catalog.json";
import { useText } from "./shell";
import { Quiz } from "./quiz";
const demo = [
  [
    "A car travels 120 km in 2 hours. What is its average speed?",
    "एक कार 2 घंटे में 120 किमी चलती है। औसत चाल क्या है?",
    ["40 km/h", "60 km/h", "80 km/h", "120 km/h"],
    1,
    "Speed = distance ÷ time = 120 ÷ 2 = 60 km/h.",
    "चाल = दूरी ÷ समय = 120 ÷ 2 = 60 किमी/घंटा।",
  ],
  [
    "Which planet is closest to the Sun?",
    "सूर्य के सबसे निकट कौन सा ग्रह है?",
    ["Earth · पृथ्वी", "Mars · मंगल", "Venus · शुक्र", "Mercury · बुध"],
    3,
    "Mercury has the smallest orbit around the Sun.",
    "बुध की कक्षा सूर्य के सबसे पास है।",
  ],
  [
    "Solve 3x + 4 = 19.",
    "3x + 4 = 19 में x क्या है?",
    ["5", "7", "4", "6"],
    0,
    "Subtract 4, then divide 15 by 3.",
    "4 घटाएँ, फिर 15 को 3 से भाग दें।",
  ],
  [
    "Which gas do plants take in for photosynthesis?",
    "प्रकाश संश्लेषण के लिए पौधे कौन सी गैस लेते हैं?",
    ["O₂", "H₂", "CO₂", "N₂"],
    2,
    "Plants use carbon dioxide and water to make sugars.",
    "पौधे कार्बन डाइऑक्साइड और पानी से शर्करा बनाते हैं।",
  ],
  [
    "What is 15% of 200?",
    "200 का 15% कितना है?",
    ["15", "30", "45", "60"],
    1,
    "10% is 20 and 5% is 10. Add them to get 30.",
    "10% का मान 20 और 5% का 10 है। योग 30 है।",
  ],
] as const;
const items = demo.map(([en, hi, options, correct, a, b]) => ({
  question: { en, hi },
  options: options.map((text) => ({ text })),
  correct,
  why: { en: a, hi: b },
}));
const subjects = [
  ["Science", "विज्ञान", Atom, "#56d3b2"],
  ["Maths", "गणित", Shapes, "#a68afa"],
  ["Social Science", "सामाजिक विज्ञान", Earth, "#5aaafa"],
  ["English", "अंग्रेज़ी", BookOpen, "#ff9964"],
  ["Art", "कला", Palette, "#f484ad"],
] as const;
export default function Home() {
  const t = useText();
  return (
    <>
      <section className="hero">
        <div className="pitch">
          <div className="eyebrow">
            <GraduationCap size={18} />
            {t(
              "Interactive learning · Classes 6–12",
              "इंटरएक्टिव पढ़ाई · कक्षा 6–12",
            )}
          </div>
          <h1>
            {t("See it in 3D.", "3D में देखो।")}
            <br />
            <em>{t("Put it to the test.", "खुद को परखो।")}</em>
          </h1>
          <p>
            {t(
              "Explore a model, read the notes in English or Hindi, then test yourself one question at a time.",
              "मॉडल घुमाकर समझें, हिंदी या अंग्रेज़ी में नोट्स पढ़ें और क्विज़ से अभ्यास करें।",
            )}
          </p>
          <div className="row stats">
            {[
              [catalog.length, t("Chapters", "अध्याय")],
              [
                catalog.reduce((n, c) => n + c.models, 0),
                t("Science scenes", "विज्ञान दृश्य"),
              ],
              [
                (
                  catalog.reduce((n, c) => n + c.questions, 0) + 140
                ).toLocaleString("en-US"),
                t("Questions", "प्रश्न"),
              ],
            ].map(([n, s]) => (
              <div key={s}>
                <strong>{n}</strong>
                <small>{s}</small>
              </div>
            ))}
          </div>
          <div className="row">
            <Link className="primary" href="/practice">
              {t("Start practice", "अभ्यास करें")} <ArrowRight size={19} />
            </Link>
            <Link
              className="button"
              href={"/learn?lab=1&lesson=" + catalog[0].key}
            >
              <Box size={19} />
              {t("Explore 3D", "3D देखें")}
            </Link>
          </div>
        </div>
        <Quiz mini items={items} title="Quick Quiz" id="quick" />
      </section>
      <Link className="banner panel" href="/papers">
        <Files size={28} />
        <div>
          <strong>
            {t("UP Board papers · 2022–2026", "यूपी बोर्ड प्रश्नपत्र · 2022–2026")}
          </strong>
          <p>
            {t(
              "Class 10 & 12 papers, Vedantu and ALLEN study resources, and solved practice questions",
              "कक्षा 10 और 12 के पेपर, Vedantu और ALLEN की सामग्री और हल सहित अभ्यास प्रश्न",
            )}
          </p>
        </div>
        <ArrowRight />
      </Link>
      <div className="between">
        <h2>{t("Browse subjects", "विषय चुनें")}</h2>
        <Link className="more" href="/learn">
          {t("All chapters", "सभी अध्याय")} <ArrowRight size={16} />
        </Link>
      </div>
      <div className="subjects">
        {subjects.map(([name, hi, Icon, color]) => {
          const rows = catalog.filter((x) => x.subject === name);
          return (
            <Link
              key={name}
              href={"/learn?subject=" + encodeURIComponent(name)}
              style={{ "--tint": color } as React.CSSProperties}
            >
              <Icon size={40} strokeWidth={1.65} />
              <ArrowUpRight size={18} />
              <strong>{t(name, hi)}</strong>
              <small>
                {rows.length}{" "}
                {t(rows.length === 1 ? "chapter" : "chapters", "अध्याय")}
              </small>
            </Link>
          );
        })}
      </div>
      <Link className="banner panel" href="/talent">
        <Trophy />
        <div>
          <strong>Talent Hunt</strong>
          <p>
            {t(
              "140 questions from 19 school papers · Classes 6–12",
              "19 प्रश्नपत्रों से 140 प्रश्न · कक्षा 6–12",
            )}
          </p>
        </div>
        <ArrowRight />
      </Link>
      <div className="row">
        {["LKG", "UKG"].map((g) => (
          <a
            key={g}
            className="button"
            href={"/books/early/index.html?class=" + g}
          >
            {g} · {t("Little learners", "नन्हे विद्यार्थी")} ↗
          </a>
        ))}
      </div>
    </>
  );
}
