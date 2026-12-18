import type { SpiritGuidance } from "./SpiritGuidance";

export type ReceiveSpiritGuidanceIntent = {
  readonly type: "receive_spirit_guidance";
  readonly number: SpiritGuidance;
};
