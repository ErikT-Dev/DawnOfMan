import { createPortal, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactElement } from "react";
import { Scene } from "three";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { hexCentre } from "../hexCentre";
import { CoastPieces } from "./CoastPieces";
import { coastPiecesOf } from "./coastPiecesOf";
import { drawHexPicture } from "./drawHexPicture";
import { hexPictureCamera } from "./hexPictureCamera";
import { MapLights } from "./MapLights";
import type { MapModels } from "./MapModels";
import { MapPieces } from "./MapPieces";
import { tileModelNameOf } from "./tileModelNameOf";
import { TileShape } from "./TileShape";
import { viewOfOneHex } from "./viewOfOneHex";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly models: MapModels | null;
  readonly picture: HTMLCanvasElement;
  readonly screenScale: number;
};

const TILE_RADIUS = 0.985;

export function SelectedHexDrawing(props: Props): ReactElement {
  const { view, at, models, picture, screenScale } = props;
  const invalidate = useThree((three) => three.invalidate);
  const isOutdated = useRef(true);
  const scene = useMemo(() => new Scene(), []);
  const hexView = useMemo(() => viewOfOneHex(view, at), [view, at]);
  const coast = useMemo(
    () => coastPiecesOf(view.hexes).filter((piece) => piece.at === at || piece.towards === at),
    [view.hexes, at],
  );
  useEffect(() => {
    isOutdated.current = true;
    invalidate();
  }, [picture, at, hexView, coast, models, screenScale, invalidate]);
  useFrame(({ gl }) => {
    if (isOutdated.current) {
      isOutdated.current = false;
      drawHexPicture(gl, picture, scene, hexPictureCamera(at));
    }
  });
  const [x, z] = hexCentre(at);
  return (
    <>
      {createPortal(
        <>
          <MapLights />
          {hexView.hexes.map((hex) => (
            <group key={hex.at} position={[x, 0, z]}>
              <TileShape
                hex={hex}
                model={models?.[tileModelNameOf(hex)] ?? null}
                radius={TILE_RADIUS}
              />
            </group>
          ))}
          {models === null ? null : <CoastPieces pieces={coast} models={models} />}
          <MapPieces view={hexView} models={models} onChoose={null} />
        </>,
        scene,
      )}
    </>
  );
}
