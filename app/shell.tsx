"use client";
import { createContext, useContext, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Layers,
  Sun,
  Moon,
  Search,
  ChartNoAxesColumn,
  Trophy,
  BookOpen,
  Zap,
  House,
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
  const nav = [
    ["/", "Home", "होम", House],
    ["/learn", "Learn", "पढ़ें", BookOpen],
    ["/practice", "Practice", "अभ्यास", Zap],
    ["/talent", "Talent Hunt", "टैलेंट हंट", Trophy],
    ["/progress", "Progress", "प्रगति", ChartNoAxesColumn],
  ] as const;
  return (
    <Language.Provider value={lang}>
      <div className={light ? "site light" : "site"}>
        <header>
          <div className="wrap head">
            <Link className="brand" href="/">
              <Layers size={30} strokeWidth={2.6} />
              Vigyan<span>Darshan</span>
            </Link>
            <nav>
              {nav.map(([url, en, hi, Icon]) => (
                <Link
                  key={url}
                  href={url}
                  aria-current={path === url ? "page" : undefined}
                >
                  <Icon size={19} />
                  {lang === "en" ? en : hi}
                </Link>
              ))}
            </nav>
            <div className="actions">
              <Link
                className="icon"
                href="/learn?search=1"
                aria-label="Search lessons"
              >
                <Search size={20} />
              </Link>
              <button
                onClick={() => {
                  const next = lang === "hi" ? "en" : "hi";
                  setLang(next);
                  save("vd-settings", { lang: next, light });
                }}
              >
                {lang === "hi" ? "EN" : "हिंदी"}
              </button>
              <button
                className="icon"
                aria-label="Switch theme"
                onClick={() => {
                  setLight(!light);
                  save("vd-settings", { lang, light: !light });
                }}
              >
                {light ? <Moon size={19} /> : <Sun size={19} />}
              </button>
            </div>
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
