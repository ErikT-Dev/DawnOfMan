import type { EventCard } from "../shared/EventCard";
import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import { PLENTY_CHOICES } from "../shared/PLENTY_CHOICES";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { EVENT_EFFECTS } from "./EVENT_EFFECTS";
import { isEventSpotHex } from "./isEventSpotHex";
import { isPlentyChoiceHex } from "./isPlentyChoiceHex";
import type { MapHex } from "./MapHex";

const INVALID_CHOICE: Result<HexEffect, ReasonCode> = { ok: false, error: "invalid_choice" };

export function plentyGainOf(
  events: ReadonlyArray<EventCard>,
  hex: MapHex,
  choice: string | undefined,
): Result<HexEffect, ReasonCode> {
  if (isPlentyChoiceHex(events, hex)) {
    const chosen = PLENTY_CHOICES.find((option) => option === choice);
    return chosen === undefined
      ? INVALID_CHOICE
      : { ok: true, value: { [chosen]: EVENT_EFFECTS.plentyExtra } };
  }
  if (choice !== undefined) {
    return INVALID_CHOICE;
  }
  const forageGain = HEX_EFFECT_NAMES.find((name) => name === hex.forage);
  const isPlenty = isEventSpotHex(events, "Plenty", hex);
  return {
    ok: true,
    value: isPlenty && forageGain !== undefined ? { [forageGain]: EVENT_EFFECTS.plentyExtra } : {},
  };
}
