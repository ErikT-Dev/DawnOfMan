import type { ReactElement } from "react";
import type { StealPrice } from "../shared/StealPrice";
import type { TribeView } from "../shared/TribeView";
import { HeldCards } from "./HeldCards";

type Props = {
  readonly tribe: TribeView;
  readonly stealPrices: ReadonlyArray<StealPrice>;
  readonly onSteal: (card: number) => void;
};

export function OtherTribeCards({ tribe, stealPrices, onSteal }: Props): ReactElement {
  return (
    <>
      <HeldCards
        label="Cards held"
        cards={tribe.cards}
        stealPrices={stealPrices}
        onSteal={onSteal}
      />
      <HeldCards label="Complete cards" cards={tribe.complete} stealPrices={[]} onSteal={onSteal} />
    </>
  );
}
