import { CHAPTERS, type ChapterId } from "./data";

const KEY = "be-intehaan-progress-v1";

export function loadSolved(): ChapterId[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    const ids = CHAPTERS.map((c) => c.id) as string[];
    return Array.isArray(raw) ? (raw.filter((x) => ids.includes(x)) as ChapterId[]) : [];
  } catch {
    return [];
  }
}

export function saveSolved(ids: ChapterId[]) {
  try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* storage unavailable */ }
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Days until the next 8 November as the calendar reads in Asia/Kolkata. */
export function birthdayInfo(now: Date): { days: number; today: boolean } {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const y = get("year"), m = get("month"), d = get("day");
  const today = Date.UTC(y, m - 1, d);
  let target = Date.UTC(y, 10, 8);
  if (target < today) target = Date.UTC(y + 1, 10, 8);
  const days = Math.round((target - today) / 86_400_000);
  return { days, today: days === 0 };
}
