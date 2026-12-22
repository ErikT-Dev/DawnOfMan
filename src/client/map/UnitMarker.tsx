import { useMemo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import type { UnitView } from "../../shared/UnitView";
import { hexCentre } from "../hexCentre";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";
import type { MapModel } from "./MapModel";
import { ModelMeshes } from "./ModelMeshes";
import { TILE_TOP } from "./TILE_TOP";
import { unitStandingPlaceOf } from "./unitStandingPlaceOf";

type Props = {
  readonly seat: Seat;
  readonly unit: UnitView;
  readonly model: MapModel | null;
  readonly isBesideASettlement: boolean;
  readonly onChoose: (at: HexKey) => void;
};

export function UnitMarker({
  seat,
  unit,
  model,
  isBesideASettlement,
  onChoose,
}: Props): ReactElement {
  const [x, z] = hexCentre(unit.at);
  const [placeX, placeZ] = unitStandingPlaceOf(isBesideASettlement);
  const colour = useMemo(() => readDesignToken(playerColourToken(seat)), [seat]);
  return (
    <group
      position={[x + placeX, TILE_TOP, z + placeZ]}
      onClick={(event) => {
        event.stopPropagation();
        onChoose(unit.at);
      }}
    >
      {model === null ? (
        <mesh position={[0, 0.15, 0]}>
          <coneGeometry args={[0.12, 0.3, 12]} />
          <meshLambertMaterial color={colour} />
        </mesh>
      ) : (
        <ModelMeshes model={model} tribeColour={colour} />
      )}
    </group>
  );
}
