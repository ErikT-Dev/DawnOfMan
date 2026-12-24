const TIME: Intl.DateTimeFormatOptions = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" };
const DAY_AND_TIME: Intl.DateTimeFormatOptions = { ...TIME, day: "numeric", month: "short" };

export function chatTimeText(sentAt: number, now: number): string {
  const sent = new Date(sentAt);
  const isToday = sent.toDateString() === new Date(now).toDateString();
  return sent.toLocaleString("en-GB", isToday ? TIME : DAY_AND_TIME);
}
