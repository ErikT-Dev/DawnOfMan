import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { WaitingChoice } from "../shared/WaitingChoice";
import { ChoiceTimeLeft } from "./ChoiceTimeLeft";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { heldResources } from "./heldResources";
import { hexNameAt } from "./hexNameAt";
import { myUnits } from "./myUnits";

type Props = {
  readonly view: PlayerView;
  readonly choice: WaitingChoice;
  readonly clockOffsetMs: number;
  readonly onSend: (intent: GameIntent) => void;
};

type ChoiceButton = {
  readonly key: string;
  readonly label: string;
  readonly intent: GameIntent;
};

type ChoiceText = {
  readonly heading: string;
  readonly explanation: string;
  readonly listName: string;
  readonly buttons: ReadonlyArray<ChoiceButton>;
};

function choiceText(view: PlayerView, choice: WaitingChoice): ChoiceText {
  switch (choice.kind) {
    case "make_room": {
      const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
      const held = tribe === undefined ? [] : heldResources(tribe);
      return {
        heading: `Make room for the ${choice.resource}`,
        explanation: `Your pool is full. Give up a resource to take the ${choice.resource}, or let it go.`,
        listName: "Resources to give up",
        buttons: [
          ...held.map((resource) => ({
            key: resource,
            label: `Give up ${resource}`,
            intent: { type: "make_room" as const, makeRoom: resource },
          })),
          { key: "none", label: `Let the ${choice.resource} go`, intent: { type: "make_room" } },
        ],
      };
    }
    case "lose_unit":
      return {
        heading: "Choose a unit to lose",
        explanation: "Your tribe's Health reached 0. It loses a unit of your choice.",
        listName: "Units to lose",
        buttons: myUnits(view).map((unit, index) => ({
          key: `${String(index)}-${unit.at}`,
          label: `${unit.kind} on ${hexNameAt(view, unit.at)}`,
          intent: { type: "lose_unit", at: unit.at },
        })),
      };
    case "escape":
      return {
        heading: "Choose where your unit escapes",
        explanation:
          "Your unit was attacked and its straight line away is blocked. Choose its escape.",
        listName: "Escapes",
        buttons: choice.paths.map((path) => ({
          key: path.join(" "),
          label: `Escape through ${path.map((at) => hexNameAt(view, at)).join(" to ")}`,
          intent: { type: "escape", path },
        })),
      };
    default: {
      const unhandled: never = choice;
      throw new Error(`Unhandled waiting choice ${JSON.stringify(unhandled)}`);
    }
  }
}

export function WaitingChoiceControls({
  view,
  choice,
  clockOffsetMs,
  onSend,
}: Props): ReactElement {
  const { heading, explanation, listName, buttons } = choiceText(view, choice);
  const { clock } = view;
  return (
    <div className={styles["controls"]}>
      <h3 className={styles["panelHeading"]}>{heading}</h3>
      <p className={controls["label"]}>{explanation}</p>
      {clock?.kind === "choice" && clock.seat === view.seat ? (
        <ChoiceTimeLeft clock={clock} clockOffsetMs={clockOffsetMs} />
      ) : null}
      <ul className={styles["choices"]} aria-label={listName}>
        {buttons.map(({ key, label, intent }) => (
          <li key={key}>
            <button
              type="button"
              className={styles["choice"]}
              onClick={() => {
                onSend(intent);
              }}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
