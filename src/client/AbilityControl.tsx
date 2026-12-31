import { useState, type ReactElement } from "react";
import type { AbilityView } from "../shared/AbilityView";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { ABILITY_REASON_TEXTS } from "./ABILITY_REASON_TEXTS";
import { ActionButton } from "./ActionButton";
import { ButtonText } from "./ButtonText";
import { abilityIntent } from "./abilityIntent";
import { cardText } from "./cardText";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";
import { MATCH_OVER } from "./MATCH_OVER";
import { TechChoice } from "./TechChoice";
import type { TileAction } from "./TileAction";
import { whyNotText } from "./whyNotText";
import { withMissingFoodPrice } from "./withMissingFoodPrice";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly ability: AbilityView;
  readonly options: ReadonlyArray<string>;
  readonly makeRoom: Resource | null;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction) => void;
};

function buttonText(view: PlayerView, ability: AbilityView): string {
  switch (ability.kind) {
    case "purchase":
      return `Pay for ${ability.tech}`;
    case "later_choice":
      return `Choose for ${ability.tech}`;
    case "ability":
      return withMissingFoodPrice(view, `Use ${ability.tech}`, {
        type: "use_ability",
        tech: ability.tech,
      });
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
  onChooseTile,
}: Props): ReactElement {
  const [picked, setPicked] = useState<string | null>(null);
  const chosen = options.find((option) => option === picked) ?? options[0] ?? null;
  const check = view.own.actionChecks.abilities.find(
    ({ kind, tech }) => kind === ability.kind && tech === ability.tech,
  )?.check;
  const isUsedOnATile = ability.kind === "tap" || ability.kind === "settlement_hex";
  return (
    <li className={styles["controls"]}>
      <span className={styles["tech"]}>
        <StatText text={`${ability.tech}: ${cardText(ability.text)}`} tone="own-light" />
      </span>
      {chosen === null || isUsedOnATile ? null : (
        <TechChoice tech={ability.tech} options={options} chosen={chosen} onChoose={setPicked} />
      )}
      <ActionButton
        whyNot={whyNotText(check ?? MATCH_OVER, ABILITY_REASON_TEXTS[ability.kind])}
        className={controls["button"]}
        onClick={() => {
          if (isUsedOnATile) {
            onChooseTile({ type: "use_ability", ability, makeRoom });
          } else {
            onSend(abilityIntent(tribe, ability, chosen, makeRoom));
          }
        }}
      >
        <ButtonText text={buttonText(view, ability)} />
      </ActionButton>
    </li>
  );
}
