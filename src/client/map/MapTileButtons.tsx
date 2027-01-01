import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { TileButtons } from "../TileButtons";
import type { TileChoosing } from "../TileChoosing";
import type { TilesInView } from "../TilesInView";
import type { UnitMapActions } from "../UnitMapActions";
import { useScreenScale } from "../useScreenScale";
import { CAMERA_TILT } from "./CAMERA_TILT";
import { FOG_HEXES } from "./FOG_HEXES";
import type { MapCameraControl } from "./MapCameraControl";
import type { MapRoom } from "./MapRoom";
import { scenePlaceOf } from "./scenePlaceOf";
import { TILE_HALF_SIZE } from "./TILE_HALF_SIZE";
import { tilePlaceOf } from "./tilePlaceOf";
import { useTilesInView } from "./useTilesInView";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly tilesInView: TilesInView | null;
  readonly tileChoosing: TileChoosing;
  readonly mapActions: Pick<UnitMapActions, "buttons" | "take">;
  readonly camera: MapCameraControl;
  readonly room: MapRoom | null;
  readonly onChooseHex: (at: HexKey) => void;
};

const KEYBOARD_FOCUS = ":focus-visible";

export function MapTileButtons(props: Props): ReactElement | null {
  const { view, selected, tileChoosing, mapActions, camera, room, onChooseHex } = props;
  const screenScale = useScreenScale();
  const scene = room === null ? null : scenePlaceOf(FOG_HEXES, CAMERA_TILT, camera.camera, room);
  useTilesInView({
    inView: props.tilesInView,
    room,
    screenScale,
    camera,
    scene,
  });
  if (room === null || scene === null) {
    return null;
  }
  const placeOf = tilePlaceOf.bind(null, scene, CAMERA_TILT);
  const { width, height, offset } = room;
  function bringIntoView(at: HexKey): void {
    if (document.activeElement?.matches(KEYBOARD_FOCUS) !== true) {
      return;
    }
    const { x, y, hexRadius } = placeOf(at);
    camera.bringIntoView(
      { x: x - offset.x, y: y - offset.y },
      {
        x: width / 2 - hexRadius * TILE_HALF_SIZE.x,
        y: height / 2 - hexRadius * TILE_HALF_SIZE.y,
      },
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
      mapActions={{
        buttons: mapActions.buttons,
        take: camera.unlessDragged(mapActions.take),
      }}
      placeOf={placeOf}
      onFocusTile={bringIntoView}
      onChooseHex={onChooseHex}
    />
  );
}
