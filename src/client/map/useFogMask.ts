import { useEffect, useMemo } from "react";
import type { Texture } from "three";
import type { HexKey } from "../../shared/HexKey";
import { fogMaskOf } from "./fogMaskOf";
import { FogMaskTexture } from "./FogMaskTexture";

const BETWEEN = " ";

export function useFogMask(covered: ReadonlyArray<HexKey>): Texture {
  const names = covered.join(BETWEEN);
  const mask = useMemo(() => new FogMaskTexture(fogMaskOf(names.split(BETWEEN))), [names]);
  useEffect(
    () => () => {
      mask.dispose();
    },
    [mask],
  );
  return mask;
}
