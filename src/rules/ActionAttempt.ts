import type { HexEffect } from "../shared/HexEffect";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";

export type ActionAttempt = {
  readonly result: Result<unknown, ReasonCode>;
  readonly price: HexEffect;
};
