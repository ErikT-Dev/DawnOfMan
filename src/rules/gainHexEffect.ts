import type { HexEffectName } from "../shared/HexEffectName";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { Result } from "../shared/Result";
import { gainFood } from "./gainFood";
import { gainHealth } from "./gainHealth";
import { gainResource } from "./gainResource";
import type { Tribe } from "./Tribe";

function withPointsForIdeasReceived(before: Tribe, after: Tribe): Tribe {
  const ideasReceived = Math.max(0, after.resources.Idea - before.resources.Idea);
  return { ...after, victoryPoints: after.victoryPoints + ideasReceived };
}

function resourcesGained(
  tribe: Tribe,
  resource: Resource,
  amount: number,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  const gained = Array.from({ length: amount }).reduce<Result<Tribe, ReasonCode>>(
    (result) => (result.ok ? gainResource(result.value, resource, makeRoom) : result),
    { ok: true, value: tribe },
  );
  return gained.ok ? { ok: true, value: withPointsForIdeasReceived(tribe, gained.value) } : gained;
}

export function gainHexEffect(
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

