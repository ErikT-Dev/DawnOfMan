import type { ScreenOffset } from "../ScreenOffset";
import { turnOf } from "./turnOf";

type Places = ReadonlyArray<ScreenOffset>;

function withoutDents(kept: Places, next: ScreenOffset): Places {
  const from = kept.at(-2);
  const over = kept.at(-1);
  if (from === undefined || over === undefined || turnOf(from, over, next) > 0) {
    return kept;
  }
  return withoutDents(kept.slice(0, -1), next);
}

function halfHullOf(places: Places): Places {
  return places
    .reduce<Places>((kept, next) => [...withoutDents(kept, next), next], [])
    .slice(0, -1);
}

export function hullOf(places: Places): Places {
  const sorted = [...places].sort((one, other) => one.x - other.x || one.y - other.y);
  return [...halfHullOf(sorted), ...halfHullOf([...sorted].reverse())];
}
