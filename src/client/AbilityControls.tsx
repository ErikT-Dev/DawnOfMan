import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { AbilityControl } from "./AbilityControl";
import { abilityOptionsOf } from "./abilityOptionsOf";
import styles from "./GameScreen.module.css";
import { GiveUpChoice } from "./GiveUpChoice";
import { heldResources } from "./heldResources";
import { isFreeToAct } from "./isFreeToAct";
import type { TileAction } from "./TileAction";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction | null) => void;
};

export function AbilityControls({ view, tribe, onSend, onChooseTile }: Props): ReactElement | null {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  if (tribe.abilities.length === 0) {
    return null;
  }
  const held = heldResources(tribe);
  const giveUp = held.find((resource) => resource === chosenGiveUp) ?? null;
  return (
    <>
      <h4 className={styles["panelHeading"]}>Abilities</h4>
      {isFreeToAct(view) ? (
        <GiveUpChoice
          label="Give up when an ability fills the pool"
          held={held}
          giveUp={giveUp}
          onChoose={(resource) => {
            onChooseTile(null);
            setChosenGiveUp(resource);
          }}
        />
      ) : null}
      <ul className={styles["boardList"]} aria-label="Abilities">
        {tribe.abilities.map((ability) => (
          <AbilityControl
            key={`${ability.kind}-${ability.tech}`}
            view={view}
            tribe={tribe}
            ability={ability}
            options={abilityOptionsOf(view, tribe, ability)}
            makeRoom={giveUp}
            onSend={onSend}
            onChooseTile={onChooseTile}
          />
        ))}
      </ul>
    </>
  );
}
