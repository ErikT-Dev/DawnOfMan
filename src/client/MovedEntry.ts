export type MovedEntry = {
  readonly id: number;
  readonly step: "moving" | "to_send" | "sent";
  readonly order: ReadonlyArray<number>;
};
