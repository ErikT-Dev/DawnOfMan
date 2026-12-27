import { act, render } from "@testing-library/react";
import type { ServerMessage } from "../../shared/ServerMessage";
import { GameStore } from "../GameStore";
import { RoomChat } from "../RoomChat";
import { chatPlayersNamed } from "./chatPlayersNamed";
import { FakeGameRooms } from "./FakeGameRooms";
import { ANN_TOKEN } from "./FakeSite";

type OpenedChat = {
  readonly rooms: FakeGameRooms;
  readonly store: GameStore;
  readonly deliver: (message: ServerMessage) => void;
};

export function openRoomChat(names: ReadonlyArray<string> = ["Ann", "Bob"]): OpenedChat {
  const rooms = new FakeGameRooms();
  const store = new GameStore(rooms.parts.openGameHost("ABCDEF", ANN_TOKEN));
  rooms.room.open();
  render(
    <RoomChat
      chat={store.chat}
      players={chatPlayersNamed(names)}
      surface="slate"
      closeButton={null}
    />,
  );
  return {
    rooms,
    store,
    deliver: (message) => {
      act(() => {
        rooms.room.deliver(message);
      });
    },
  };
}
