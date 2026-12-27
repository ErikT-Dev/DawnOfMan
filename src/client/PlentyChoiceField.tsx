import type { ReactElement } from "react";
import { PLENTY_CHOICES } from "../shared/PLENTY_CHOICES";
import type { PlentyChoice } from "../shared/PlentyChoice";
import { ChoiceButtons } from "./ChoiceButtons";

type Props = {
  readonly chosen: PlentyChoice;
  readonly onChoose: (choice: PlentyChoice) => void;
};

export function PlentyChoiceField({ chosen, onChoose }: Props): ReactElement {
  return (
    <ChoiceButtons
      label="Plenty's choice"
      options={PLENTY_CHOICES}
      chosen={chosen}
      onChoose={onChoose}
    />
  );
}
