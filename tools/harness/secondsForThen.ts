const MS_PER_SECOND = 1000;

export function secondsForThen(
  shownMs: number,
  expected: unknown,
  { from, to }: { readonly from: number; readonly to: number },
): unknown {
  const aheadMs = shownMs - Number(expected) * MS_PER_SECOND;
  return aheadMs >= from && aheadMs <= to ? expected : shownMs / MS_PER_SECOND;
}
