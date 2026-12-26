import { useState, type ReactElement } from "react";
import type { AbilityView } from "../shared/AbilityView";
import type { GameIntent } from "../shared/GameIntent";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { abilityIntent } from "./abilityIntent";
import { cardText } from "./cardText";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { TechChoice } from "./TechChoice";
import type { TileAction } from "./TileAction";

type Props = {
  readonly tribe: TribeView;
  readonly ability: AbilityView;
  readonly options: ReadonlyArray<string>;
  readonly makeRoom: Resource | null;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction) => void;
};

function buttonText(ability: AbilityView): string {
  switch (ability.kind) {
    case "purchase":
      return `Pay for ${ability.tech}`;
    case "later_choice":
      return `Choose for ${ability.tech}`;
    case "ability":
    case "tap":
    case "draw":
    case "settlement_hex":
      return `Use ${ability.tech}`;
  }
}

export function AbilityControl({
  tribe,
  ability,
  options,
  makeRoom,
  onSend,
  onChooseTile,
}: Props): ReactElement {
  const [picked, setPicked] = useState<string | null>(null);
  const chosen = options.find((option) => option === picked) ?? options[0] ?? null;
  const isUsedOnATile = ability.kind === "tap" || ability.kind === "settlement_hex";
  return (
    <li className={styles["controls"]}>
      <span className={styles["tech"]}>
        {ability.tech}: {cardText(ability.text)}
      </span>
      {chosen === null || isUsedOnATile ? null : (
        <TechChoice
          tech={ability.tech}
          options={options}
          chosen={chosen}
          onChoose={setPicked}
          optionText={(option) => cardText(option)}
        />
      )}
      <button
        type="button"
        className={controls["button"]}
        onClick={() => {
          if (isUsedOnATile) {
            onChooseTile({ type: "use_ability", ability, makeRoom });
          } else {
            onSend(abilityIntent(tribe, ability, chosen, makeRoom));
          }
        }}
      >
        {buttonText(ability)}
      </button>
    </li>
  );
}
