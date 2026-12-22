import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { DepthClearingMesh } from "./DepthClearingMesh";
import { PIECE_RENDER_ORDER } from "./PIECE_RENDER_ORDER";

const DEPTH_CLEAR_RENDER_ORDER = PIECE_RENDER_ORDER - 0.1;

export function PiecesOverTiles(): null {
  const scene = useThree((three) => three.scene);
  const invalidate = useThree((three) => three.invalidate);
  useEffect(() => {
    const clearing = new DepthClearingMesh(DEPTH_CLEAR_RENDER_ORDER);
    scene.add(clearing);
    invalidate();
    return () => {
      scene.remove(clearing);
      clearing.disposeGeometryAndMaterial();
    };
  }, [scene, invalidate]);
  return null;
}
