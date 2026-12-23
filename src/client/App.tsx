import type { ReactElement, ReactNode } from "react";
import type { GameScreenParts } from "./GameScreenParts";
import { LargeScreenPage } from "./LargeScreenPage";
import { SiteScreens } from "./SiteScreens";
import type { SiteStore } from "./SiteStore";

type Props = {
  readonly siteStore: SiteStore;
  readonly gameParts: GameScreenParts;
  readonly humanCheck: ReactNode;
  readonly onReload: () => void;
};

export function App({ siteStore, gameParts, humanCheck, onReload }: Props): ReactElement {
  return (
    <LargeScreenPage>
      <SiteScreens
        store={siteStore}
        gameParts={gameParts}
        humanCheck={humanCheck}
        onReload={onReload}
      />
    </LargeScreenPage>
  );
}
