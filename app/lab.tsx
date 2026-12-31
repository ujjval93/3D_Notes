"use client";
import { useState, useEffect, useRef, useContext } from "react";
import { Language, Words, useText } from "./shell";
type Control = {
  label: Words;
  min: number;
  max: number;
  step: number;
  initial: number;
  unit: string;
};
type Check = {
  question: Words;
  options: Words[];
  correct: number;
  reason: Words;
};
export type Scene = {
  prediction?: Check;
  quick?: Check;
  realLife?: Words;
  missions?: { label: Words }[];
  id: string;
  kind: string;
  title: Words;
  controls: Control[];
  selectors: {
    id: string;
    label: Words;
    options: { value: string | number; label: Words }[];
  }[];
  parameters?: Record<string, unknown>;
  goal: Words;
  observe: Words;
  modelNote: Words;
  legend: unknown;
  graph?: unknown;
};
type Reading = { label: Words; value: Words | number; unit: string };
type Lab = {
  setActive: (v: boolean) => void;
  setPlaying: (v: boolean) => void;
  setValues: (p: number[], extra: object) => void;
  resetView: () => void;
  dispose: () => void;
  setScene: (fn: unknown, p: number[], extra: object) => void;
  objectLabels: unknown;
  graphSpec: unknown;
};
const moduleAt = (path: string) => import(/* webpackIgnore: true */ path);
export function LabView({ scenes }: { scenes: Scene[] }) {
  const [i, set] = useState(0),
    t = useText();
  return (
    <>
      <select
        aria-label="Scene"
        value={i}
        onChange={(e) => set(Number(e.target.value))}
      >
        {scenes.map((s, j) => (
          <option key={j} value={j}>
            {j + 1}. {t(s.title)}
          </option>
        ))}
      </select>
      <Model key={i} scene={scenes[i]} />
    </>
  );
}
function Model({ scene: s }: { scene: Scene }) {
  const t = useText(),
    lang = useContext(Language),
    canvas = useRef<HTMLCanvasElement>(null),
    lab = useRef<Lab | null>(null);
  const [values, setValues] = useState(() => s.controls.map((c) => c.initial));
  const [extra, setExtra] = useState(() => ({
    ...s.parameters,
    ...Object.fromEntries(s.selectors.map((c) => [c.id, c.options[0].value])),
  }));
  const [playing, play] = useState(true),
    [readings, update] = useState<Reading[]>([]),
    [status, set] = useState("loading");
  useEffect(() => {
    let stopped = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    play(!reduced);
    set("loading");
    Promise.all([
      moduleAt("/books/js/engine.js"),
      moduleAt("/books/js/scenes/" + s.kind + ".js"),
    ])
      .then(([engine, mod]) => {
        if (stopped) return;
        const viewer: Lab = new engine.CanvasLab(canvas.current, {
          language: () => lang,
          onReadout: update,
          reduced,
          lowPower: false,
        });
        lab.current = viewer;
        viewer.objectLabels = s.legend;
        viewer.graphSpec = s.graph;
        viewer.setScene(mod.default, values, extra);
        viewer.setActive(true);
        set("ok");
      })
      .catch(() => {
        if (!stopped) set("error");
      });
    return () => {
      stopped = true;
      lab.current?.dispose();
      lab.current = null;
    };
  }, [s, lang]);
  useEffect(() => {
    lab.current?.setValues(values, extra);
  }, [values, extra, status]);
  return (
    <>
      <p>{t(s.goal)}</p>
      <canvas ref={canvas} aria-label={t(s.title)} tabIndex={0} />
      {status === "error" && (
        <p role="alert">
          {t(
            "Could not load this model. Refresh to retry.",
            "मॉडल नहीं खुला। पेज फिर से लोड करें।",
          )}
        </p>
      )}
      <div className="row">
        <button
          disabled={status !== "ok"}
          onClick={() => {
            lab.current?.setPlaying(!playing);
            play(!playing);
          }}
        >
          {playing ? t("Pause", "रोकें") : t("Play", "चलाएँ")}
        </button>
        <button onClick={() => lab.current?.resetView()}>
          {t("Reset view", "दृश्य रीसेट करें")}
        </button>
        <small>
          {t(
            "Drag to rotate · Scroll to zoom",
            "घुमाने के लिए खींचें · ज़ूम के लिए स्क्रॉल करें",
          )}
        </small>
      </div>
      <div className="readings">
        {readings.map((r, j) => (
          <span key={j}>
            {t(r.label)}{" "}
            <b>
              {typeof r.value === "object" ? t(r.value) : r.value} {r.unit}
            </b>
          </span>
        ))}
      </div>
      {s.controls.map((c, i) => (
        <label key={i}>
          {t(c.label)} · {values[i]} {c.unit}
          <input
            type="range"
            min={c.min}
            max={c.max}
            step={c.step}
            value={values[i]}
            onChange={(e) =>
              setValues(
                values.map((v, j) => (i === j ? Number(e.target.value) : v)),
              )
            }
          />
        </label>
      ))}
      {s.selectors.map((c) => (
        <label key={c.id}>
          {t(c.label)}{" "}
          <select
            value={String(extra[c.id])}
            onChange={(e) =>
              setExtra({
                ...extra,
                [c.id]: c.options[e.target.selectedIndex].value,
              })
            }
          >
            {c.options.map((o, i) => (
              <option key={i} value={o.value}>
                {t(o.label)}
              </option>
            ))}
          </select>
        </label>
      ))}
      <h3>{t("What to look for", "क्या देखना है")}</h3>
      <p>{t(s.observe)}</p>
      {s.realLife && (
        <p>
          <b>{t("Everyday example", "रोज़मर्रा का उदाहरण")} · </b>
          {t(s.realLife)}
        </p>
      )}
      {!!s.missions?.length && (
        <>
          <h3>{t("Try it", "खुद करके देखें")}</h3>
          <ul>
            {s.missions.map((m, i) => (
              <li key={i}>{t(m.label)}</li>
            ))}
          </ul>
        </>
      )}
      {s.prediction?.question && <SceneCheck item={s.prediction} />}
      {s.quick?.question && <SceneCheck item={s.quick} />}
      <small>{t(s.modelNote)}</small>
    </>
  );
}

