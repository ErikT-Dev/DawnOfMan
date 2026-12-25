import { useMemo, type ReactElement } from "react";
import type { HexView } from "../../shared/HexView";
import { hexCentre } from "../hexCentre";
import { CoastPieces } from "./CoastPieces";
import { coastPiecesOf } from "./coastPiecesOf";
import type { MapModels } from "./MapModels";
import { ModelMeshes } from "./ModelMeshes";
import { scenerySeaOf } from "./scenerySeaOf";
import { seaModelNameOf } from "./seaModelNameOf";

type Props = {
  readonly hexes: ReadonlyArray<HexView>;
  readonly models: MapModels;
};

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
      <CoastPieces pieces={coast} models={models} />
    </>
  );
}
