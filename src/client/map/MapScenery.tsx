import { useMemo, type ReactElement } from "react";
import type { HexView } from "../../shared/HexView";
import { hexCentre } from "../hexCentre";
import { coastPiecesOf } from "./coastPiecesOf";
import type { MapModels } from "./MapModels";
import { ModelMeshes } from "./ModelMeshes";
import { scenerySeaOf } from "./scenerySeaOf";
import { seaModelNameOf } from "./seaModelNameOf";

type Props = {
  readonly hexes: ReadonlyArray<HexView>;
  readonly models: MapModels;
};

function turnTowards(from: readonly [number, number], to: readonly [number, number]): number {
  return Math.atan2(from[1] - to[1], to[0] - from[0]);
}

export function MapScenery({ hexes, models }: Props): ReactElement {
  const sea = useMemo(() => scenerySeaOf(hexes), [hexes]);
  const coast = useMemo(() => coastPiecesOf(hexes), [hexes]);
  return (
    <>
      {sea.map((at) => {
        const model = models[seaModelNameOf(at)];
        const [x, z] = hexCentre(at);
        return model === undefined ? null : (
          <group key={at} position={[x, 0, z]}>
            <ModelMeshes model={model} tribeColour={null} />
          </group>
        );
      })}
      {coast.map((piece) => {
        const model = models[piece.model];
        const centre = hexCentre(piece.at);
        return model === undefined ? null : (
          <group
            key={`${piece.at}>${piece.towards}`}
            position={[centre[0], 0, centre[1]]}
            rotation={[0, turnTowards(centre, hexCentre(piece.towards)), 0]}
          >
            <ModelMeshes model={model} tribeColour={null} />
          </group>
        );
      })}
    </>
  );
}
