import { lazyOrReload } from "./lazyOrReload";

export const LazyHistoryScreen = lazyOrReload(async () => {
  const { HistoryScreen } = await import("./HistoryScreen");
  return HistoryScreen;
});
