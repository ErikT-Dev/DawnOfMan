import type { HexKey } from "../../../shared/HexKey";
import { readHexKey } from "../../readHexKey";
import { stableHashOf } from "../stableHashOf";
import type { EventVersions } from "./EventVersions";

const NEIGHBOUR_GROUPS = 3;

function neighbourGroupOf(at: HexKey): number {
  const [q, r] = readHexKey(at);
  return (((q - r) % NEIGHBOUR_GROUPS) + NEIGHBOUR_GROUPS) % NEIGHBOUR_GROUPS;
}

export function eventVersionAt<Item>(at: HexKey, versions: EventVersions<Item>): Item {
  const half = stableHashOf(at) % (versions.length / NEIGHBOUR_GROUPS);
  return versions[neighbourGroupOf(at) + NEIGHBOUR_GROUPS * half] ?? versions[0];
}
