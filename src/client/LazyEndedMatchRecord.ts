import { lazyOrReload } from "./lazyOrReload";

export const LazyEndedMatchRecord = lazyOrReload(async () => {
  const { EndedMatchRecord } = await import("./EndedMatchRecord");
  return EndedMatchRecord;
});
