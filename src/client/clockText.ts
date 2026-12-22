const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;

export function clockText(ms: number): string {
  const seconds = Math.floor(Math.max(0, ms) / MS_PER_SECOND);
  const minutes = Math.floor(seconds / SECONDS_PER_MINUTE);
  const secondsLeft = seconds % SECONDS_PER_MINUTE;
  return `${String(minutes)}:${String(secondsLeft).padStart(2, "0")}`;
}
