const MS_PER_MINUTE = 60_000;
const MINUTES_PER_HOUR = 60;

export function playedTimeText(playedMs: number): string {
  const minutes = Math.floor(playedMs / MS_PER_MINUTE);
  if (minutes < 1) {
    return "Under a minute";
  }
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  const minutesLeft = `${String(minutes % MINUTES_PER_HOUR)} min`;
  return hours === 0 ? minutesLeft : `${String(hours)} h ${minutesLeft}`;
}
