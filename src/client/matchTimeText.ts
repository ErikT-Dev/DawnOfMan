const DAY_AND_TIME: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
};

export function matchTimeText(at: number): string {
  return new Date(at).toLocaleString("en-GB", DAY_AND_TIME);
}
