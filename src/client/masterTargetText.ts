import type { MasterTarget } from "../shared/MasterTarget";

export function masterTargetText(target: MasterTarget): string {
  switch (target.kind) {
    case "tech":
      return `Master ${target.tech}`;
    case "card":
      return `Master card ${String(target.card)}`;
    case "age":
      return `Master age ${String(target.age)}`;
  }
}
