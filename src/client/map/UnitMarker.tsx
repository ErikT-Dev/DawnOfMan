import { useMemo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import { hexCentre } from "../hexCentre";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";

type Props = {
  readonly seat: Seat;
  readonly at: HexKey;
  readonly onChoose: (at: HexKey) => void;
};

export function UnitMarker({ seat, at, onChoose }: Props): ReactElement {
  const [x, z] = hexCentre(at);
  const colour = useMemo(() => readDesignToken(playerColourToken(seat)), [seat]);
  return (
    <group
      position={[x, 0.1, z]}
      onClick={(event) => {
        event.stopPropagation();
        onChoose(at);
      }}
    >
      <mesh position={[0, 0.4, 0]}>
        <coneGeometry args={[0.32, 0.8, 24]} />
        <meshLambertMaterial color={colour} />
      </mesh>
      <mesh position={[0, 0.92, 0]}>
        <sphereGeometry args={[0.18, 24, 16]} />
        <meshLambertMaterial color={colour} />
      </mesh>
    </group>
  );
}
