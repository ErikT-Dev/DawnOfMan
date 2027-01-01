import { act } from "@testing-library/react";
import type { PlayerView } from "../../shared/PlayerView";
import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import type { FakeGameRooms } from "./FakeGameRooms";
import { withOwnPieces } from "./withOwnPieces";

export function deliverView(rooms: FakeGameRooms, view: PlayerView, serverTime = 0): void {
  act(() => {
    rooms.room.open();
    rooms.room.deliver({
      type: "view",
      protocolVersion: PROTOCOL_VERSION,
      serverTime,
      view: withOwnPieces(view),
    });
  });
}
