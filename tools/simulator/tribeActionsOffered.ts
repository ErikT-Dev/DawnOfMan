import { techChoiceOptionsOf } from "../../src/rules/techChoiceOptionsOf.ts";
import { techsLeftOn } from "../../src/rules/techsLeftOn.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Resource } from "../../src/shared/Resource.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";
import { abilityIntentsOf } from "./abilityIntentsOf.ts";
import type { OfferedAction } from "./OfferedAction.ts";

function discoverIntentsOf(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  return tribe.cards.flatMap(techsLeftOn).flatMap((tech) => {
    const discovering = { type: "discover", techs: [tech.name] } as const;
    const options = techChoiceOptionsOf(tech, view.gatheringOptions);
    return options.length === 0
      ? [discovering]
      : options.map((option) => ({ ...discovering, choices: { [tech.name]: option } }));
  });
}

function hexActionsOffered(view: PlayerView): ReadonlyArray<OfferedAction> {
  const { exhaust, recover } = view.own.actionChecks;
  const checks = { exhaust, recover };
  return (["exhaust", "recover"] as const).map((type) => ({
    name: type,
    check: checks[type],
    intents: view.hexes.map(({ at }) => ({ type, at })),
  }));
}

function cardActionsOffered(view: PlayerView, tribe: TribeView): ReadonlyArray<OfferedAction> {
  const { takeCards, stealCards, discover, master, abilities } = view.own.actionChecks;
  return [
    ...takeCards.map(({ card, check }) => ({
      name: `take_card ${String(card)}`,
      check,
      intents: [{ type: "take_card", card } as const],
    })),
    ...stealCards.map(({ card, check }) => ({
      name: `steal_card ${String(card)}`,
      check,
      intents: [{ type: "steal_card", card } as const],
    })),
    { name: "discover", check: discover, intents: discoverIntentsOf(view, tribe) },
    {
      name: "master",
      check: master,
      intents: tribe.masterTargets.map((target) => ({ type: "master", target }) as const),
    },
    ...abilities.map((ability) => ({
      name: `${ability.kind} ${ability.tech}`,
      check: ability.check,
      intents: abilityIntentsOf(view, tribe, ability),
    })),
  ];
}

function traditionActionsOffered(view: PlayerView, tribe: TribeView): ReadonlyArray<OfferedAction> {
  const { traditions, spiritGuidances } = view.own.actionChecks;
  return [
    ...traditions.map(({ tradition, check }) => {
      const adopting = { type: "adopt_tradition", tradition } as const;
      return {
        name: `adopt_tradition ${tradition}`,
        check,
        intents: [adopting, ...tribe.units.map(({ at }) => ({ ...adopting, at }))],
      };
    }),
    ...spiritGuidances.map(({ number, check }) => ({
      name: `receive_spirit_guidance ${String(number)}`,
      check,
      intents: [{ type: "receive_spirit_guidance", number } as const],
    })),
  ];
}

function subsetsOf(
  resources: ReadonlyArray<Resource>,
  size: number,
): ReadonlyArray<ReadonlyArray<Resource>> {
  return resources
    .reduce<ReadonlyArray<ReadonlyArray<Resource>>>(
      (subsets, resource) => [...subsets, ...subsets.map((subset) => [...subset, resource])],
      [[]],
    )
    .filter(({ length }) => length === size);
}

function boardActionsOffered(view: PlayerView, tribe: TribeView): ReadonlyArray<OfferedAction> {
  const { endTurn, undo, influenceToCraft, experienceBoxes, clearMarks, trades } =
    view.own.actionChecks;
  return [
    { name: "end_turn", check: endTurn, intents: [{ type: "end_turn" }] },
    { name: "undo", check: undo, intents: [{ type: "undo" }] },
    {
      name: "influence_to_craft",
      check: influenceToCraft,
      intents: [{ type: "influence_to_craft" }],
    },
    { name: "clear_marks", check: clearMarks, intents: [{ type: "clear_marks" }] },
    ...experienceBoxes.map(({ box, check }) => ({
      name: `spend_experience ${String(box)}`,
      check,
      intents: [{ type: "spend_experience", box } as const],
    })),
    ...trades.flatMap(({ with: partner, checksByResourcesTaken }) =>
      checksByResourcesTaken.map((check, count) => ({
        name: `trade with seat ${String(partner)} taking ${String(count)} resources`,
        check,
        intents: subsetsOf(tribe.tradeResources, count).map(
          (resources) => ({ type: "trade", with: partner, gain: "Food", resources }) as const,
        ),
      })),
    ),
  ];
}

export function tribeActionsOffered(view: PlayerView): ReadonlyArray<OfferedAction> {
  const tribe = view.tribes.find(({ seat }) => seat === view.seat);
  return tribe === undefined
    ? []
    : [
        ...hexActionsOffered(view),
        ...cardActionsOffered(view, tribe),
        ...traditionActionsOffered(view, tribe),
        ...boardActionsOffered(view, tribe),
      ];
}
