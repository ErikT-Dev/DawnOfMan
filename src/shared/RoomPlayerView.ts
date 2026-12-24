import type { PlayerIcon } from "./PlayerIcon";

export type RoomPlayerView = {
  readonly chatId: number | null;
  readonly username: string;
  readonly icon: PlayerIcon;
  readonly isYou: boolean;
  readonly isOwner: boolean;
  readonly hasAccepted: boolean;
};
