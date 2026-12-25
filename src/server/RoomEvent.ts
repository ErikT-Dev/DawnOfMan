export type RoomEvent = {
  readonly newcomer?: WebSocket;
  readonly closing?: WebSocket;
  readonly isExpiryDue?: boolean;
};
