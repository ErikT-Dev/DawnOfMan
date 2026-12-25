import type { PlayedSiteScenario } from "./PlayedSiteScenario.ts";
import type { SiteScenario } from "./SiteScenario.ts";
import { startSiteSession } from "./startSiteSession.ts";

export async function playSiteScenario({
  given,
  when,
  then,
}: SiteScenario): Promise<PlayedSiteScenario> {
  try {
    const session = await startSiteSession(given);
    for (const step of when) {
      await session.runStep(step);
    }
    const answers = await Promise.all(
      Object.entries(then).map(async ([field, expected]): Promise<[string, unknown]> => [
        field,
        await session.readThen(field, expected),
      ]),
    );
    return {
      kind: "finished",
      answers: Object.fromEntries(answers),
      problems: [...(session.problems?.() ?? [])],
    };
  } catch (error) {
    return { kind: "stopped", message: error instanceof Error ? error.message : String(error) };
  }
}
