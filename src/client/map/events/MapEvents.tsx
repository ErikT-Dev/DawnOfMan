import type { ReactElement } from "react";
import type { PlayerView } from "../../../shared/PlayerView";
import { settlementOnHex } from "../../settlementOnHex";
import type { MapPaintings } from "../paintings/MapPaintings";
import { eventRoomOf } from "./eventRoomOf";
import { EventScenery } from "./EventScenery";

type Props = {
  readonly view: PlayerView;
  readonly paintings: MapPaintings | null;
};

export function MapEvents({ view, paintings }: Props): ReactElement {
  return (
    <>
      {view.hexes.map((hex) =>
        hex.kind !== "face_up" || hex.eventSpot === null ? null : (
          <EventScenery
            key={hex.at}
            at={hex.at}
            spot={hex.eventSpot}
            room={eventRoomOf(view, hex.at)}
            isSettled={settlementOnHex(view, hex.at) !== null}
            paintings={paintings}
          />
        ),
      )}
    </>
  );
}
