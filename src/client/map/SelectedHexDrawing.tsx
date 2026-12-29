import type { MapArt } from "./MapArt";
import { createPortal, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactElement } from "react";
import { Scene } from "three";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { hexCentre } from "../hexCentre";
import { coastPiecesOf } from "./coastPiecesOf";
import { drawHexPicture } from "./drawHexPicture";
import { hexPictureCamera } from "./hexPictureCamera";
import { MapLights } from "./MapLights";
import { landPaintingAt } from "./paintings/landPaintingAt";
import { PaintedCoast } from "./paintings/PaintedCoast";
import { PaintedTile } from "./paintings/PaintedTile";
import { MapPieces } from "./MapPieces";
import { tileModelNameOf } from "./tileModelNameOf";
import { TileShape } from "./TileShape";
import { viewOfOneHex } from "./viewOfOneHex";

type Props = MapArt & {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly picture: HTMLCanvasElement;
  readonly screenScale: number;
};

const TILE_RADIUS = 0.985;

export function SelectedHexDrawing(props: Props): ReactElement {
  const { view, at, models, paintings, picture, screenScale } = props;
  const invalidate = useThree((three) => three.invalidate);
  const isOutdated = useRef(true);
  const scene = useMemo(() => new Scene(), []);
  const hexView = useMemo(() => viewOfOneHex(view, at), [view, at]);
  const coast = useMemo(
    () => coastPiecesOf(view.hexes).filter((piece) => piece.at === at),
    [view.hexes, at],
  );
  useEffect(() => {
    isOutdated.current = true;
    invalidate();
  }, [picture, at, hexView, coast, models, paintings, screenScale, invalidate]);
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
          {hexView.hexes.map((hex) => {
            const painting = landPaintingAt(paintings, hexView, hex);
            return painting === null || hex.kind !== "face_up" ? (
              <group key={hex.at} position={[x, 0, z]}>
                <TileShape
                  hex={hex}
                  model={models?.[tileModelNameOf(hex)] ?? null}
                  radius={TILE_RADIUS}
                />
              </group>
            ) : (
              <PaintedTile key={hex.at} at={hex.at} land={hex.land} painting={painting} />
            );
          })}
          <PaintedCoast view={hexView} pieces={coast} paintings={paintings} />
          <MapPieces view={hexView} models={models} paintings={paintings} onChoose={null} />
        </>,
        scene,
      )}
    </>
  );
}
