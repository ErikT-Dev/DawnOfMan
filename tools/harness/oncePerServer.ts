import type { TestHarness } from "wrangler";

export function oncePerServer<T>(
  read: (server: TestHarness) => Promise<T>,
): (server: TestHarness) => Promise<T> {
  const known = new WeakMap<TestHarness, Promise<T>>();
  return async (server) => {
    const answer = known.get(server) ?? read(server);
    known.set(server, answer);
    return answer;
  };
}
