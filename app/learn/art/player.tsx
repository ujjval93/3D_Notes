"use client";
import { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useText } from "../../shell";
import { Activity } from "../../activity";
import type { Chapter } from "../../library";
import { drawing, type Shape } from "./design";
import "./player.css";

export default function ArtPlayer({ chapter }: { chapter: Chapter }) {
  const t = useText();
  const options: Shape[] =
    chapter.id === "ten-art-4" ? ["circle"] : ["square", "rectangle"];
  const [choice, choose] = useState<Shape | "practice">(options[0]);
  const names = {
    circle: t("Lotus", "कमल"),
    square: t("Lotus & fish", "कमल और मछली"),
    rectangle: t("Lotus & duck", "कमल और बतख"),
    practice: t("Manual practice", "चरण अभ्यास"),
  };
  return (
    <section className="alekhan">
      <div className="row">
        {[...options, "practice" as const].map((s) => (
          <button
            key={s}
            aria-pressed={s === choice}
            className={s === choice ? "selected" : ""}
            onClick={() => choose(s)}
          >
            {names[s]}
          </button>
        ))}
      </div>
      {choice === "practice" ? (
        <Activity chapter={chapter} writing={false} />
      ) : (
        <Player key={choice} shape={choice} name={names[choice]} />
      )}
    </section>
  );
}
function Player({ shape, name }: { shape: Shape; name: string }) {
  const t = useText(),
    circle = shape === "circle",
    rect = shape === "rectangle";
  const lines = useMemo(() => drawing(shape), [shape]);
  const [position, set] = useState(-1),
    [playing, play] = useState(false),
    [speed, rate] = useState(1);
  const end = lines.length + 14;
  const preview = position < 0;
  const progress = preview ? end : position;
  const stage = lines[Math.floor(progress)]?.stage ?? 4;
  const steps = [
    circle
      ? t(
          "Set your compass to 4 cm and draw an 8 cm circle.",
          "परकार में 4 सेमी लेकर 8 सेमी व्यास का वृत्त बनाओ।",
        )
      : rect
        ? t(
            "Draw a 16 × 12 cm rectangle. Keep an even border.",
            "16 × 12 सेमी का आयत बनाओ। चारों ओर बराबर किनारा छोड़ो।",
          )
        : t(
            "Draw an 18 cm square. Mark the centre using light diagonals.",
            "18 सेमी का वर्ग बनाओ। हल्के विकर्णों से केंद्र खोजो।",
          ),
    rect
      ? t(
          "Keep the left side free. Layer the lotus petals on the right.",
          "बाईं ओर जगह छोड़ो। दाईं ओर कमल की पंखुड़ियाँ बनाओ।",
        )
      : t(
          "Divide the centre into eight parts. Repeat a petal in each part.",
          "केंद्र के चारों ओर आठ बराबर भाग करो। हर भाग में एक पंखुड़ी बनाओ।",
        ),
    t(
      "Add buds and leaves. Leave a little white space around each tip.",
      "कलियाँ और पत्तियाँ जोड़ो। हर नोक के पास थोड़ी खाली जगह रखो।",
    ),
    rect
      ? t(
          "Draw the body and neck of the duck, then add ripples.",
          "बतख का शरीर और गर्दन बनाओ। नीचे लहरें जोड़ो।",
        )
      : circle
        ? t(
            "Repeat dots along the rim and detail each petal.",
            "किनारे पर बराबर दूरी से बिंदियाँ और पंखुड़ियों में बारीक आकृतियाँ बनाओ।",
          )
        : t(
            "Draw a fish along each side, turning the sheet a quarter turn each time.",
            "हर भुजा पर एक मछली बनाओ। हर बार कागज़ को चौथाई घुमाओ।",
          ),
    t(
      "Use three watercolours. Let each section dry before painting its neighbour.",
      "तीन जलरंग भरो। एक भाग सूखने के बाद उसके पास रंग लगाओ।",
    ),
  ];
  useEffect(() => {
    if (!playing) return;
    let last = performance.now(),
      frame = 0;
    function tick(now: number) {
      const delta = Math.max(0, Math.min(80, now - last));
      last = now;
      set((value) =>
        Math.min(end, value + (delta * speed) / (value < 2 ? 1550 : 390)),
      );
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, speed, end]);
  useEffect(() => {
    if (position === end) play(false);
  }, [position, end]);
  const complete = position === end;
  const dimension = circle ? "Ø 8 cm" : rect ? "16 × 12 cm" : "18 × 18 cm";
  return (
    <div className="panel artPlayer">
      <div className="between">
        <strong>
          {name} · {dimension}
        </strong>
        <small>
          {t("UP Board practice", "यूपी बोर्ड अभ्यास")} ·{" "}
          {circle
            ? t("Circle", "वृत्त")
            : rect
              ? "2025 · 830 DD"
              : "2024 · 830 IV"}
        </small>
      </div>
      <svg
        className="artSheet"
        viewBox="-240 -180 480 360"
        role="img"
        aria-label={name + " " + dimension}
      >
        {lines.map(({ d, color, transform, width }, i) => {
          const fraction = Math.max(0, Math.min(1, progress - i));
          if (!fraction) return null;
          const fill = Math.max(
            0,
            Math.min(
              1,
              (progress - lines.length - (i / lines.length) * 10) / 4,
            ),
          );
          return (
            <path
              key={i}
              d={d}
              transform={transform}
              stroke="#183d45"
              strokeWidth={width}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
              strokeDasharray="1 1"
              strokeDashoffset={1 - fraction}
              fill={color || "none"}
              fillOpacity={fill}
            />
          );
        })}
      </svg>
      <input
        type="range"
        min="0"
        max={end}
        step=".01"
        value={preview ? 0 : progress}
        aria-label={t("Drawing progress", "चित्र की प्रगति")}
        onChange={(e) => {
          play(false);
          set(e.target.valueAsNumber);
        }}
      />
      <div className="row">
        <button
          className="primary"
          onClick={() => {
            if (preview || complete) set(0);
            play(!playing);
          }}
        >
          {playing ? <Pause size={17} /> : <Play size={17} />}
          {playing
            ? t("Pause", "रोकें")
            : preview
              ? t("Play", "चलाएँ")
              : complete
                ? t("Replay", "फिर चलाएँ")
                : position === 0
                  ? t("Play", "चलाएँ")
                  : t("Resume", "आगे चलाएँ")}
        </button>
        <button
          onClick={() => {
            play(false);
            set(0);
          }}
        >
          <RotateCcw size={16} />
          {t("Reset", "शुरू से")}
        </button>
        <select
          aria-label={t("Playback speed", "गति")}
          value={speed}
          onChange={(e) => rate(Number(e.target.value))}
        >
          {[0.5, 1, 2].map((n) => (
            <option key={n} value={n}>
              {n}×
            </option>
          ))}
        </select>
      </div>
      <p role="status">
        <b>
          {preview
            ? t("Preview", "नमूना")
            : complete
              ? t("Finished", "पूरा हुआ")
              : t("Step", "चरण") + " " + (stage + 1) + "/5"}
        </b>{" "}
        ·{" "}
        {preview
          ? t(
              "Press Play to draw along. Pause to copy a stroke.",
              "चित्र बनाना शुरू करने के लिए चलाएँ दबाओ। रेखा उतारने के लिए बीच में रोको।",
            )
          : steps[stage]}
      </p>
    </div>
  );
}
