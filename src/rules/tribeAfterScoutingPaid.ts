import type { HexKey } from "../shared/HexKey";
import { gainCraft } from "./gainCraft";
import { gainWhatFits } from "./gainWhatFits";
import { SCOUT_CRAFT } from "./SCOUT_CRAFT";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function tribeAfterScoutingPaid(tribe: Tribe, scoutAt: HexKey): Tribe {
  const scoutingGains = techEffectsOf(tribe).flatMap((effect) =>
    effect.kind === "action_bonus" && effect.action === "Scouting" ? [effect.gain] : [],
  );
  const scouted = gainCraft(
    {
      ...tribe,
      units: tribe.units.map((unit) =>
        unit.at === scoutAt ? { ...unit, movesUsed: unit.movesUsed + 1 } : unit,
      ),
    },
    SCOUT_CRAFT,
  );
  return gainWhatFits(scouted, scoutingGains);
}
