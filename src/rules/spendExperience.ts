import { EXPERIENCE_BOXES } from "../shared/EXPERIENCE_BOXES";
import type { ExperienceBox } from "../shared/ExperienceBox";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import { gainResource } from "./gainResource";
import type { GameState } from "./GameState";
import type { SpendExperienceAction } from "./SpendExperienceAction";
import type { Tribe } from "./Tribe";

function boxGain(
  tribe: Tribe,
  box: ExperienceBox,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  switch (box) {
    case 1:
      return gainResource(tribe, "Morale", makeRoom);
    case 3:
      return gainResource(tribe, "Production", makeRoom);
    case 5:
      return { ok: true, value: { ...tribe, strength: tribe.strength + 1 } };
    case 10:
      return {
        ok: true,
        value: {
          ...tribe,
          boxTenUses: tribe.boxTenUses + 1,
          victoryPoints: tribe.victoryPoints + 1,
        },
      };
  }
}

function spentTribe(tribe: Tribe, action: SpendExperienceAction): Result<Tribe, ReasonCode> {
  if (tribe.markedBoxes.includes(action.box)) {
    return { ok: false, error: "box_marked" };
  }
  if (tribe.experience < action.box) {
    return { ok: false, error: "cannot_pay" };
  }
  const markedBoxes = EXPERIENCE_BOXES.filter(
    (box) => box === action.box || tribe.markedBoxes.includes(box),
  );
  return boxGain(
    { ...tribe, experience: tribe.experience - action.box, markedBoxes },
    action.box,
    action.makeRoom,
  );
}

export function spendExperience(
  state: GameState,
  action: SpendExperienceAction,
): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, (tribe) => spentTribe(tribe, action));
}
