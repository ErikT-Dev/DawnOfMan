import type { ReactElement } from "react";
import type { AttackIntent } from "../shared/AttackIntent";
import { CONQUEST_CHOICES } from "../shared/CONQUEST_CHOICES";
import type { ConquestChoice } from "../shared/ConquestChoice";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { attackTargets } from "./attackTargets";
import type { ForageOptions } from "./ForageOptions";
import { forageOptionFields } from "./forageOptionFields";
import styles from "./GameScreen.module.css";
import type { IntentButton } from "./IntentButton";
import { IntentButtonList } from "./IntentButtonList";
import { placeName } from "./placeName";
import { settlementOnHex } from "./settlementOnHex";

type Props = {
  readonly view: PlayerView;
  readonly from: HexKey;
  readonly options: ForageOptions;
  readonly onSend: (intent: GameIntent) => void;
};

function conquestText(choice: ConquestChoice): string {
  return choice === "take" ? "take the settlement" : "destroy the settlement";
}

function attackButtons(view: PlayerView, from: HexKey, options: ForageOptions): IntentButton[] {
  return attackTargets(view, from).flatMap((to) => {
    const intent: AttackIntent = {
      type: "attack",
      from,
      to,
      ...forageOptionFields(view, to, options),
    };
    const name = `Attack ${placeName(view, to)}`;
    if (settlementOnHex(view, to) === null) {
      return [{ name, intent }];
    }
    return CONQUEST_CHOICES.map((settlement) => ({
      name: `${name} and ${conquestText(settlement)}`,
      intent: { ...intent, settlement },
    }));
  });
}

export function AttackChoices({ view, from, options, onSend }: Props): ReactElement | null {
  const buttons = attackButtons(view, from, options);
  if (buttons.length === 0) {
    return null;
  }
  return (
    <>
      <h3 className={styles["panelHeading"]}>Attack</h3>
      <IntentButtonList label="Attack" buttons={buttons} onSend={onSend} />
    </>
  );
}
