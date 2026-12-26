import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { TileButtons } from "../TileButtons";
import type { TileChoosing } from "../TileChoosing";
import { CAMERA_TILT } from "./CAMERA_TILT";
import { FOG_HEXES } from "./FOG_HEXES";
import type { MapCameraControl } from "./MapCameraControl";
import type { MapRoom } from "./MapRoom";
import { scenePlaceOf } from "./scenePlaceOf";
import { tilePlaceOf } from "./tilePlaceOf";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly tileChoosing: TileChoosing;
  readonly camera: MapCameraControl;
  readonly room: MapRoom | null;
  readonly onChooseHex: (at: HexKey) => void;
};

const KEYBOARD_FOCUS = ":focus-visible";

export function MapTileButtons(props: Props): ReactElement | null {
  const { view, selected, tileChoosing, camera, room, onChooseHex } = props;
  if (room === null) {
    return null;
  }
  const scene = scenePlaceOf(FOG_HEXES, CAMERA_TILT, camera.camera, room);
  const { width, height, offset } = room;
  function bringIntoView(at: HexKey): void {
    if (document.activeElement?.matches(KEYBOARD_FOCUS) !== true) {
      return;
    }
    const { x, y, hexRadius } = tilePlaceOf(scene, CAMERA_TILT, at);
    camera.bringIntoView(
      { x: x - offset.x, y: y - offset.y },
      { x: width / 2 - hexRadius, y: height / 2 - hexRadius },
    );
  }
  return (
    <TileButtons
      view={view}
      selected={selected}
      tileChoosing={{
        ...tileChoosing,
        pick: camera.unlessDragged(tileChoosing.pick),
        take: () => {
          camera.unlessDragged(tileChoosing.take)(undefined);
        },
      }}
      placeOf={(at) => tilePlaceOf(scene, CAMERA_TILT, at)}
      onFocusTile={bringIntoView}
      onChooseHex={onChooseHex}
    />
  );
}
