import { useState, type ReactElement } from "react";
import type { AbilityView } from "../shared/AbilityView";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { AbilityControl } from "./AbilityControl";
import { abilityOptionsOf } from "./abilityOptionsOf";
import styles from "./GameScreen.module.css";
import { GiveUpChoice } from "./GiveUpChoice";
import { heldResources } from "./heldResources";
import type { TileAction } from "./TileAction";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction | null) => void;
};

function isOpen(ability: AbilityView, options: ReadonlyArray<string>): boolean {
  switch (ability.kind) {
    case "ability":
    case "draw":
    case "purchase":
      return ability.usesLeft > 0;
    case "tap":
    case "later_choice":
      return options.length > 0;
    case "settlement_hex":
      return ability.usesLeft > 0 && options.length > 0;
  }
}

export function AbilityControls({ view, tribe, onSend, onChooseTile }: Props): ReactElement | null {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const open = tribe.abilities.flatMap((ability) => {
    const options = abilityOptionsOf(view, tribe, ability);
    return isOpen(ability, options) ? [{ ability, options }] : [];
  });
  if (open.length === 0) {
    return null;
  }
  const held = heldResources(tribe);
  const giveUp = held.find((resource) => resource === chosenGiveUp) ?? null;
  return (
    <>
      <h4 className={styles["panelHeading"]}>Abilities</h4>
      <GiveUpChoice
        label="Give up when an ability fills the pool"
        held={held}
        giveUp={giveUp}
        onChoose={(resource) => {
          onChooseTile(null);
          setChosenGiveUp(resource);
        }}
      />
      <ul className={styles["boardList"]} aria-label="Abilities">
        {open.map(({ ability, options }) => (
          <AbilityControl
            key={`${ability.kind}-${ability.tech}`}
            view={view}
            tribe={tribe}
            ability={ability}
            options={options}
            makeRoom={giveUp}
            onSend={onSend}
            onChooseTile={onChooseTile}
          />
        ))}
      </ul>
    </>
  );
}
