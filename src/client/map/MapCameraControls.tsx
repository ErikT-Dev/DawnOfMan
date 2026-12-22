import type { ReactElement, ReactNode } from "react";
import type { MapCameraControl } from "./MapCameraControl";
import styles from "./MapCameraControls.module.css";
import { useScreenScale } from "../useScreenScale";

type Props = {
  readonly control: MapCameraControl;
};

type CameraButton = {
  readonly name: string;
  readonly place: string;
  readonly onPress: () => void;
  readonly face: ReactNode;
};

function arrow(path: string): ReactNode {
  return (
    <svg className={styles["glyph"]} viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

function buttonsOf(control: MapCameraControl): ReadonlyArray<CameraButton> {
  return [
    { name: "Zoom in", place: "zoomIn", onPress: control.zoomIn, face: "+" },
    { name: "Zoom out", place: "zoomOut", onPress: control.zoomOut, face: "−" },
    {
      name: "Show the whole island",
      place: "whole",
      onPress: control.showWholeIsland,
      face: arrow("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"),
    },
    { name: "Pan up", place: "up", onPress: control.panUp, face: arrow("M6 14l6-6 6 6") },
    { name: "Pan left", place: "left", onPress: control.panLeft, face: arrow("M14 6l-6 6 6 6") },
    { name: "Pan right", place: "right", onPress: control.panRight, face: arrow("M10 6l6 6-6 6") },
    { name: "Pan down", place: "down", onPress: control.panDown, face: arrow("M6 10l6 6 6-6") },
  ];
}

export function MapCameraControls({ control }: Props): ReactElement {
  const scale = useScreenScale();
  return (
    <div className={styles["controls"]} role="group" aria-label="Map view" style={{ zoom: scale }}>
      {buttonsOf(control).map((button) => (
        <button
          key={button.name}
          type="button"
          className={`${styles["button"] ?? ""} ${styles[button.place] ?? ""}`}
          aria-label={button.name}
          onClick={button.onPress}
        >
          {button.face}
        </button>
      ))}
    </div>
  );
}
