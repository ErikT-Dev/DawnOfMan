import type { ReactElement } from "react";
import type { StealPrice } from "../shared/StealPrice";
import { ActionButton } from "./ActionButton";
import { ButtonText } from "./ButtonText";
import controls from "./controls.module.css";

type Props = {
  readonly price: StealPrice;
  readonly whyNot: string | null;
  readonly onSteal: (card: number) => void;
};

export function StealButton({ price, whyNot, onSteal }: Props): ReactElement {
  const stealText = `Steal: ${String(price.influence)} Influence`;
  return (
    <ActionButton
      whyNot={whyNot}
      className={controls["button"]}
      label={`${stealText}, card ${String(price.card)}`}
      onClick={() => {
        onSteal(price.card);
      }}
    >
      <ButtonText text={stealText} />
    </ActionButton>
  );
}
