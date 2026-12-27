import type { ReactElement } from "react";
import { EXTRA_TYPES } from "../shared/EXTRA_TYPES";
import type { LandType } from "../shared/LandType";
import { GameIcon } from "./icons/GameIcon";
import { landColourToken } from "./landColourToken";
import stats from "./StatsPanel.module.css";
import { tileKindIconOf } from "./tileKindIconOf";

type Props = {
  readonly hexes: string;
  readonly homeTerrain: LandType | null;
};

export function TileKindIcon({ hexes, homeTerrain }: Props): ReactElement {
  const icon = tileKindIconOf(hexes);
  if (icon === null) {
    const colour = homeTerrain === null ? "--colour-text-muted" : landColourToken(homeTerrain);
    return (
      <span className={stats["tileKind"]}>
        <span className={stats["landShape"]} style={{ background: `var(${colour})` }} />
      </span>
    );
  }
  const isFullColour = EXTRA_TYPES.some((extra) => extra === icon);
  return (
    <span className={isFullColour ? stats["tileKindOnPaper"] : stats["tileKind"]}>
      <GameIcon name={icon} label={null} tone="own-light" />
    </span>
  );
}
