import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { HelperChoice } from "./HelperChoice";
import styles from "./GameScreen.module.css";
import { hexNeighbours } from "./hexNeighbours";
import { IntentButtonList } from "./IntentButtonList";
import { myUnits } from "./myUnits";
import { settlementIntents } from "./settlementIntents";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly onSend: (intent: GameIntent) => void;
};

function isOwnHumanOn(view: PlayerView, place: HexKey): boolean {
  return myUnits(view).some((unit) => unit.at === place && unit.kind === "Human");
}

function helpersOf(view: PlayerView, at: HexKey): ReadonlyArray<HexKey> {
  return isOwnHumanOn(view, at)
    ? hexNeighbours(at).filter((place) => isOwnHumanOn(view, place))
    : [];
}

export function SettlementChoices({ view, at, onSend }: Props): ReactElement | null {
  const [chosenHelper, setChosenHelper] = useState<HexKey | null>(null);
  const helpers = helpersOf(view, at);
  const helper = helpers.find((place) => place === chosenHelper) ?? helpers[0];
  if (helper === undefined) {
    return null;
  }
  const buttons = settlementIntents(view, at, helper);
  if (buttons.length === 0) {
    return null;
  }
  return (
    <>
      <h3 className={styles["panelHeading"]}>Settlement</h3>
      <HelperChoice view={view} helpers={helpers} helper={helper} onChoose={setChosenHelper} />
      <IntentButtonList label="Settlement" buttons={buttons} onSend={onSend} />
    </>
  );
}
