import * as v from "valibot";
import { RemoteGameHost } from "../../hosts/RemoteGameHost";
import { FakeRoomConnections } from "../../hosts/testing/FakeRoomConnections";
import { ACTION_ID_SCHEMA } from "../../shared/ACTION_ID_SCHEMA";
import type { GameScreenParts } from "../GameScreenParts";
import { StubGameMap } from "./StubGameMap";

export class FakeGameRooms {
  readonly room = new FakeRoomConnections();
  readonly openedRoomCodes: Array<string> = [];
  private actionCount = 0;
  private isFindPanelClosed = false;

  readonly parts: GameScreenParts = {
    openGameHost: (roomCode, token) => {
      this.openedRoomCodes.push(roomCode);
      return new RemoteGameHost({
        roomUrl: `ws://dawn.test/api/rooms/${roomCode}/connect`,
        token,
        openSocket: this.room.openSocket,
        scheduleRetry: this.room.scheduleRetry,
        newActionId: () => {
          this.actionCount += 1;
          return v.parse(ACTION_ID_SCHEMA, `action-${this.actionCount}`);
        },
      });
    },
    GameMap: StubGameMap,
    findPanelMemory: {
      isClosed: () => this.isFindPanelClosed,
      keepClosed: (isClosed) => {
        this.isFindPanelClosed = isClosed;
      },
    },
  };
}
