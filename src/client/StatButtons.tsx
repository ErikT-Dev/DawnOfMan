import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { ExperienceButton } from "./ExperienceButton";
import type { GameWindow } from "./GameWindow";
import { StatButton } from "./StatButton";
import stats from "./StatsPanel.module.css";
import { strengthText } from "./strengthText";
import { TrackBoxes } from "./TrackBoxes";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly onOpenWindow: (window: GameWindow) => void;
};

export function StatButtons({ view, tribe, onOpenWindow }: Props): ReactElement {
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
      {tribe.seat === view.seat ? (
        <ExperienceButton
          view={view}
          tribe={tribe}
          onOpen={() => {
            onOpenWindow("experience");
          }}
        />
      ) : (
        <TrackBoxes
          label="Experience"
          boxes={[{ name: "Experience", value: String(tribe.experience), width: "full" }]}
        />
      )}
    </div>
  );
}
