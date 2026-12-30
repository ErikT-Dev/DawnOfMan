import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { ActionButton } from "./ActionButton";
import { ButtonText } from "./ButtonText";
import controls from "./controls.module.css";
import { unitChecksAt } from "./unitChecksAt";
import { whyUnitCannot } from "./whyUnitCannot";
import { withMissingFoodPrice } from "./withMissingFoodPrice";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly onStart: () => void;
};

export function ScoutButton({ view, selected, onStart }: Props): ReactElement | null {
  const scout = unitChecksAt(view, selected)?.find(({ action }) => action === "scout");
  if (selected === null || scout === undefined) {
    return null;
  }
  return (
    <ActionButton
      whyNot={whyUnitCannot(view, selected, scout)}
      className={controls["button"]}
      onClick={onStart}
    >
      <ButtonText text={withMissingFoodPrice(view, "Scout", { type: "scout" })} />
    </ActionButton>
  );
}
