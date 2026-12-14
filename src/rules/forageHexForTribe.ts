import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";
import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { Result } from "../shared/Result";
import type { Seat } from "../shared/Seat";
import { applyHealthAtZero } from "./applyHealthAtZero";
import { changeTribe } from "./changeTribe";
import { forageEffectOf } from "./forageEffectOf";
import { gainFood } from "./gainFood";
import { gainHealth } from "./gainHealth";
import { gainResource } from "./gainResource";
import type { GameState } from "./GameState";
import { loseHealth } from "./loseHealth";
import type { Tribe } from "./Tribe";

function heldAmount(tribe: Tribe, name: HexEffectName): number {
  switch (name) {
    case "Food":
      return tribe.food;
    case "Health":
      return tribe.health;
    case "Action":
      return tribe.action;
    case "Influence":
      return tribe.influence;
    case "Strength":
      return tribe.strength;
    case "Opportunity":
    case "Skill":
    case "Culture":
    case "Morale":
    case "Production":
    case "Idea":
    case "Birth":
      return tribe.resources[name];
  }
}

function paid(tribe: Tribe, name: HexEffectName, amount: number): Tribe {
  switch (name) {
    case "Food":
      return { ...tribe, food: tribe.food - amount };
    case "Health":
      return loseHealth(tribe, amount);
    case "Action":
      return { ...tribe, action: tribe.action - amount };
    case "Influence":
      return { ...tribe, influence: tribe.influence - amount };
    case "Strength":
      return { ...tribe, strength: tribe.strength - amount };
    case "Opportunity":
    case "Skill":
    case "Culture":
    case "Morale":
    case "Production":
    case "Idea":
    case "Birth":
      return { ...tribe, resources: { ...tribe.resources, [name]: tribe.resources[name] - amount } };
  }
}

function resourcesGained(
  tribe: Tribe,
  resource: Resource,
  amount: number,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  return Array.from({ length: amount }).reduce<Result<Tribe, ReasonCode>>(
    (result) => (result.ok ? gainResource(result.value, resource, makeRoom) : result),
    { ok: true, value: tribe },
  );
}

function gained(
  tribe: Tribe,
  name: HexEffectName,
  amount: number,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  switch (name) {
    case "Food":
      return { ok: true, value: gainFood(tribe, amount) };
    case "Health":
      return { ok: true, value: gainHealth(tribe, amount) };
    case "Action":
    case "Influence":
      return {
        ok: true,
        value: { ...tribe, upgrades: { ...tribe.upgrades, [name]: tribe.upgrades[name] + amount } },
      };
    case "Strength":
      return {
        ok: true,
        value: {
          ...tribe,
          strength: tribe.strength + amount,
          upgrades: { ...tribe.upgrades, Strength: tribe.upgrades.Strength + amount },
        },
      };
    case "Opportunity":
    case "Skill":
    case "Culture":
    case "Morale":
    case "Production":
    case "Idea":
    case "Birth":
      return resourcesGained(tribe, name, amount, makeRoom);
  }
}

function foragedTribe(
  tribe: Tribe,
  effect: HexEffect,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  const costs = HEX_EFFECT_NAMES.filter((name) => (effect[name] ?? 0) < 0);
  if (costs.some((name) => heldAmount(tribe, name) < -(effect[name] ?? 0))) {
    return { ok: false, error: "cannot_pay" };
  }
  const paidTribe = costs.reduce(
    (paying, name) => paid(paying, name, -(effect[name] ?? 0)),
    tribe,
  );
  return HEX_EFFECT_NAMES.filter((name) => (effect[name] ?? 0) > 0).reduce<
    Result<Tribe, ReasonCode>
  >(
    (result, name) => (result.ok ? gained(result.value, name, effect[name] ?? 0, makeRoom) : result),
    { ok: true, value: paidTribe },
  );
}

export function forageHexForTribe(
  state: GameState,
  seat: Seat,
  at: HexKey,
  makeRoom: Resource | undefined,
): Result<GameState, ReasonCode> {
  const hex = state.hexes.find((candidate) => candidate.at === at);
  if (hex === undefined || hex.forage === "None" || hex.exhaustedBy !== null || hex.isRecovered) {
    return { ok: false, error: "cannot_forage" };
  }
  const foraged = changeTribe(state, seat, (tribe) =>
    foragedTribe(tribe, forageEffectOf(tribe, hex), makeRoom),
  );
  return foraged.ok ? { ok: true, value: applyHealthAtZero(foraged.value, seat) } : foraged;
}
