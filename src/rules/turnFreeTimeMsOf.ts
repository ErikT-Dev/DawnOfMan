const FREE_TIME_MS = 75_000;
const FIRST_ROUND_FREE_TIME_MS = 165_000;

export function turnFreeTimeMsOf(round: number): number {
  return round === 1 ? FIRST_ROUND_FREE_TIME_MS : FREE_TIME_MS;
}
