import { useMemo, type ReactElement } from "react";
import type { Seat } from "../../shared/Seat";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";

type Props = {
  readonly seat: Seat;
  readonly height: number;
};

const COUNTER_OFFSET = 0.5;

export function ExhaustionCounterMarker({ seat, height }: Props): ReactElement {
  const colour = useMemo(() => readDesignToken(playerColourToken(seat)), [seat]);
  return (
    <mesh position={[-COUNTER_OFFSET, height, COUNTER_OFFSET]}>
      <cylinderGeometry args={[0.2, 0.2, 0.08, 24]} />
      <meshLambertMaterial color={colour} />
    </mesh>
  );
}
