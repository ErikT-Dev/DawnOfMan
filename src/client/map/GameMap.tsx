import { Canvas } from "@react-three/fiber";
import type { ReactElement } from "react";
import type { GameMapProps } from "../GameMapProps";
import styles from "../GameScreen.module.css";
import { settlementOnHex } from "../settlementOnHex";
import { FitScene } from "./FitScene";
import { hexBoardsOf } from "./hexBoardsOf";
import { MapCameraControls } from "./MapCameraControls";
import { HexTile } from "./HexTile";
import { MapBoardList } from "./MapBoardList";
import { SettlementMarker } from "./SettlementMarker";
import { UnitMarker } from "./UnitMarker";
import { useMapCamera } from "./useMapCamera";

type Props = GameMapProps;

const CAMERA = { position: [0, 1000, 600], near: 1, far: 5000 } as const;
const TILT = Math.atan2(CAMERA.position[2], CAMERA.position[1]);

export function GameMap({ view, selected, onChooseHex }: Props): ReactElement {
  const boards = hexBoardsOf(view, selected);
  const camera = useMapCamera();
  const chooseHexUnlessDragged = camera.unlessDragged(onChooseHex);
  return (
    <>
      <div
        className={styles["canvas"]}
        role="img"
        aria-label="Map of the island"
        {...camera.pointerHandlers}
      >
        <Canvas orthographic camera={CAMERA} frameloop="demand">
          <ambientLight intensity={1.6} />
          <directionalLight position={[300, 1000, 200]} intensity={1.4} />
          <FitScene hexes={view.hexes} tilt={TILT} camera={camera.camera}>
            {view.hexes.map((hex) => (
              <HexTile
                key={hex.at}
                hex={hex}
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
      <MapCameraControls control={camera} />
      <MapBoardList view={view} boards={boards} />
    </>
  );
}
