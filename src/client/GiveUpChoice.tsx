import type { ReactElement } from "react";
import type { Resource } from "../shared/Resource";
import { ChoiceButtons } from "./ChoiceButtons";

type Props = {
  readonly label: string;
  readonly held: ReadonlyArray<Resource>;
  readonly giveUp: Resource | null;
  readonly onChoose: (giveUp: Resource | null) => void;
};

const NOTHING_TO_GIVE_UP = "Nothing";

export function GiveUpChoice({ label, held, giveUp, onChoose }: Props): ReactElement {
  return (
    <ChoiceButtons
      label={label}
      options={[NOTHING_TO_GIVE_UP, ...held]}
      chosen={giveUp ?? NOTHING_TO_GIVE_UP}
      onChoose={(option) => {
        onChoose(option === NOTHING_TO_GIVE_UP ? null : option);
      }}
    />
  );
}
