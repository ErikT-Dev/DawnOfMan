import { useEffect, useEffectEvent } from "react";
import type { MapCameraControl } from "./MapCameraControl";

type PanSteps = Pick<MapCameraControl, "panUp" | "panDown" | "panLeft" | "panRight">;

const PLACES_THAT_USE_ARROW_KEYS = "input, textarea, select, [contenteditable], [role=listbox]";
const OPEN_WINDOW = "[role=dialog]";

function panStepFor(key: string, control: PanSteps): (() => void) | null {
  switch (key) {
    case "ArrowUp":
      return control.panUp;
    case "ArrowDown":
      return control.panDown;
    case "ArrowLeft":
      return control.panLeft;
    case "ArrowRight":
      return control.panRight;
    default:
      return null;
  }
}

function isMeantForTheMap(event: KeyboardEvent): boolean {
  const hasModifier = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
  const isUsedWhereItIsPressed =
    event.target instanceof Element && event.target.closest(PLACES_THAT_USE_ARROW_KEYS) !== null;
  return !hasModifier && !isUsedWhereItIsPressed && document.querySelector(OPEN_WINDOW) === null;
}

export function usePanByArrowKeys(control: PanSteps): void {
  const pan = useEffectEvent((event: KeyboardEvent): void => {
    const panStep = panStepFor(event.key, control);
    if (panStep !== null && isMeantForTheMap(event)) {
      event.preventDefault();
      panStep();
    }
  });
  useEffect(() => {
    function panOnArrowKey(event: KeyboardEvent): void {
      pan(event);
    }
    window.addEventListener("keydown", panOnArrowKey);
    return () => {
      window.removeEventListener("keydown", panOnArrowKey);
    };
  }, []);
}
