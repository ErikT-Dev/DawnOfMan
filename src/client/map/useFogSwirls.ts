import { useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import {
  HalfFloatType,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  WebGLRenderTarget,
  type Texture,
} from "three";
import { drawFogSwirls } from "./drawFogSwirls";

const SWIRLS_SIZE = 2048;

export function useFogSwirls(): Texture {
  const renderer = useThree((three) => three.gl);
  const invalidate = useThree((three) => three.invalidate);
  const target = useMemo(
    () =>
      new WebGLRenderTarget(SWIRLS_SIZE, SWIRLS_SIZE, {
        type: HalfFloatType,
        depthBuffer: false,
        generateMipmaps: true,
        minFilter: LinearMipmapLinearFilter,
        wrapS: RepeatWrapping,
        wrapT: RepeatWrapping,
      }),
    [],
  );
  useEffect(() => {
    function draw(): void {
      drawFogSwirls(renderer, target);
      invalidate();
    }
    draw();
    renderer.domElement.addEventListener("webglcontextrestored", draw);
    return () => {
      renderer.domElement.removeEventListener("webglcontextrestored", draw);
      target.dispose();
    };
  }, [renderer, invalidate, target]);
  return target.texture;
}
