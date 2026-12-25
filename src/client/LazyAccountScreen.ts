import { lazyOrReload } from "./lazyOrReload";

export const LazyAccountScreen = lazyOrReload(async () => {
  const { AccountScreen } = await import("./AccountScreen");
  return AccountScreen;
});
