import { useMemo, type ReactElement } from "react";
import type { Seat } from "../../shared/Seat";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";
import { HexRing } from "./HexRing";
import { PAINTING_RENDER_ORDERS } from "./paintings/PAINTING_RENDER_ORDERS";
import { TILE_TOP } from "./TILE_TOP";

type Props = {
  readonly radius: number;
  readonly settledBy: Seat | null;
  readonly isSelected: boolean;
};

const SETTLEMENT_OUTLINE_WIDTH = 0.08;
const SELECTION_WIDTH = 0.2;

export function HexOutlines({ radius, settledBy, isSelected }: Props): ReactElement {
  const selectedColour = useMemo(() => readDesignToken("--colour-selection"), []);
  const settlementColour = useMemo(
    () => (settledBy === null ? null : readDesignToken(playerColourToken(settledBy))),
    [settledBy],
  );
  return (
    <>
      {settlementColour === null ? null : (
        <HexRing
          radius={radius}
          width={SETTLEMENT_OUTLINE_WIDTH}
          height={TILE_TOP + 0.005}
          colour={settlementColour}
          renderOrder={PAINTING_RENDER_ORDERS.outline}
        />
      )}
      {isSelected ? (
        <HexRing
          radius={radius}
          width={SELECTION_WIDTH}
          height={TILE_TOP + 0.01}
          colour={selectedColour}
          renderOrder={PAINTING_RENDER_ORDERS.outline}
        />
      ) : null}
    </>
  );
}
