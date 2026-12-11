type CheckTime = {
  readonly minutes: number;
  readonly limitMinutes: number | undefined;
  readonly isCi: boolean;
};

export function checkTimeProblem({ minutes, limitMinutes, isCi }: CheckTime): string | undefined {
  if (isCi || limitMinutes === undefined || minutes <= limitMinutes) {
    return undefined;
  }
  return `npm run check took ${minutes} minutes, over the check-time budget of ${limitMinutes} minutes.`;
}
