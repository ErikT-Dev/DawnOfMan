import { Canvas } from "@react-three/fiber";
import type { ReactElement } from "react";
import type { HexView } from "../../shared/HexView";
import type { GameMapProps } from "../GameMapProps";
import styles from "../GameScreen.module.css";
import { settlementOnHex } from "../settlementOnHex";
import { CAMERA_POSITION } from "./CAMERA_POSITION";
import { CAMERA_TILT } from "./CAMERA_TILT";
import { FitScene } from "./FitScene";
import { Fog } from "./Fog";
import { FOG_HEXES } from "./FOG_HEXES";
import { hexBoardsOf } from "./hexBoardsOf";
import { MapCameraControls } from "./MapCameraControls";
import { HexTile } from "./HexTile";
import { MapBoardList } from "./MapBoardList";
import type { MapModel } from "./MapModel";
import type { MapModels } from "./MapModels";
import { MapLights } from "./MapLights";
import { MapPieces } from "./MapPieces";
import { MapScenery } from "./MapScenery";
import { SelectedHexDrawing } from "./SelectedHexDrawing";
import { tileModelNameOf } from "./tileModelNameOf";
import { UndiscoveredTile } from "./UndiscoveredTile";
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

function tileModelOf(models: MapModels | null, hex: HexView): MapModel | null {
  return models === null ? null : (models[tileModelNameOf(hex)] ?? null);
}

export function GameMap({ view, selected, selectedHexPicture, onChooseHex }: Props): ReactElement {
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
      <div
        ref={areaRef}
        className={styles["canvas"]}
        role="img"
        aria-label="Map of the island"
        {...camera.pointerHandlers}
      >
        <Canvas orthographic flat camera={CAMERA} frameloop="demand">
          <MapLights />
          <WaterClock />
          <FitScene hexes={FOG_HEXES} tilt={CAMERA_TILT} camera={camera.camera} room={room}>
            {models === null ? null : <MapScenery hexes={view.hexes} models={models} />}
            {view.hexes.map((hex) =>
              hex.kind === "face_up" ? (
                <HexTile
                  key={hex.at}
                  hex={hex}
                  model={tileModelOf(models, hex)}
                  board={boards.find((board) => board.at === hex.at) ?? null}
                  settledBy={settlementOnHex(view, hex.at)?.seat ?? null}
                  isSelected={hex.at === selected}
                  onChoose={chooseHexUnlessDragged}
                />
              ) : (
                <UndiscoveredTile key={hex.at} at={hex.at} onChoose={chooseHexUnlessDragged} />
              ),
            )}
            <Fog hexes={view.hexes} />
            <MapPieces view={view} models={models} onChoose={chooseHexUnlessDragged} />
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
      <div ref={roomRef} className={styles["mapRoom"]} style={{ zoom: scale }} aria-hidden="true" />
      <MapCameraControls control={camera} />
      <MapBoardList view={view} boards={boards} />
    </>
  );
}
