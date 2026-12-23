import { onTestFinished, vi } from "vitest";

const METHODS = ["debug", "error", "info", "log", "trace", "warn"] as const;

export function watchConsole(): () => ReadonlyArray<unknown> {
  const spies = METHODS.map((method) => vi.spyOn(console, method));
  onTestFinished(() => {
    for (const spy of spies) {
      spy.mockRestore();
    }
  });
  return () => spies.flatMap((spy) => spy.mock.calls);
}
