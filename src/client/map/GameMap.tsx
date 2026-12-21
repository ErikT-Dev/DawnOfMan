import { Canvas } from "@react-three/fiber";
import type { ReactElement } from "react";
import type { GameMapProps } from "../GameMapProps";
import styles from "../GameScreen.module.css";
import { settlementOnHex } from "../settlementOnHex";
import { FitScene } from "./FitScene";
import { hexBoardsOf } from "./hexBoardsOf";
import { HexTile } from "./HexTile";
import { MapBoardList } from "./MapBoardList";
import { SettlementMarker } from "./SettlementMarker";
import { UnitMarker } from "./UnitMarker";

type Props = GameMapProps;

const CAMERA = { position: [0, 1000, 600], near: 1, far: 5000 } as const;

export function GameMap({ view, selected, onChooseHex }: Props): ReactElement {
  const boards = hexBoardsOf(view, selected);
  return (
    <>
      <div className={styles["canvas"]} role="img" aria-label="Map of the island">
        <Canvas orthographic camera={CAMERA}>
          <ambientLight intensity={1.6} />
          <directionalLight position={[300, 1000, 200]} intensity={1.4} />
          <FitScene hexes={view.hexes} tilt={Math.atan2(CAMERA.position[2], CAMERA.position[1])}>
            {view.hexes.map((hex) => (
              <HexTile
                key={hex.at}
                hex={hex}
                board={boards.find((board) => board.at === hex.at) ?? null}
                settledBy={settlementOnHex(view, hex.at)?.seat ?? null}
                isSelected={hex.at === selected}
                onChoose={onChooseHex}
              />
            ))}
            {view.tribes.flatMap((tribe) =>
              tribe.settlements.map((settlement) => (
                <SettlementMarker
                  key={settlement.at}
                  seat={tribe.seat}
                  level={settlement.level}
                  at={settlement.at}
                  onChoose={onChooseHex}
                />
              )),
            )}
            {view.tribes.flatMap((tribe) =>
              tribe.units.map((unit) => (
                <UnitMarker key={unit.at} seat={tribe.seat} at={unit.at} onChoose={onChooseHex} />
              )),
            )}
          </FitScene>
        </Canvas>
      </div>
      <MapBoardList view={view} boards={boards} />
    </>
  );
}
