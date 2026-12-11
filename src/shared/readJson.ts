import type { Result } from "./Result";

export function readJson(raw: string): Result<unknown, "unreadable"> {
  try {
    const value: unknown = JSON.parse(raw);
    return { ok: true, value };
  } catch {
    return { ok: false, error: "unreadable" };
  }
}
