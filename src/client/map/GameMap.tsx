import { Canvas } from "@react-three/fiber";
import { useMemo, type ReactElement } from "react";
import { Color } from "three";
import type { GameMapProps } from "../GameMapProps";
import styles from "../GameScreen.module.css";
import { CAMERA_POSITION } from "./CAMERA_POSITION";
import { CAMERA_TILT } from "./CAMERA_TILT";
import { FitScene } from "./FitScene";
import { FOG_HEXES } from "./FOG_HEXES";
import { hexBoardsOf } from "./hexBoardsOf";
import { MAP_GROUND } from "./MAP_GROUND";
import { MapCameraControls } from "./MapCameraControls";
import { MapBoardList } from "./MapBoardList";
import { MapLights } from "./MapLights";
import { MapScene } from "./MapScene";
import { MapTileButtons } from "./MapTileButtons";
import { useMapPaintings } from "./paintings/useMapPaintings";
import { SelectedHexDrawing } from "./SelectedHexDrawing";
import { useMapCamera } from "./useMapCamera";
import { useMapRoom } from "./useMapRoom";
import { useUnlessDragged } from "./useUnlessDragged";
import { useOpeningCamera } from "./useOpeningCamera";
import { usePanByArrowKeys } from "./usePanByArrowKeys";
import { useScreenScale } from "../useScreenScale";

type Props = GameMapProps;

const CAMERA = { position: CAMERA_POSITION, near: 1, far: 5000 } as const;
const SCENE = { background: new Color(MAP_GROUND) };

export function GameMap(props: Props): ReactElement {
  const { view, selected, selectedHexPicture, tileChoosing, onChooseHex } = props;
  const tiles = { view, selected, tileChoosing };
  const boards = useMemo(() => hexBoardsOf(view, selected), [view, selected]);
  const { room, roomRef, areaRef } = useMapRoom();
  const scale = useScreenScale();
  const openingCamera = useOpeningCamera(view, CAMERA_TILT, room);
  const camera = useMapCamera(room, openingCamera);
  usePanByArrowKeys(camera);
  const paintings = useMapPaintings();
  const chooseHexUnlessDragged = useUnlessDragged(camera, onChooseHex);
  return (
    <>
      <div className={styles["canvas"]} {...camera.pointerHandlers}>
        <div ref={areaRef} className={styles["canvas"]} role="img" aria-label="Map of the island">
          <Canvas
            orthographic
            flat
            camera={CAMERA}
            scene={SCENE}
            frameloop="demand"
            onPointerMissed={camera.unlessDragged(tileChoosing.letGo)}
          >
            <MapLights />
            <FitScene hexes={FOG_HEXES} tilt={CAMERA_TILT} camera={camera.camera} room={room}>
              <MapScene
                {...tiles}
                pointed={props.pointed}
                foundTiles={props.foundTiles}
                boards={boards}
                paintings={paintings}
                onChoose={chooseHexUnlessDragged}
              />
            </FitScene>
            {selected === null || selectedHexPicture === null ? null : (
              <SelectedHexDrawing
                view={view}
                at={selected}
                paintings={paintings}
                picture={selectedHexPicture}
                screenScale={scale}
              />
            )}
          </Canvas>
        </div>
        <MapTileButtons
          {...tiles}
          tilesInView={props.tilesInView}
          mapActions={props.mapActions}
          camera={camera}
          room={room}
          onChooseHex={chooseHexUnlessDragged}
        />
      </div>
      <div ref={roomRef} className={styles["mapRoom"]} style={{ zoom: scale }} aria-hidden="true" />
      <MapCameraControls control={camera} />
      <MapBoardList view={view} boards={boards} />
    </>
  );
}
