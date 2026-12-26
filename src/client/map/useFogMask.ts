import { useEffect, useMemo } from "react";
import type { Texture } from "three";
import type { HexView } from "../../shared/HexView";
import { foggedHexesOf } from "./foggedHexesOf";
import { fogMaskOf } from "./fogMaskOf";
import { FogMaskTexture } from "./FogMaskTexture";

const BETWEEN = " ";

export function useFogMask(hexes: ReadonlyArray<HexView>): Texture {
  const fogged = useMemo(() => foggedHexesOf(hexes).join(BETWEEN), [hexes]);
  const mask = useMemo(() => new FogMaskTexture(fogMaskOf(fogged.split(BETWEEN))), [fogged]);
  useEffect(
    () => () => {
      mask.dispose();
    },
    [mask],
  );
  return mask;
}
