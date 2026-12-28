import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { PlentyChoice } from "../shared/PlentyChoice";
import type { Resource } from "../shared/Resource";
import { forageOptionFields } from "./forageOptionFields";
import styles from "./GameScreen.module.css";
import { GiveUpChoice } from "./GiveUpChoice";
import { heldResources } from "./heldResources";
import type { IntentButton } from "./IntentButton";
import { IntentButtonList } from "./IntentButtonList";
import { needsPlentyChoice } from "./needsPlentyChoice";
import { PlentyChoiceField } from "./PlentyChoiceField";
import type { TileAction } from "./TileAction";
import { TileActionList } from "./TileActionList";
import { TradeChoices } from "./TradeChoices";
import { unitTileActionsOf } from "./unitTileActionsOf";
import { unitTilesAt } from "./unitTilesAt";
import { withMissingFoodPrice } from "./withMissingFoodPrice";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly players: ReadonlyArray<string>;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction) => void;
};

const FIRST_PLENTY_CHOICE: PlentyChoice = "Food";

export function UnitActions({ view, at, players, onSend, onChooseTile }: Props): ReactElement {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const [plentyChoice, setPlentyChoice] = useState<PlentyChoice>(FIRST_PLENTY_CHOICE);
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  const held = tribe === undefined ? [] : heldResources(tribe);
  const giveUp = held.find((resource) => resource === chosenGiveUp) ?? null;
  const options = { makeRoom: giveUp, plentyChoice };
  const needsPlentyField = [at, ...(unitTilesAt(view, at)?.attack ?? [])].some((place) =>
    needsPlentyChoice(view, place),
  );
  const unitIntents: ReadonlyArray<IntentButton> = [
    {
      name: withMissingFoodPrice(view, "Forage the land", { type: "forage", at }),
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
      <TileActionList buttons={unitTileActionsOf(view, at, options)} onChooseTile={onChooseTile} />
      <TradeChoices view={view} players={players} makeRoom={giveUp} onSend={onSend} />
    </>
  );
}
