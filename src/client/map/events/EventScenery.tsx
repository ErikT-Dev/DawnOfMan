import type { ReactElement } from "react";
import type { EventSpot } from "../../../shared/EventSpot";
import type { HexKey } from "../../../shared/HexKey";
import type { MapPaintings } from "../paintings/MapPaintings";
import type { EventRoom } from "./EventRoom";
import { EventPainting } from "./EventPainting";
import { eventLayersOf } from "./eventLayersOf";

type Props = {
  readonly at: HexKey;
  readonly spot: EventSpot;
  readonly room: EventRoom;
  readonly isSettled: boolean;
  readonly isSelected: boolean;
  readonly paintings: MapPaintings | null;
};

export function EventScenery({ paintings, ...event }: Props): ReactElement {
  return (
    <>
      {eventLayersOf(event).map(({ layerOrder, ...part }) => (
        <EventPainting
          key={part.painting}
          at={event.at}
          part={part}
          paintings={paintings}
          layerOrder={layerOrder}
        />
      ))}
    </>
  );
}
