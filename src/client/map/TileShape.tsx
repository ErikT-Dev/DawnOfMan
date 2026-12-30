import { useMemo, type ReactElement } from "react";
import type { HexView } from "../../shared/HexView";
import { hexColourToken } from "../hexColourToken";
import { readDesignToken } from "../readDesignToken";

type Props = {
  readonly hex: HexView;
  readonly radius: number;
};

const TILE_HEIGHT = 0.2;

export function TileShape({ hex, radius }: Props): ReactElement {
  const token = hexColourToken(hex);
  const colour = useMemo(() => readDesignToken(token), [token]);
  return (
    <mesh>
      <cylinderGeometry args={[radius, radius, TILE_HEIGHT, 6]} />
      <meshLambertMaterial color={colour} />
    </mesh>
  );
}
