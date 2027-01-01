// Hash fragments only reach the browser. Replace the history entry so Back
// returns to the referring page instead of another copy of the chapter.
export function bookDestination(href, entries) {
  const url = new URL(href, "https://localhost");
  const path = url.pathname.replace(/\/$/, "/index.html");
  if (path === "/books/index.html") return "/learn";
  if (path === "/books/talent.html") return "/talent";
  const rows = entries.filter((row) => row.book.split(/[?#]/)[0] === path);
  const hash = url.hash.slice(1);
  const grade =
    hash.match(/^class-(\d+)/)?.[1] || url.searchParams.get("class");
  const id = hash.replace(/^class-\d+\/?/, "");
  const lesson = rows.find(
    (r) => r.id === id && (!grade || String(r.grade) === grade),
  );
  if (lesson) {
    const tab = lesson.models ? "&lab=1" : "&tab=Visual";
    return "/learn?lesson=" + encodeURIComponent(lesson.key) + tab;
  }
  const query = new URLSearchParams();
  if (rows.length) query.set("subject", rows[0].subject);
  if (rows.some((r) => String(r.grade) === grade)) query.set("grade", grade);
  return "/learn" + (query.size ? "?" + query : "");
}
