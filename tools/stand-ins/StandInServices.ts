import type { StandInEmail } from "./StandInEmail.ts";

export type StandInServices = {
  readonly settings: Readonly<Record<string, string>>;
  readonly takeEmails: () => ReadonlyArray<StandInEmail>;
  readonly close: () => Promise<void>;
};
