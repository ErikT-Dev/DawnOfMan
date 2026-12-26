import { Canvas } from "@react-three/fiber";
import type { ReactElement } from "react";
import type { GameMapProps } from "../GameMapProps";
import styles from "../GameScreen.module.css";
import { CAMERA_POSITION } from "./CAMERA_POSITION";
import { CAMERA_TILT } from "./CAMERA_TILT";
import { FitScene } from "./FitScene";
import { FOG_HEXES } from "./FOG_HEXES";
import { hexBoardsOf } from "./hexBoardsOf";
import { MapCameraControls } from "./MapCameraControls";
import { MapBoardList } from "./MapBoardList";
import { MapLights } from "./MapLights";
import { MapScene } from "./MapScene";
import { MapTileButtons } from "./MapTileButtons";
import { SelectedHexDrawing } from "./SelectedHexDrawing";
import { useMapCamera } from "./useMapCamera";
import { useMapModels } from "./useMapModels";
import { useMapRoom } from "./useMapRoom";
import { useOpeningCamera } from "./useOpeningCamera";
import { usePanByArrowKeys } from "./usePanByArrowKeys";
import { WaterClock } from "./WaterClock";
import { useScreenScale } from "../useScreenScale";

type Props = GameMapProps;

const CAMERA = { position: CAMERA_POSITION, near: 1, far: 5000 } as const;
const WHOLE_AREA = { x: 0, y: 0 } as const;

export function GameMap(props: Props): ReactElement {
  const { view, selected, selectedHexPicture, tileChoosing, onChooseHex } = props;
  const boards = hexBoardsOf(view, selected);
  const { room, roomRef, areaRef } = useMapRoom();
  const scale = useScreenScale();
  const openingCamera = useOpeningCamera(view, CAMERA_TILT, room);
  const camera = useMapCamera(room?.offset ?? WHOLE_AREA, openingCamera);
  usePanByArrowKeys(camera);
  const models = useMapModels();
  const chooseHexUnlessDragged = camera.unlessDragged(onChooseHex);
  return (
    <>
      <div className={styles["canvas"]} {...camera.pointerHandlers}>
        <div ref={areaRef} className={styles["canvas"]} role="img" aria-label="Map of the island">
          <Canvas
            orthographic
            flat
            camera={CAMERA}
            frameloop="demand"
            onPointerMissed={camera.unlessDragged(tileChoosing.letGo)}
          >
            <MapLights />
            <WaterClock />
            <FitScene hexes={FOG_HEXES} tilt={CAMERA_TILT} camera={camera.camera} room={room}>
              <MapScene
                view={view}
                selected={selected}
                boards={boards}
                models={models}
                tileChoosing={tileChoosing}
                onChoose={chooseHexUnlessDragged}
              />
            </FitScene>
            {selected === null || selectedHexPicture === null ? null : (
              <SelectedHexDrawing
                view={view}
                at={selected}
                models={models}
                picture={selectedHexPicture}
                screenScale={scale}
              />
            )}
          </Canvas>
        </div>
        <MapTileButtons
          view={view}
          selected={selected}
          scoutingUnit={props.scoutingUnit}
          tileChoosing={tileChoosing}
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
