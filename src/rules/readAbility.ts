import type { HexEffect } from "../shared/HexEffect";
import { readGains } from "./readGains";
import type { TechEffect } from "./TechEffect";

function signedPart(effect: HexEffect, isCost: boolean): HexEffect {
  return Object.fromEntries(
    Object.entries(effect).filter(([, amount]) => (isCost ? amount < 0 : amount > 0)),
  );
}

export function readAbility(
  body: string,
  limit: string,
  needsSettlement: boolean,
): ReadonlyArray<TechEffect> | undefined {
  const options = body.split(" or ").map(readGains);
  const [first] = options;
  if (first === undefined || options.some((option) => option === undefined)) {
    return undefined;
  }
  const gains = options.flatMap((option) => (option === undefined ? [] : [signedPart(option, false)]));
  return [
    {
      kind: "ability",
      cost: signedPart(first, true),
      gains,
      limit: Number(limit),
      needsSettlement,
    },
  ];
}
