import type { DriverSession } from "./DriverSession.ts";

export type ScenarioDriver = {
  readonly name: string;
  readonly givenFields: ReadonlySet<string>;
  readonly steps: ReadonlySet<string>;
  readonly thenFields: ReadonlySet<string>;
  readonly nestedFields?: ReadonlyMap<string, ReadonlySet<string>>;
  readonly unhandledGivenValues?: (
    given: Readonly<Record<string, unknown>>,
  ) => ReadonlyArray<string>;
  readonly startSession: (
    given: Readonly<Record<string, unknown>>,
  ) => DriverSession | Promise<DriverSession>;
};
