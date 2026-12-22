import { Canvas } from "@react-three/fiber";
import type { ReactElement } from "react";
import type { HexView } from "../../shared/HexView";
import type { GameMapProps } from "../GameMapProps";
import styles from "../GameScreen.module.css";
import { settlementOnHex } from "../settlementOnHex";
import { FitScene } from "./FitScene";
import { hexBoardsOf } from "./hexBoardsOf";
import { MapCameraControls } from "./MapCameraControls";
import { HexTile } from "./HexTile";
import { MapBoardList } from "./MapBoardList";
import type { MapModel } from "./MapModel";
import type { MapModels } from "./MapModels";
import { MapLights } from "./MapLights";
import { SettlementMarker } from "./SettlementMarker";
import { tileModelNameOf } from "./tileModelNameOf";
import { UnitMarker } from "./UnitMarker";
import { useMapCamera } from "./useMapCamera";
import { useMapModels } from "./useMapModels";
import { useMapRoom } from "./useMapRoom";
import { useScreenScale } from "../useScreenScale";

type Props = GameMapProps;

const CAMERA = { position: [0, 1000, 600], near: 1, far: 5000 } as const;
const TILT = Math.atan2(CAMERA.position[2], CAMERA.position[1]);
const WHOLE_AREA = { x: 0, y: 0 } as const;

function tileModelOf(models: MapModels | null, hex: HexView): MapModel | null {
  const name = tileModelNameOf(hex);
  return models === null || name === null ? null : (models[name] ?? null);
}

export function GameMap({ view, selected, onChooseHex }: Props): ReactElement {
  const boards = hexBoardsOf(view, selected);
  const { room, roomRef, areaRef } = useMapRoom();
  const scale = useScreenScale();
  const camera = useMapCamera(room?.offset ?? WHOLE_AREA);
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
          <FitScene hexes={view.hexes} tilt={TILT} camera={camera.camera} room={room}>
            {view.hexes.map((hex) => (
              <HexTile
                key={hex.at}
                hex={hex}
                model={tileModelOf(models, hex)}
                board={boards.find((board) => board.at === hex.at) ?? null}
                settledBy={settlementOnHex(view, hex.at)?.seat ?? null}
                isSelected={hex.at === selected}
                onChoose={chooseHexUnlessDragged}
              />
            ))}
            {view.tribes.flatMap((tribe) =>
              tribe.settlements.map((settlement) => (
                <SettlementMarker
                  key={settlement.at}
                  seat={tribe.seat}
                  level={settlement.level}
                  at={settlement.at}
                  onChoose={chooseHexUnlessDragged}
                />
              )),
            )}
            {view.tribes.flatMap((tribe) =>
              tribe.units.map((unit) => (
                <UnitMarker
                  key={unit.at}
                  seat={tribe.seat}
                  at={unit.at}
                  onChoose={chooseHexUnlessDragged}
                />
              )),
            )}
          </FitScene>
        </Canvas>
      </div>
      <div ref={roomRef} className={styles["mapRoom"]} style={{ zoom: scale }} aria-hidden="true" />
      <MapCameraControls control={camera} />
      <MapBoardList view={view} boards={boards} />
    </>
  );
}
