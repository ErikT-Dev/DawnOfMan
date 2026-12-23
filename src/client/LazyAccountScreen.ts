import { lazy, type ComponentProps, type ComponentType } from "react";
import type { AccountScreen } from "./AccountScreen";
import { ReloadRequest } from "./ReloadRequest";

type Props = ComponentProps<typeof AccountScreen> & ComponentProps<typeof ReloadRequest>;

type LoadedScreen = { readonly default: ComponentType<Props> };

async function loadAccountScreen(): Promise<LoadedScreen> {
  try {
    const loaded = await import("./AccountScreen");
    return { default: loaded.AccountScreen };
  } catch {
    return { default: ReloadRequest };
  }
}

export const LazyAccountScreen = lazy(loadAccountScreen);
