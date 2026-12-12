export type RoomSocket = {
  readonly send: (text: string) => void;
  readonly close: () => void;
};
