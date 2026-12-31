import { useEffect, useState, useRef, useContext } from "react";
import { Language, useText, read, save, type Words } from "./shell";
import type { Chapter } from "./library";

type Engine = {
  destroy: () => void;
  ready?: Promise<void>;
  pause: () => boolean;
  resetView: () => void;
  setSpeed: (n: number) => void;
  setLabels: (enabled: boolean) => void;
};
export function Activity({
  chapter,
  writing,
}: {
  chapter: Chapter;
  writing: boolean;
}) {
  const t = useText(),
    language = useContext(Language);
  const host = useRef<HTMLDivElement>(null),
    engine = useRef<Engine | null>(null);
  const [version, restart] = useState(0),
    [playing, play] = useState(false),
    [message, live] = useState(""),
    [error, fail] = useState(false);
  useEffect(() => {
    const target = host.current!;
    const file = writing
      ? "writing"
      : chapter.engine === "step"
        ? "art"
        : chapter.engine;
    let disposed = false;
    const draftKey = "angrezi-darshan-v1";
    const draftState = () =>
      read<{ drafts?: Record<string, string> }>(draftKey, {});
    const esc = (s: string) => {
      const el = document.createElement("span");
      el.textContent = s;
      return el.innerHTML;
    };
    fail(false);
    play(false);
    live("");
    import(/* webpackIgnore: true */ "/books/learn/engines/" + file + ".js")
      .then(async (mod) => {
        if (disposed) return;
        const instance: Engine = new mod.default(target, {
          chapter,
          text: t,
          t,
          dual: t,
          label: (en: string, hi: string) => esc(t(en, hi)),
          H: (v: Words, n = 2) => "<h" + n + ">" + esc(t(v)) + "</h" + n + ">",
          speed: 1,
          lowPower: false,
          live,
          changed: () => {},
          playing: play,
          reload: () => restart((n) => n + 1),
          draft: draftState().drafts?.[chapter.id] ?? "",
          saveDraft: (value: string) => {
            const state = draftState();
            save(draftKey, {
              ...state,
              drafts: { ...state.drafts, [chapter.id]: value },
            });
          },
        });
        engine.current = instance;
        await instance.ready;
      })
      .catch(() => {
        if (!disposed) fail(true);
      });
    return () => {
      disposed = true;
      engine.current?.destroy();
      engine.current = null;
      target.replaceChildren();
    };
  }, [chapter, language, writing, version]);
  return (
    <section className="panel activity">
      <div ref={host} />
      <p role="status">{message}</p>
      {error && (
        <p role="alert">{t("Activity could not load.", "गतिविधि नहीं खुली।")}</p>
      )}
      {!writing && (
        <div className="row" key={version + language}>
          <button onClick={() => play(engine.current?.pause() ?? false)}>
            {playing ? t("Pause", "रोकें") : t("Play", "चलाएँ")}
          </button>
          <button onClick={() => restart((n) => n + 1)}>
            {t("Restart", "फिर शुरू करें")}
          </button>
          <button onClick={() => engine.current?.resetView()}>
            {t("Reset view", "दृश्य रीसेट करें")}
          </button>
          <label>
            <input
              type="checkbox"
              defaultChecked
              onChange={(e) => engine.current?.setLabels(e.target.checked)}
            />{" "}
            {t("Labels", "नाम")}
          </label>
          <select
            aria-label={t("Playback speed", "गति")}
            defaultValue="1"
            onChange={(e) => engine.current?.setSpeed(Number(e.target.value))}
          >
            {[0.5, 1, 2].map((x) => (
              <option key={x} value={x}>
                {x}×
              </option>
            ))}
          </select>
        </div>
      )}
    </section>
  );
}
