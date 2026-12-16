import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { PlentyChoice } from "../shared/PlentyChoice";
import type { Resource } from "../shared/Resource";
import { AttackChoices } from "./AttackChoices";
import { attackTargets } from "./attackTargets";
import { CreateChoices } from "./CreateChoices";
import { DomesticationChoices } from "./DomesticationChoices";
import { ExhaustionChoices } from "./ExhaustionChoices";
import { forageOptionFields } from "./forageOptionFields";
import styles from "./GameScreen.module.css";
import { GiveUpChoice } from "./GiveUpChoice";
import { heldResources } from "./heldResources";
import type { IntentButton } from "./IntentButton";
import { IntentButtonList } from "./IntentButtonList";
import { needsPlentyChoice } from "./needsPlentyChoice";
import { PlentyChoiceField } from "./PlentyChoiceField";
import { SettlementChoices } from "./SettlementChoices";
import { TradeChoices } from "./TradeChoices";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly players: ReadonlyArray<string>;
  readonly onSend: (intent: GameIntent) => void;
};

const FIRST_PLENTY_CHOICE: PlentyChoice = "Food";

export function UnitActions({ view, at, players, onSend }: Props): ReactElement {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const [plentyChoice, setPlentyChoice] = useState<PlentyChoice>(FIRST_PLENTY_CHOICE);
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  const held = tribe === undefined ? [] : heldResources(tribe);
  const giveUp = held.find((resource) => resource === chosenGiveUp) ?? null;
  const options = { makeRoom: giveUp, plentyChoice };
  const needsPlentyField = [at, ...attackTargets(view, at)].some((place) =>
    needsPlentyChoice(view, place),
  );
  const unitIntents: ReadonlyArray<IntentButton> = [
    {
      name: "Forage the land",
      intent: { type: "forage", at, ...forageOptionFields(view, at, options) },
    },
    { name: "Hunt on this hex", intent: { type: "hunt", at } },
    { name: "Train the unit", intent: { type: "train", at } },
  ];
  return (
    <>
      <h3 className={styles["panelHeading"]}>Unit actions</h3>
      <GiveUpChoice
        label="Give up when foraging fills the pool"
        held={held}
        giveUp={giveUp}
        onChoose={setChosenGiveUp}
      />
      {needsPlentyField ? (
        <PlentyChoiceField chosen={plentyChoice} onChoose={setPlentyChoice} />
      ) : null}
      <IntentButtonList label="Unit actions" buttons={unitIntents} onSend={onSend} />
      <AttackChoices view={view} from={at} options={options} onSend={onSend} />
      <SettlementChoices key={`settlement-${at}`} view={view} at={at} onSend={onSend} />
      <DomesticationChoices view={view} at={at} onSend={onSend} />
      <ExhaustionChoices view={view} at={at} onSend={onSend} />
      <CreateChoices key={at} view={view} parent={at} onSend={onSend} />
      <TradeChoices view={view} players={players} makeRoom={giveUp} onSend={onSend} />
    </>
  );
}
