import type { AbilityView } from "../shared/AbilityView";
import type { ConquestChoice } from "../shared/ConquestChoice";
import type { Domestication } from "../shared/Domestication";
import type { HexKey } from "../shared/HexKey";
import type { Resource } from "../shared/Resource";
import type { SettlementLevel } from "../shared/SettlementLevel";
import type { ForageOptions } from "./ForageOptions";

export type TileAction =
  | {
      readonly type: "attack";
      readonly unit: HexKey;
      readonly settlement: ConquestChoice | null;
      readonly options: ForageOptions;
    }
  | { readonly type: "create"; readonly unit: HexKey; readonly partner: HexKey | null }
  | { readonly type: "build" | "upgrade"; readonly unit: HexKey }
  | { readonly type: "rebuild"; readonly unit: HexKey; readonly level: SettlementLevel }
  | { readonly type: "domesticate"; readonly unit: HexKey; readonly kind: Domestication }
  | { readonly type: "exhaust" | "recover" | "home_terrain" }
  | {
      readonly type: "use_ability";
      readonly ability: Extract<AbilityView, { readonly kind: "tap" | "settlement_hex" }>;
      readonly makeRoom: Resource | null;
    };
