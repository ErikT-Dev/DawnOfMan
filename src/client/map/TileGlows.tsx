import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import type { TileChoosing } from "../TileChoosing";
import { edgesOnTile } from "./edgesOnTile";
import { TILE_GLOW_RENDER_ORDER } from "./TILE_GLOW_RENDER_ORDER";
import { TileGlow } from "./TileGlow";
import { tileGlowsOf } from "./tileGlowsOf";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly pointed: HexKey | null;
  readonly foundTiles: ReadonlyArray<HexKey> | null;
  readonly tileChoosing: TileChoosing;
};

export function TileGlows(props: Props): ReactElement {
  const { view, selected, pointed, foundTiles, tileChoosing } = props;
  return (
    <>
      {tileGlowsOf({ selected, pointed, tileChoosing }).map(({ at, look }) => (
        <TileGlow
          key={at}
          at={at}
          look={look}
          edgesOutside={edgesOnTile(view, at, foundTiles)}
          layerOrder={TILE_GLOW_RENDER_ORDER}
        />
      ))}
    </>
  );
}
