export type StandInServices = {
  readonly settings: Readonly<Record<string, string>>;
  readonly close: () => Promise<void>;
};
