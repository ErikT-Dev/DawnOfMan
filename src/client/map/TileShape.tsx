import { useMemo, type ReactElement } from "react";
import type { HexView } from "../../shared/HexView";
import { hexColourToken } from "../hexColourToken";
import { readDesignToken } from "../readDesignToken";
import type { MapModel } from "./MapModel";
import { ModelMeshes } from "./ModelMeshes";

type Props = {
  readonly hex: HexView;
  readonly model: MapModel | null;
  readonly radius: number;
};

const TILE_HEIGHT = 0.2;

export function TileShape({ hex, model, radius }: Props): ReactElement {
  const token = hexColourToken(hex);
  const colour = useMemo(() => readDesignToken(token), [token]);
  if (model !== null) {
    return <ModelMeshes model={model} tribeColour={null} />;
  }
  return (
    <mesh>
      <cylinderGeometry args={[radius, radius, TILE_HEIGHT, 6]} />
      <meshLambertMaterial color={colour} />
    </mesh>
  );
}
