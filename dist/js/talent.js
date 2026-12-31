const root = document.querySelector("#hunt"),
  language = document.querySelector("#lang");
let settings = {};
try {
  settings = JSON.parse(localStorage.getItem("vigyan-darshan-v3")) || {};
} catch {}
document.documentElement.dataset.theme = ["light", "dark"].includes(
  settings.theme,
)
  ? settings.theme
  : matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
language.value = settings.language === "en" ? "en" : "hi";
const t = (hi, en) => (language.value === "hi" ? hi : en);
const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
let bank,
  grade = String(settings.selectedClass || 9),
  size = 20,
  mode = "home",
  questions = [],
  answers = [],
  index = 0,
  onlyMissed = false,
  revision = false,
  notice = false;
const scoreKey = () => `talent-v1-${grade}-${size}`;
function best() {
  try {
    return localStorage.getItem(scoreKey());
  } catch {
    return null;
  }
}
function home() {
  const saved = best();
  return `<section class="hero"><small>★ &nbsp; SKIC · ${t("अभ्यास", "PRACTICE")}</small>
 <h1>Talent Hunt</h1>
 <p>${t("कक्षा 6 से 12 तक के प्रश्नपत्रों से चुने गए 140 प्रश्न।", "140 questions selected from Class 6–12 papers.")}</p></section>
 <section><h2>${t("अपनी कक्षा चुनें", "Choose your class")}</h2>
 <div class="grid">${Object.keys(bank)
   .map(
     (g) =>
       `<button data-grade="${g}" aria-pressed="${g === grade}">${g}</button>`,
   )
   .join("")}</div>
 <h2>${t("कितने प्रश्न हल करेंगे?", "How many questions?")}</h2>
 <div class="grid">${[10, 20].map((n) => `<button data-size="${n}" aria-pressed="${n === size}">${n} ${t("प्रश्न", "questions")}</button>`).join("")}</div>
 <p class="meta">${t("मिश्रित विषय · हर सही उत्तर का 1 अंक · कोई नेगेटिव मार्किंग नहीं", "Mixed subjects · 1 point per correct answer · No penalty")}</p>
 ${saved !== null ? `<p>${t("इस डिवाइस पर सर्वश्रेष्ठ अंक", "Best on this device")} · ${saved}/${size}</p>` : ""}
 <div><button class="go" data-action="start">${t("कक्षा", "Class")} ${grade} · ${t("शुरू करें", "Start")} →</button></div></section>
 <small>${t("प्रश्न मूल भाषा में हैं। अभ्यास के लिए उत्तर तैयार किए गए हैं। ये स्कूल की आधिकारिक उत्तर कुंजी नहीं हैं।", "Questions retain their original language. Answers were prepared for practice and are unofficial.")}</small>`;
}
function start(missed) {
  revision = !!missed;
  questions = missed || [...bank[grade]];
  if (!revision) {
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    questions = questions.slice(0, size);
  }
  answers = Array(questions.length).fill(null);
  index = 0;
  onlyMissed = notice = false;
  mode = "quiz";
}
const source = (q) =>
  `<small>Talent Hunt · Class ${esc(q.source.replaceAll("_", " "))} · Q${q.number}</small>`;
