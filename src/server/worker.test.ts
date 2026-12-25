import { env, exports } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";

const ANN = v.parse(ACCOUNT_ID_SCHEMA, "ann");
const BOB = v.parse(ACCOUNT_ID_SCHEMA, "bob");

async function requestReplay(room: string, authorization?: string): Promise<Response> {
  return exports.default.fetch(`https://dawn-of-man.test/site/rooms/${room}/replay`, {
    headers: authorization === undefined ? {} : { Authorization: authorization },
  });
}

describe("worker", () => {
  it("answers a path that is neither a page nor a file with not found", async () => {
    const response = await exports.default.fetch("https://dawn-of-man.test/no-such-path");

    expect(response.status).toBe(404);
  });

  it("answers a replay request without the site's secret as an unknown address", async () => {
    await env.ROOMS.getByName("guarded").startMatch([ANN, BOB]);

    const withoutSecret = await requestReplay("guarded");
    const withWrongSecret = await requestReplay("guarded", "Bearer not-the-secret");

    expect(withoutSecret.status).toBe(404);
    expect(withWrongSecret.status).toBe(404);
  });

  it("answers a replay request for a room without a match as an unknown address", async () => {
    const response = await requestReplay("empty-room", `Bearer ${env.SITE_SECRET}`);

    expect(response.status).toBe(404);
  });
});