type MathChapter = { engine: string; scenes: Scene[]; id: string };
type MathEngine = {
  destroy: () => void;
  pause: () => boolean;
  setSpeed: (n: number) => void;
};
export function MathView({ chapter }: { chapter: MathChapter }) {
  const [i, set] = useState(0),
    [version, restart] = useState(0),
    [running, play] = useState(false),
    [error, fail] = useState(false);
  const host = useRef<HTMLDivElement>(null),
    engine = useRef<MathEngine | null>(null);
  const t = useText(),
    lang = useContext(Language),
    scene = chapter.scenes[i];
  const animated =
    chapter.engine === "ten-solid" ||
    chapter.engine === "solid" ||
    (chapter.engine === "graph" && Number(chapter.id) === 15) ||
    scene.id === "coin";
  useEffect(() => {
    let stopped = false;
    const target = host.current!;
    fail(false);
    play(false);
    moduleAt("/books/math/js/engines/" + chapter.engine + ".js")
      .then((m) => {
        if (stopped) return;
        const instance: MathEngine = new m.default(target, {
          chapter,
          scene,
          t,
          label: t,
          dual: t,
          onChange: () => {},
          onPlaying: play,
          lowpower: false,
          reload: () => restart((x) => x + 1),
        });
        instance.setSpeed(1);
        engine.current = instance;
      })
      .catch(() => {
        if (!stopped) fail(true);
      });
    return () => {
      stopped = true;
      engine.current?.destroy();
      engine.current = null;
    };
  }, [chapter, scene, lang, version]);
  return (
    <>
      <select
        aria-label="Scene"
        value={i}
        onChange={(e) => set(Number(e.target.value))}
      >
        {chapter.scenes.map((s, j) => (
          <option key={j} value={j}>
            {j + 1}. {t(s.title)}
          </option>
        ))}
      </select>
      <p>{t(scene.goal)}</p>
      <div key={lang + i + "-" + version} ref={host} className="mathHost">
        <svg
          className="mathCanvas"
          viewBox="0 0 600 400"
          role="img"
          tabIndex={0}
          aria-label={t(scene.title)}
        />
        <p className="readout" role="status" />
        <div className="controls" />
      </div>
      {error && (
        <p role="alert">
          {t(
            "Could not load this activity. Refresh to retry.",
            "गतिविधि नहीं खुली। पेज फिर से लोड करें।",
          )}
        </p>
      )}
      <div className="row">
        {animated && (
          <button onClick={() => play(!!engine.current?.pause())}>
            {running ? t("Pause", "रोकें") : t("Play", "चलाएँ")}
          </button>
        )}
        <button onClick={() => restart((x) => x + 1)}>
          {t("Restart", "फिर से शुरू करें")}
        </button>
      </div>
      <p>{t(scene.observe)}</p>
    </>
  );
}

function SceneCheck({ item }: { item: Check }) {
  const [pick, choose] = useState<number>();
  const t = useText();
  return (
    <div className="sceneCheck">
      <h4>{t(item.question)}</h4>
      {item.options.map((option, i) => (
        <button
          key={i}
          aria-pressed={pick === i}
          className={pick === i ? "selected" : ""}
          onClick={() => choose(i)}
        >
          {t(option)}
        </button>
      ))}
      {pick !== undefined && (
        <p role="status">
          <b>
            {pick === item.correct
              ? t("Correct", "सही")
              : t("Try again", "फिर प्रयास करें")}
          </b>{" "}
          · {t(item.reason)}
        </p>
      )}
    </div>
  );
}
