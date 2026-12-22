import { act } from "@testing-library/react";
import type { PlayerView } from "../../shared/PlayerView";
import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import type { FakeGameRooms } from "./FakeGameRooms";

export function deliverView(rooms: FakeGameRooms, view: PlayerView): void {
  act(() => {
    rooms.room.open();
    rooms.room.deliver({ type: "view", protocolVersion: PROTOCOL_VERSION, serverTime: 0, view });
  });
}
