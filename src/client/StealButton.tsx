import type { ReactElement } from "react";
import type { StealPrice } from "../shared/StealPrice";
import controls from "./controls.module.css";
import { StatText } from "./icons/StatText";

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
      <StatText text={stealText} tone="own-light" />
    </button>
  );
}
