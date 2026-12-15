import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffectName } from "../shared/HexEffectName";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { Result } from "../shared/Result";
import { gainHexEffect } from "./gainHexEffect";
import { techEffectsInEffectOf } from "./techEffectsInEffectOf";
import type { Tribe } from "./Tribe";

const RECEIVING_BONUS = /^When you receive a discovery card \+(\d+) (\w+)$/u;

type ReceivingBonus = { readonly name: HexEffectName; readonly amount: number };

function receivingBonusOf(effect: string): ReadonlyArray<ReceivingBonus> {
  const [, amount, gain] = RECEIVING_BONUS.exec(effect) ?? [];
  const name = HEX_EFFECT_NAMES.find((candidate) => candidate === gain);
  return name === undefined || amount === undefined ? [] : [{ name, amount: Number(amount) }];
}

export function receiveDiscoveryCard(
  tribe: Tribe,
  card: number,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  const bonuses = techEffectsInEffectOf(tribe).flatMap(receivingBonusOf);
  const holding = { ...tribe, cards: [...tribe.cards, { card, discovered: [], mastered: [], chosen: {} }] };
  return bonuses.reduce<Result<Tribe, ReasonCode>>(
    (result, { name, amount }) =>
      result.ok ? gainHexEffect(result.value, name, amount, makeRoom) : result,
    { ok: true, value: holding },
  );
}
