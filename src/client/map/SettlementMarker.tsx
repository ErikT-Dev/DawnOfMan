import { useMemo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import { SETTLEMENT_LEVELS } from "../../shared/SETTLEMENT_LEVELS";
import type { SettlementLevel } from "../../shared/SettlementLevel";
import { hexCentre } from "../hexCentre";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";

type Props = {
  readonly seat: Seat;
  readonly level: SettlementLevel;
  readonly at: HexKey;
  readonly onChoose: (at: HexKey) => void;
};

const TENT_PLACES: ReadonlyArray<readonly [number, number]> = [
  [0.45, -0.3],
  [0.55, 0.15],
  [0.15, 0.5],
];

export function SettlementMarker({ seat, level, at, onChoose }: Props): ReactElement {
  const [x, z] = hexCentre(at);
  const colour = useMemo(() => readDesignToken(playerColourToken(seat)), [seat]);
  const tents = TENT_PLACES.slice(0, SETTLEMENT_LEVELS.indexOf(level) + 1);
  return (
    <group
      position={[x, 0.1, z]}
      onClick={(event) => {
        event.stopPropagation();
        onChoose(at);
      }}
    >
      {tents.map(([tentX, tentZ]) => (
        <mesh key={`${String(tentX)},${String(tentZ)}`} position={[tentX, 0.2, tentZ]}>
          <coneGeometry args={[0.2, 0.4, 4]} />
          <meshLambertMaterial color={colour} />
        </mesh>
      ))}
    </group>
  );
}
