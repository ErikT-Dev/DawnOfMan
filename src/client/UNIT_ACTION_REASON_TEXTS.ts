import type { UnitActionCheck } from "../shared/UnitActionCheck";
import type { ReasonTexts } from "./ReasonTexts";

const SETTLING: ReasonTexts = {
  cannot_build_here: "This tile is exhausted or too close to another settlement.",
  no_target: "Needs another Human next to this one that can help.",
};

export const UNIT_ACTION_REASON_TEXTS: Readonly<Record<UnitActionCheck["action"], ReasonTexts>> = {
  move: { no_target: "There is no tile to move to." },
  scout: { no_target: "There is no tile to scout next to this unit." },
  forage: { cannot_forage: "This tile cannot be foraged." },
  hunt: { cannot_hunt: "A Human cannot hunt from age 2 on." },
  attack: {
    strength_too_low: "The enemy is too strong for this unit.",
    cannot_enter: "This unit cannot enter the enemy's tile.",
    invalid_choice: "The enemy is in a settlement, which has its own buttons.",
    no_target: "There is no enemy unit next to this one.",
  },
  attack_settlement: {
    strength_too_low: "The settlement is too strong for this unit.",
    cannot_enter: "This unit cannot enter the settlement's tile.",
    no_target: "This unit cannot attack a settlement from here.",
  },
  create: {
    unit_limit: "Your tribe has as many Humans as it can have.",
    no_target: "Needs a second Human next to this one and a free tile beside them.",
  },
  train: { unit_limit: "Your tribe can have no more trained units now." },
  build: SETTLING,
  upgrade: {
    ...SETTLING,
    cannot_build_here: "There is nothing of yours to upgrade on this tile.",
  },
  rebuild: SETTLING,
  domesticate: {
    limit_reached: "Your tribe has domesticated both animals and grains.",
    no_target: "There is no tile with animals or grains within reach.",
  },
};
