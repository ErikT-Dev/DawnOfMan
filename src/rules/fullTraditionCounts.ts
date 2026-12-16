import type { Tradition } from "../shared/Tradition";
import type { TraditionCounts } from "../shared/TraditionCounts";

export function fullTraditionCounts(traditions: Readonly<Partial<Record<Tradition, number>>>): TraditionCounts {
  return {
    "Choose home terrain": traditions["Choose home terrain"] ?? 0,
    "Better storage": traditions["Better storage"] ?? 0,
    "More resources": traditions["More resources"] ?? 0,
    "Healthier life": traditions["Healthier life"] ?? 0,
    "Trade range": traditions["Trade range"] ?? 0,
    "Free exhaustion": traditions["Free exhaustion"] ?? 0,
    "Free recovery": traditions["Free recovery"] ?? 0,
  };
}
