import type { ReactElement } from "react";
import type { MapCameraControl } from "./MapCameraControl";
import styles from "./MapCameraControls.module.css";
import { useScreenScale } from "../useScreenScale";

type Props = {
  readonly control: Pick<MapCameraControl, "zoomIn" | "zoomOut">;
};

export function MapCameraControls({ control }: Props): ReactElement {
  const scale = useScreenScale();
  return (
    <div className={styles["controls"]} role="group" aria-label="Map view" style={{ zoom: scale }}>
      <button
        type="button"
        className={styles["button"]}
        aria-label="Zoom in"
        onClick={control.zoomIn}
      >
        +
      </button>
      <button
        type="button"
        className={styles["button"]}
        aria-label="Zoom out"
        onClick={control.zoomOut}
      >
        −
      </button>
    </div>
  );
}
