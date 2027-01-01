function shuffle<T>(list: T[]) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
// Take one question from each topic before repeating a topic. For mixed
// papers repeat the same rotation across subjects, even for uneven pools.
function rotate<T>(items: T[], key: (item: T) => string) {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const name = key(item);
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name)!.push(item);
  }
  const queues = shuffle(Array.from(groups.values()));
  const round: T[] = [];
  for (let i = 0; round.length < items.length; i++) {
    for (const queue of queues) if (i < queue.length) round.push(queue[i]);
  }
  return round;
}
export function makePaper<T extends { subject: string; family?: string }>(
  items: T[],
  subject: string,
  size: number,
) {
  const pool = items.filter(
    (q) => subject === "Mixed" || q.subject === subject,
  );
  if (!Number.isInteger(size) || size < 1 || size > pool.length)
    throw Error("Invalid paper length");
  const varied = rotate(
    shuffle(pool),
    (q) => q.subject + "." + (q.family ?? "school"),
  );
  return shuffle(rotate(varied, (q) => q.subject).slice(0, size));
}
