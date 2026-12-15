import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { AttackChoices } from "./AttackChoices";
import { CreateChoices } from "./CreateChoices";
import { ExhaustionChoices } from "./ExhaustionChoices";
import styles from "./GameScreen.module.css";
import { GiveUpChoice } from "./GiveUpChoice";
import { heldResources } from "./heldResources";
import { TradeChoices } from "./TradeChoices";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly players: ReadonlyArray<string>;
  readonly onSend: (intent: GameIntent) => void;
};

export function UnitActions({ view, at, players, onSend }: Props): ReactElement {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  const held = tribe === undefined ? [] : heldResources(tribe);
  const giveUp = held.find((resource) => resource === chosenGiveUp) ?? null;
  const unitIntents: ReadonlyArray<readonly [string, GameIntent]> = [
    [
      "Forage the land",
      giveUp === null ? { type: "forage", at } : { type: "forage", at, makeRoom: giveUp },
    ],
    ["Hunt on this hex", { type: "hunt", at }],
    ["Train the unit", { type: "train", at }],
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
      <ul className={styles["choices"]} aria-label="Unit actions">
        {unitIntents.map(([name, intent]) => (
          <li key={name}>
            <button
              type="button"
              className={styles["choice"]}
              onClick={() => {
                onSend(intent);
              }}
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
      <AttackChoices view={view} from={at} makeRoom={giveUp} onSend={onSend} />
      <ExhaustionChoices view={view} at={at} onSend={onSend} />
      <CreateChoices key={at} view={view} parent={at} onSend={onSend} />
      <TradeChoices view={view} players={players} makeRoom={giveUp} onSend={onSend} />
    </>
  );
}
