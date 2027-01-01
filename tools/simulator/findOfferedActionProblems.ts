import { actionChecksOf } from "../../src/rules/actionChecksOf.ts";
import { apply } from "../../src/rules/apply.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { hexDistance } from "../../src/rules/hexDistance.ts";
import { isOutOfTime } from "../../src/rules/isOutOfTime.ts";
import type { MapHex } from "../../src/rules/MapHex.ts";
import { namedTechEffectsOf } from "../../src/rules/namedTechEffectsOf.ts";
import { tileChoicesOf } from "../../src/rules/tileChoicesOf.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";
import { NO_OWN_VIEW } from "../../src/shared/NO_OWN_VIEW.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { UnitChecks } from "../../src/shared/UnitChecks.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { isSameData } from "./isSameData.ts";
import type { OfferedAction } from "./OfferedAction.ts";
import { tribeActionsOffered } from "./tribeActionsOffered.ts";
import { unitActionsOffered } from "./unitActionsOffered.ts";

const ID = "offered-actions-are-legal";

type IsAccepted = (intent: GameIntent) => boolean;

function wronglyOffered(
  offered: ReadonlyArray<OfferedAction>,
  isAccepted: IsAccepted,
): ReadonlyArray<string> {
  return offered.flatMap(({ name, check, intents }) => {
    const isLegal = intents.some(isAccepted);
    if (isLegal === (check.kind === "possible")) {
      return [];
    }
    return [
      `${name} is shown as ${JSON.stringify(check)}, but is ${isLegal ? "" : "not "}accepted`,
    ];
  });
}

function intentsOfUnit(view: PlayerView, unit: UnitChecks): ReadonlyArray<GameIntent> {
  const near = view.hexes.filter(({ at }) => hexDistance(at, unit.unit) <= 1);
  const others = view.tribes.filter(({ seat }) => seat !== view.seat);
  const abilities = view.tribes.find(({ seat }) => seat === view.seat)?.abilities ?? [];
  return [
    ...unitActionsOffered(view, unit.unit, unit.actions).flatMap(({ intents }) => intents),
    ...near.flatMap(({ at }) => [
      { type: "exhaust", at } as const,
      { type: "recover", at } as const,
    ]),
    ...others.map(({ seat }) => ({ type: "trade", with: seat, gain: "Food" }) as const),
    ...abilities.map(({ tech }) => ({ type: "use_ability", tech, unit: unit.unit }) as const),
  ];
}

function idleUnitsSaidToAct(view: PlayerView, isAccepted: IsAccepted): ReadonlyArray<string> {
  return view.own.actionChecks.units
    .filter((unit) => unit.canAct && !intentsOfUnit(view, unit).some(isAccepted))
    .map(({ unit }) => `the unit on ${unit} is said to be able to act, but no action is accepted`);
}

function withFaceDownHexesMoved(hexes: ReadonlyArray<MapHex>): ReadonlyArray<MapHex> {
  const faceDown = hexes.filter(({ isFaceUp }) => !isFaceUp);
  return hexes.map((hex) => {
    const other = faceDown[(faceDown.indexOf(hex) + 1) % faceDown.length];
    return hex.isFaceUp || other === undefined ? hex : { ...other, at: hex.at };
  });
}

function reasonsFromHiddenHexes(state: GameState, view: PlayerView): ReadonlyArray<string> {
  const moved = { ...state, hexes: withFaceDownHexesMoved(state.hexes) };
  const viewer = moved.tribes.find(({ seat }) => seat === view.seat);
  const discovered = view.hexes.filter(({ kind }) => kind === "face_up").map(({ at }) => at);
  const actionChecks =
    viewer === undefined
      ? NO_OWN_VIEW.actionChecks
      : actionChecksOf(
          moved,
          viewer,
          discovered,
          tileChoicesOf(moved, viewer, discovered),
          namedTechEffectsOf(viewer),
        );
  return isSameData(actionChecks, view.own.actionChecks)
    ? []
    : ["a reason depends on what lies under a face-down hex"];
}

export function findOfferedActionProblems(
  state: GameState,
  view: PlayerView,
  now: number,
): ReadonlyArray<InvariantFinding> {
  const by = view.seat;
  if (state.winners !== null || state.closedAt !== null || isOutOfTime(state, by, now)) {
    return [];
  }
  function isAccepted(intent: GameIntent): boolean {
    return apply(state, { ...intent, by, receivedAt: now }).ok;
  }
  const offered = [
    ...view.own.actionChecks.units.flatMap(({ unit, actions }) =>
      unitActionsOffered(view, unit, actions),
    ),
    ...tribeActionsOffered(view),
  ];
  return [
    ...wronglyOffered(offered, isAccepted),
    ...idleUnitsSaidToAct(view, isAccepted),
    ...reasonsFromHiddenHexes(state, view),
  ].map((problem) => ({ id: ID, problem: `seat ${String(by)}: ${problem}` }));
}
