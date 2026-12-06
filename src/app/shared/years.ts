/** "2022 — 2024", "2026" when it starts and ends the same year, "2024 — depuis" while ongoing. */
export function years(start: number, end: number | undefined, since: string): string {
  if (end === start) return `${start}`;
  return `${start} — ${end ?? since}`;
}
