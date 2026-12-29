import { memo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { settlementOnHex } from "../settlementOnHex";
import type { TileChoosing } from "../TileChoosing";
import { MapEvents } from "./events/MapEvents";
import { Fog } from "./Fog";
import { FoundTiles } from "./FoundTiles";
import type { HexBoard } from "./HexBoard";
import { HexTile } from "./HexTile";
import { landPaintingAt } from "./paintings/landPaintingAt";
import type { MapPaintings } from "./paintings/MapPaintings";
import { MapPieces } from "./MapPieces";
import { MapScenery } from "./MapScenery";
import { TileGlows } from "./TileGlows";
import { UndiscoveredTile } from "./UndiscoveredTile";

type Props = {
  readonly paintings: MapPaintings | null;
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly pointed: HexKey | null;
  readonly foundTiles: ReadonlyArray<HexKey> | null;
  readonly boards: ReadonlyArray<HexBoard>;
  readonly tileChoosing: TileChoosing;
  readonly onChoose: (at: HexKey) => void;
};

function WholeMapScene(props: Props): ReactElement {
  const { view, selected, pointed, foundTiles, boards, paintings } = props;
  const { tileChoosing, onChoose } = props;
  const choosable = tileChoosing.choice?.tiles ?? [];
  return (
    <>
      <MapScenery view={view} paintings={paintings} />
      {view.hexes.map((hex) =>
        hex.kind === "face_up" ? (
          <HexTile
            key={hex.at}
            hex={hex}
            painting={landPaintingAt(paintings, view, hex)}
            paintings={paintings}
            board={boards.find((board) => board.at === hex.at) ?? null}
            settled={settlementOnHex(view, hex.at)}
            onChoose={onChoose}
          />
        ) : (
          <UndiscoveredTile key={hex.at} at={hex.at} onChoose={onChoose} />
        ),
      )}
      <MapEvents view={view} paintings={paintings} />
      <Fog hexes={view.hexes} />
      <TileGlows
        view={view}
        selected={selected}
        pointed={pointed}
        foundTiles={foundTiles}
        tileChoosing={tileChoosing}
      />
      <MapPieces view={view} paintings={paintings} onChoose={onChoose} />
      <FoundTiles
        hexes={view.hexes}
        found={foundTiles}
        choosable={choosable.map(({ at }) => at)}
        paintings={paintings}
      />
    </>
  );
}

export const MapScene = memo(WholeMapScene);
