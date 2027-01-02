import type { ReactElement } from "react";
import type { TribeView } from "../shared/TribeView";
import type { GameWindow } from "./GameWindow";
import { StatButton } from "./StatButton";
import stats from "./StatsPanel.module.css";
import { strengthText } from "./strengthText";
import { TrackBoxes } from "./TrackBoxes";

type Props = {
  readonly tribe: TribeView;
  readonly onOpenWindow: (window: GameWindow) => void;
};

export function StatButtons({ tribe, onOpenWindow }: Props): ReactElement {
  return (
    <div className={stats["statButtons"]}>
      <StatButton
        name="Strength"
        value={strengthText(tribe)}
        explainedBy={null}
        onOpen={() => {
          onOpenWindow("strength");
        }}
      />
      <TrackBoxes
        label="Experience"
        boxes={[{ name: "Experience", value: String(tribe.experience), width: "full" }]}
      />
    </div>
  );
}
