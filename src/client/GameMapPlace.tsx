import { Suspense, type ReactElement } from "react";
import type { GameMapProps } from "./GameMapProps";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";

type Props = GameMapProps & {
  readonly parts: GameScreenParts;
};

export function GameMapPlace({ parts, ...map }: Props): ReactElement {
  return (
    <div className={styles["map"]}>
      <Suspense fallback={<p className={styles["notice"]}>Drawing the map.</p>}>
        <parts.GameMap {...map} />
      </Suspense>
    </div>
  );
}
