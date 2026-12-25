import {
  lazy,
  type ComponentProps,
  type ComponentType,
  type LazyExoticComponent,
  type ReactElement,
} from "react";
import { ReloadRequest } from "./ReloadRequest";

type WithReload<ScreenProps> = ScreenProps & ComponentProps<typeof ReloadRequest>;

type LoadedScreen<ScreenProps> = {
  readonly default: ComponentType<WithReload<ScreenProps>>;
};

export function lazyOrReload<ScreenProps>(
  load: () => Promise<(props: ScreenProps) => ReactElement>,
): LazyExoticComponent<ComponentType<WithReload<ScreenProps>>> {
  return lazy(async (): Promise<LoadedScreen<ScreenProps>> => {
    try {
      return { default: await load() };
    } catch {
      return { default: ReloadRequest };
    }
  });
}
