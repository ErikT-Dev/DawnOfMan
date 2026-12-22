export function withoutServerTime(message: unknown): unknown {
  if (typeof message !== "object" || message === null || !("serverTime" in message)) {
    return message;
  }
  return Object.fromEntries(Object.entries(message).filter(([key]) => key !== "serverTime"));
}
