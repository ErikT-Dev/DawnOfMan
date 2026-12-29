import type { MapArt } from "./MapArt";
import { memo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import type { PlayerView } from "../../shared/PlayerView";
import { settlementOnHex } from "../settlementOnHex";
import type { TileChoosing } from "../TileChoosing";
import { Fog } from "./Fog";
import { FoundTiles } from "./FoundTiles";
import type { HexBoard } from "./HexBoard";
import { HexTile } from "./HexTile";
import type { MapModel } from "./MapModel";
import type { MapModels } from "./MapModels";
import { landPaintingAt } from "./paintings/landPaintingAt";
import { MapPieces } from "./MapPieces";
import { MapScenery } from "./MapScenery";
import { TileGlow } from "./TileGlow";
import { tileModelNameOf } from "./tileModelNameOf";
import { UndiscoveredTile } from "./UndiscoveredTile";

type Props = MapArt & {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly pointed: HexKey | null;
  readonly foundTiles: ReadonlyArray<HexKey> | null;
  readonly boards: ReadonlyArray<HexBoard>;
  readonly tileChoosing: TileChoosing;
  readonly onChoose: (at: HexKey) => void;
};

function tileModelOf(models: MapModels | null, hex: HexView): MapModel | null {
  return models === null ? null : (models[tileModelNameOf(hex)] ?? null);
}

function WholeMapScene(props: Props): ReactElement {
  const { view, selected, pointed, foundTiles, boards, models, paintings } = props;
  const { tileChoosing, onChoose } = props;
  const { choice, picked } = tileChoosing;
  const choosable = choice?.tiles ?? [];
  function hasEdge(at: HexKey): boolean {
    return settlementOnHex(view, at) !== null || foundTiles?.includes(at) === true;
  }
  return (
    <>
      <MapScenery view={view} paintings={paintings} />
      {view.hexes.map((hex) =>
        hex.kind === "face_up" ? (
          <HexTile
            key={hex.at}
            hex={hex}
            model={tileModelOf(models, hex)}
            painting={landPaintingAt(paintings, view, hex)}
            paintings={paintings}
            board={boards.find((board) => board.at === hex.at) ?? null}
            settled={settlementOnHex(view, hex.at)}
            isSelected={hex.at === selected}
            onChoose={onChoose}
          />
        ) : (
          <UndiscoveredTile key={hex.at} at={hex.at} onChoose={onChoose} />
        ),
      )}
      <Fog hexes={view.hexes} />
      {choosable.map(({ at, tone }) => (
        <TileGlow
          key={at}
          at={at}
          tone={tone}
          isInsideEdge={hasEdge(at)}
          isPicked={at === picked?.at}
        />
      ))}
      {pointed === null ? null : (
        <TileGlow at={pointed} tone="pale" isInsideEdge={hasEdge(pointed)} isPicked />
      )}
      <MapPieces view={view} models={models} paintings={paintings} onChoose={onChoose} />
      <FoundTiles hexes={view.hexes} found={foundTiles} choosable={choosable.map(({ at }) => at)} />
    </>
  );
}

export const MapScene = memo(WholeMapScene);
