import type { ReactElement } from "react";
import { hexCentre } from "../hexCentre";
import type { CoastPiece } from "./CoastPiece";
import type { MapModels } from "./MapModels";
import { ModelMeshes } from "./ModelMeshes";

type Props = {
  readonly pieces: ReadonlyArray<CoastPiece>;
  readonly models: MapModels;
};

function turnTowards(from: readonly [number, number], to: readonly [number, number]): number {
  return Math.atan2(from[1] - to[1], to[0] - from[0]);
}

export function CoastPieces({ pieces, models }: Props): ReactElement {
  return (
    <>
      {pieces.map((piece) => {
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