const count = () => answers.filter((a) => a !== null).length;
function quiz() {
  const q = questions[index],
    last = index === questions.length - 1;
  return `<section><div class="row"><b>${t("कक्षा", "Class")} ${grade} · ${revision ? t("दोबारा अभ्यास", "Retry") : "Talent Hunt"}</b>
 <span id="count">${count()} / ${questions.length} ${t("हल किए", "answered")}</span></div>
 <progress aria-labelledby="count" max="${questions.length}" value="${count()}"></progress>
 <div class="grid steps">${questions.map((_, i) => `<button data-index="${i}" class="${answers[i] !== null ? "done" : ""}" aria-current="${i === index ? "step" : "false"}">${i + 1}</button>`).join("")}</div>
 ${source(q)}
 <p role="alert" class="bad" id="alert">${notice ? t("पहले इस प्रश्न का उत्तर चुनें।", "Please answer this question first.") : ""}</p>
 <fieldset><legend>${index + 1}. ${esc(q.question)}</legend>
 ${q.options.map((o, i) => `<label><input type="radio" name="answer" value="${i}" ${answers[index] === i ? "checked" : ""}>${esc(o)}</label>`).join("")}</fieldset>
 <div class="row"><button data-action="back" ${index === 0 ? "disabled" : ""}>← ${t("पिछला", "Back")}</button>
 ${last ? "" : `<button data-action="next" class="go">${t("अगला", "Next")} →</button>`}
 <button data-action="finish" class="go" ${!last && count() !== questions.length ? "hidden" : ""}>${t("उत्तर जाँचें", "Check answers")}</button></div></section>
 <div><button data-action="exit">${t("क्विज़ छोड़ें", "Leave quiz")}</button></div>`;
}
const wrong = (q, i) => answers[i] !== q.correct;
function results() {
  const mistakes = questions.filter(wrong).length,
    score = questions.length - mistakes;
  return `<section class="hero"><small>${t("कक्षा", "Class")} ${grade} · ${t("परिणाम", "RESULT")}</small>
 <h1>${score} / ${questions.length} · ${Math.round((100 * score) / questions.length)}%</h1>
 <p>${mistakes ? `${t("फिर से देखें", "Review")} · ${mistakes} ${t("गलत उत्तर", "incorrect")}` : t("सभी उत्तर सही हैं!", "All answers correct!")}</p></section>
 <div class="row">${
   mistakes
     ? `<button data-action="retry" class="go">${t("गलत प्रश्न फिर हल करें", "Retry mistakes")}</button>
 <button data-action="filter">${onlyMissed ? t("सभी देखें", "Show all") : t("केवल गलत", "Only mistakes")}</button>`
     : ""
 }
 <button data-action="home">${t("नया क्विज़", "New quiz")}</button></div>
 ${questions
   .map((q, i) =>
     onlyMissed && !wrong(q, i)
       ? ""
       : `<article>${source(q)}<h2>${i + 1}. ${esc(q.question)}</h2>
 ${wrong(q, i) ? `<p class="bad">✗ ${t("आपका उत्तर", "Your answer")} · ${esc(q.options[answers[i]])}</p>` : ""}
 <p class="good">✓ ${t("सही उत्तर", "Correct answer")} · ${esc(q.options[q.correct])}</p>
 ${q.why ? `<p>${esc(q.why)}</p>` : ""}</article>`,
   )
   .join("")}`;
}
function render() {
  document.documentElement.lang = language.value;
  root.innerHTML =
    mode === "home" ? home() : mode === "quiz" ? quiz() : results();
  root.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}
root.onchange = (e) => {
  if (e.target.name !== "answer") return;
  answers[index] = Number(e.target.value);
  notice = false;
  root.querySelector("#alert").textContent = "";
  root.querySelector("#count").textContent =
    `${count()} / ${questions.length} ${t("हल किए", "answered")}`;
  root.querySelector("progress").value = count();
  root.querySelector('[aria-current="step"]').classList.add("done");
  if (count() === questions.length)
    root.querySelector('[data-action="finish"]').hidden = false;
};
root.onclick = (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  const d = button.dataset;
  notice = false;
  if (d.grade) grade = d.grade;
  if (d.size) size = Number(d.size);
  if (d.index !== undefined) index = Number(d.index);
  switch (d.action) {
    case "start":
      start();
      break;
    case "next":
      index++;
      break;
    case "back":
      index--;
      break;
    case "exit":
      if (
        count() &&
        !confirm(
          t("अभी के उत्तर हट जाएँगे। बाहर जाएँ?", "Leave and discard this attempt?"),
        )
      )
        return;
      mode = "home";
      break;
    case "finish": {
      const missing = answers.indexOf(null);
      if (missing !== -1) {
        index = missing;
        notice = true;
        break;
      }
      if (!revision) {
        const score = size - questions.filter(wrong).length;
        try {
          localStorage.setItem(
            scoreKey(),
            String(Math.max(Number(best()), score)),
          );
        } catch {}
      }
      mode = "results";
      break;
    }
    case "retry":
      start(questions.filter(wrong));
      break;
    case "filter":
      onlyMissed = !onlyMissed;
      break;
    case "home":
      mode = "home";
      break;
  }
  render();
};
try {
  const response = await fetch("./data/talent.json");
  if (!response.ok) throw Error();
  bank = await response.json();
  if (!Object.hasOwn(bank, grade)) grade = "9";
  language.onchange = render;
  render();
} catch {
  root.textContent =
    "Quiz unavailable. Reload to retry. क्विज़ लोड नहीं हुआ। फिर प्रयास करें।";
}
