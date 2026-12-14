const count = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/** Rough reading time in minutes (~220 wpm; code is skimmed, so it counts a third). */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const code = body.match(/```[\s\S]*?```/g) ?? [];
  const prose = body.replace(/```[\s\S]*?```/g, " ");
  const words = count(prose) + code.reduce((n, b) => n + count(b) / 3, 0);
  return Math.max(1, Math.round(words / 220));
}
