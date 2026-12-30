import type { ReactElement } from "react";
import type { StealPrice } from "../shared/StealPrice";
import { ButtonText } from "./ButtonText";
import controls from "./controls.module.css";

type Props = {
  readonly price: StealPrice;
  readonly onSteal: (card: number) => void;
};

export function StealButton({ price, onSteal }: Props): ReactElement {
  const stealText = `Steal: ${String(price.influence)} Influence`;
  return (
    <button
      type="button"
      className={controls["button"]}
      aria-label={`${stealText}, card ${String(price.card)}`}
      onClick={() => {
        onSteal(price.card);
      }}
    >
      <ButtonText text={stealText} />
    </button>
  );
}
