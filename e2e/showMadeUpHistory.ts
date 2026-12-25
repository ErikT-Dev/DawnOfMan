import type { Page } from "@playwright/test";
import * as v from "valibot";
import type { MatchHistoryView } from "../src/shared/MatchHistoryView";
import { PROTOCOL_VERSION } from "../src/shared/PROTOCOL_VERSION";
import { MADE_UP_RECORD } from "./MADE_UP_RECORD";

const MATCHES_ON_A_PAGE = 20;
const MS_PER_DAY = 86_400_000;
const INTENT_SCHEMA = v.looseObject({ type: v.string(), after: v.optional(v.unknown()) });

function madeUpHistory(isFirstPage: boolean): MatchHistoryView {
  const { players, endedAt, rounds } = MADE_UP_RECORD;
  const [first, second, third] = players;
  const shown = isFirstPage ? first : third;
  const owner = first?.player ?? null;
  if (first === undefined || owner === null || second === undefined || shown === undefined) {
    throw new Error("The made-up record needs three players.");
  }
  const count = isFirstPage ? MATCHES_ON_A_PAGE : 1;
  return {
    player: owner,
    entries: Array.from({ length: count }, (unused, index) => ({
      recordId: isFirstPage ? `made-up-${String(index)}` : "made-up-last",
      endedAt: endedAt - index * MS_PER_DAY,
      result: shown.result,
      place: shown.place,
      totalPoints: shown.totalPoints,
      winners: index === 0 ? [first, second] : [first],
      playerCount: players.length,
      rounds,
    })),
    moreAfter: isFirstPage ? { endedAt, recordId: "made-up-19" } : null,
  };
}

export async function showMadeUpHistory(page: Page): Promise<void> {
  await page.route("**/api/site", async (route) => {
    const intent = v.parse(INTENT_SCHEMA, route.request().postDataJSON());
    if (intent.type === "open_history") {
      await route.fulfill({
        json: {
          type: "match_history",
          protocolVersion: PROTOCOL_VERSION,
          history: madeUpHistory(intent.after === null),
        },
      });
    } else if (intent.type === "open_record") {
      await route.fulfill({
        json: { type: "match_record", protocolVersion: PROTOCOL_VERSION, record: MADE_UP_RECORD },
      });
    } else {
      await route.continue();
    }
  });
}
