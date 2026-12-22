const BASE_SECONDS = 210;
const RISE_SECONDS = 120;
const ROUNDS_OF_RISE = 19;
const MOST_SECONDS = 330;
const FIRST_ROUND_EXTRA_SECONDS = 90;
const MS_PER_SECOND = 1000;

export function turnTimeLimitMsOf(round: number): number {
  const risen = Math.round(BASE_SECONDS + ((round - 1) * RISE_SECONDS) / ROUNDS_OF_RISE);
  const extra = round === 1 ? FIRST_ROUND_EXTRA_SECONDS : 0;
  return (Math.min(risen, MOST_SECONDS) + extra) * MS_PER_SECOND;
}
