import type { CanvasProps } from "@react-three/fiber";
import { useMemo } from "react";
import { Color } from "three";
import { readDesignToken } from "../readDesignToken";
import { CAMERA_POSITION } from "./CAMERA_POSITION";

const CAMERA = { position: CAMERA_POSITION, near: 1, far: 5000 } as const;

export function useMapCanvas(): Pick<CanvasProps, "camera" | "scene"> {
  return useMemo(
    () => ({
      camera: CAMERA,
      scene: { background: new Color(readDesignToken("--colour-map-ground")) },
    }),
    [],
  );
}
