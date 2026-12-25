import { useState, type ReactElement } from "react";
import type { AbilityView } from "../shared/AbilityView";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { abilityIntent } from "./abilityIntent";
import { cardText } from "./cardText";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { placeName } from "./placeName";
import { TechChoice } from "./TechChoice";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly ability: AbilityView;
  readonly options: ReadonlyArray<string>;
  readonly makeRoom: Resource | null;
  readonly onSend: (intent: GameIntent) => void;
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
  view,
  tribe,
  ability,
  options,
  makeRoom,
  onSend,
}: Props): ReactElement {
  const [picked, setPicked] = useState<string | null>(null);
  const chosen = options.find((option) => option === picked) ?? options[0] ?? null;
  const placeNames: Readonly<Record<string, string>> = Object.fromEntries(
    [...tribe.units, ...tribe.settlements].map(({ at }) => [at, placeName(view, at)]),
  );
  return (
    <li className={styles["controls"]}>
      <span className={styles["tech"]}>
        {ability.tech}: {cardText(ability.text)}
      </span>
      {chosen === null ? null : (
        <TechChoice
          tech={ability.tech}
          options={options}
          chosen={chosen}
          onChoose={setPicked}
          optionText={(option) => placeNames[option] ?? cardText(option)}
        />
      )}
      <button
        type="button"
        className={controls["button"]}
        onClick={() => {
          onSend(abilityIntent(tribe, ability, chosen, makeRoom));
        }}
      >
        {buttonText(ability)}
      </button>
    </li>
  );
}
