"use client";
import { createContext, useContext, useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Layers,
  Sun,
  Moon,
  Search,
  ChartNoAxesColumn,
  Trophy,
  Files,
  BookOpen,
  Zap,
  House,
  Clock3,
  Menu,
  X,
  Box,
} from "lucide-react";
export type Words = string | { en: string; hi: string };
export const Language = createContext<"en" | "hi">("en");
export function useText() {
  const lang = useContext(Language);
  return (s?: Words, hi?: string) =>
    typeof s === "string"
      ? lang === "hi" && hi
        ? hi
        : s
      : s?.[lang] || s?.en || "";
}
export function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}
export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const update = () => setTime(format.format(new Date()).toLowerCase());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="localTime">
      <Clock3 size={15} />
      <time>{time}</time>
    </span>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [lang, setLang] = useState<"en" | "hi">("en"),
    [light, setLight] = useState(false);
  useEffect(() => {
    const pref = read("vd-settings", {
      lang: "en" as "en" | "hi",
      light: false,
    });
    setLang(pref.lang);
    setLight(pref.light);
    if (
      location.pathname === "/" &&
      location.hash &&
      location.hash !== "#subjects"
    )
      location.replace("/books/science.html" + location.search + location.hash);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const [expanded, toggle] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!expanded) return;
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) toggle(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        toggle(false);
        menu.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);
  const nav = [
    ["/", "Home", "होम", House],
    ["/learn", "Learn", "पढ़ें", BookOpen],
    ["/learn?lab=1&lesson=Science-9-science-matter", "3D Lab", "3D लैब", Box],
    ["/practice", "Practice", "अभ्यास", Zap],
    ["/papers", "Papers", "पेपर", Files],
    ["/progress", "Progress", "प्रगति", ChartNoAxesColumn],
  ] as const;
  return (
    <Language.Provider value={lang}>
      <div className={light ? "site light" : "site"}>
        <header
          ref={header}
          onClick={(e) => {
            if ((e.target as Element).closest("a")) toggle(false);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
          }}
        >
          <div className="head">
            <Link className="brand" href="/">
              <Layers size={27} strokeWidth={2.8} />
              Vigyan<span>Darshan</span>
            </Link>
            <LocalTime />
            <button
              className="menuToggle"
              ref={menu}
              aria-label={lang === "en" ? "Menu" : "मेन्यू"}
              aria-controls="navigation"
              aria-expanded={expanded}
              onClick={() => toggle(!expanded)}
            >
              {expanded ? <X /> : <Menu />}
            </button>
            <div
              id="navigation"
              className={expanded ? "navigation expanded" : "navigation"}
            >
              <nav>
                {nav.map(([url, en, hi, Icon]) => (
                  <Link
                    key={url}
                    href={url}
                    aria-current={path === url ? "page" : undefined}
                  >
                    <Icon size={18} />
                    {lang === "en" ? en : hi}
                  </Link>
                ))}
              </nav>
              <div className="actions">
                <button
                  className="theme"
                  aria-label="Switch theme"
                  onClick={() => {
                    setLight(!light);
                    save("vd-settings", { lang, light: !light });
                  }}
                >
                  {light ? <Moon size={17} /> : <Sun size={17} />}
                </button>
                <div className="languages" role="group" aria-label="Language">
                  {(["en", "hi"] as const).map((next) => (
                    <button
                      key={next}
                      lang={next}
                      aria-pressed={lang === next}
                      onClick={() => {
                        setLang(next);
                        save("vd-settings", { lang: next, light });
                      }}
                    >
                      {next === "en" ? "English" : "हिंदी"}
                    </button>
                  ))}
                </div>
                <Link className="navSearch" href="/learn?search=1">
                  <Search size={15} />
                  {lang === "en" ? "Search" : "खोजें"}
                </Link>
              </div>
            </div>
            <Link
              className="navQuiz"
              href="/talent"
              aria-current={path === "/talent" ? "page" : undefined}
            >
              <Trophy size={16} />
              {lang === "en" ? "Talent Hunt" : "टैलेंट हंट"}
            </Link>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="wrap">
          Vigyan Darshan · 3D Notes{" "}
          <a href="/books/index.html">
            {lang === "en"
              ? "Original books & offline access"
              : "मूल पुस्तकें और ऑफ़लाइन सुविधा"}{" "}
            ↗
          </a>
        </footer>
      </div>
    </Language.Provider>
  );
}
