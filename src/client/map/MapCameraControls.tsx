import type { ReactElement } from "react";
import type { MapCameraControl } from "./MapCameraControl";
import styles from "./MapCameraControls.module.css";
import { useScreenScale } from "../useScreenScale";

type Props = {
  readonly control: MapCameraControl;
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
      <button
        type="button"
        className={styles["button"]}
        aria-label="Show the whole island"
        onClick={control.showWholeIsland}
      >
        <svg className={styles["whole"]} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </svg>
      </button>
    </div>
  );
}
