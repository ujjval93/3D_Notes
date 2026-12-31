"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useText, read } from "../shell";
import { Result } from "../quiz";
export default function Progress() {
  const [rows, set] = useState<Result[]>([]),
    t = useText();
  useEffect(() => set(read("vd-attempts", [])), []);
  return (
    <div className="narrow">
      <h2>{t("Your progress", "आपकी प्रगति")}</h2>
      <p>
        {t(
          "Last 100 rounds on this device. Earlier book scores appear in each lesson.",
          "इस उपकरण पर पिछले 100 क्विज़। पुराने अंक संबंधित अध्याय में देखें।",
        )}
      </p>
      {rows.length === 0 ? (
        <Link className="primary" href="/practice">
          {t("Take your first quiz", "पहला क्विज़ शुरू करें")} →
        </Link>
      ) : (
        rows.map((r, i) => (
          <div key={i} className="panel between">
            <div>
              <strong>{r.title}</strong>
              <p>
                {new Date(r.when).toLocaleDateString("en-IN")} · {r.seconds}s
              </p>
            </div>
            <b className="green">
              {r.score}/{r.total}
            </b>
          </div>
        ))
      )}
    </div>
  );
}
