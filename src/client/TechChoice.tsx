import type { ReactElement } from "react";
import { cardText } from "./cardText";
import { ChoiceButtons } from "./ChoiceButtons";

type Props = {
  readonly tech: string;
  readonly options: ReadonlyArray<string>;
  readonly chosen: string;
  readonly onChoose: (option: string) => void;
};

export function TechChoice({ tech, ...choice }: Props): ReactElement {
  return <ChoiceButtons label={`Choice for ${tech}`} {...choice} optionText={cardText} />;
}
