import { connect } from "node:net";
import { expect, it } from "vitest";
import { BLOCKED_PORTS } from "./BLOCKED_PORTS.ts";
import { holdBlockedPorts } from "./holdBlockedPorts.ts";

function isTaken(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const connection = connect(port, "127.0.0.1");
    connection.once("connect", () => {
      connection.destroy();
      resolve(true);
    });
    connection.once("error", () => {
      resolve(false);
    });
  });
}

it("names only ports that fetch refuses to connect to", async () => {
  const causes = await Promise.all(
    BLOCKED_PORTS.map(async (port) =>
      fetch(`http://127.0.0.1:${String(port)}`).then(
        () => "connected",
        (error: unknown) => (error instanceof Error ? String(error.cause) : "unknown"),
      ),
    ),
  );
  expect(new Set(causes)).toEqual(new Set(["Error: bad port"]));
});

it("takes every blocked port, also while another run holds them", async () => {
  const release = await holdBlockedPorts();
  const releaseSecond = await holdBlockedPorts();
  expect(await Promise.all(BLOCKED_PORTS.map(isTaken))).toEqual(BLOCKED_PORTS.map(() => true));
  await releaseSecond();
  await release();
});
