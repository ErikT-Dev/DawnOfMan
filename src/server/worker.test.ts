import { exports } from "cloudflare:workers";
import { expect, it } from "vitest";

it("answers a path that is neither a page nor a file with not found", async () => {
  const response = await exports.default.fetch("https://dawn-of-man.test/no-such-path");

  expect(response.status).toBe(404);
});
