import { DOMESTICATIONS } from "../shared/DOMESTICATIONS";
import type { Tribe } from "./Tribe";

export function hasBothDomestications(tribe: Pick<Tribe, "domesticated">): boolean {
  return DOMESTICATIONS.every((kind) => tribe.domesticated.some((domesticated) => domesticated.kind === kind));
}
