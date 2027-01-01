import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { WaitingChoice } from "../shared/WaitingChoice";
import { ChoiceTimeLeft } from "./ChoiceTimeLeft";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { heldResources } from "./heldResources";
import { StatText } from "./icons/StatText";
import type { IntentButton } from "./IntentButton";
import { IntentButtonList } from "./IntentButtonList";

type Props = {
  readonly view: PlayerView;
  readonly choice: WaitingChoice;
  readonly clockOffsetMs: number;
  readonly onSend: (intent: GameIntent) => void;
};

type ChoiceText = {
  readonly heading: string;
  readonly explanation: string;
};

function choiceText(choice: WaitingChoice): ChoiceText {
  switch (choice.kind) {
    case "make_room":
      return {
        heading: `Make room for the ${choice.resource}`,
        explanation: `Your pool is full. Give up a resource to take the ${choice.resource}, or let it go.`,
      };
    case "lose_unit":
      return {
        heading: "Choose a unit to lose",
        explanation: "Your tribe's Health reached 0. It loses a unit you choose on the map.",
      };
    case "escape":
      return {
        heading: "Choose where your unit escapes",
        explanation:
          "Your unit was attacked and its straight line away is blocked. Choose its tile on the map.",
      };
    default: {
      const unhandled: never = choice;
      throw new Error(`Unhandled waiting choice ${JSON.stringify(unhandled)}`);
    }
  }
}

function makeRoomButtons(view: PlayerView, gained: string): ReadonlyArray<IntentButton> {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  const held = tribe === undefined ? [] : heldResources(tribe);
  return [
    ...held.map((resource): IntentButton => ({
      name: `Give up ${resource}`,
      whyNot: null,
      intent: { type: "make_room", makeRoom: resource },
    })),
    { name: `Let the ${gained} go`, whyNot: null, intent: { type: "make_room" } },
  ];
}

export function WaitingChoiceControls(props: Props): ReactElement {
  const { view, choice, clockOffsetMs, onSend } = props;
  const { heading, explanation } = choiceText(choice);
  const { clock } = view;
  return (
    <div className={styles["controls"]}>
      <h3 className={styles["panelHeading"]}>
        <StatText text={heading} tone="own-light" />
      </h3>
      <p className={controls["label"]}>
        <StatText text={explanation} tone="own-light" />
      </p>
      {clock?.kind === "choice" && clock.seat === view.seat ? (
        <ChoiceTimeLeft clock={clock} clockOffsetMs={clockOffsetMs} />
      ) : null}
      {choice.kind === "make_room" ? (
        <IntentButtonList
          label="Resources to give up"
          buttons={makeRoomButtons(view, choice.resource)}
          onSend={onSend}
        />
      ) : null}
    </div>
  );
}
