import { mkdirSync } from "node:fs";
import { createTestHarness, type TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";

const SITE_SECRET = "site-secret-of-the-site-driver";

let running: TestHarness | null = null;

async function startedServer(): Promise<TestHarness> {
  if (running !== null) {
    return running;
  }
  mkdirSync("dist/client", { recursive: true });
  const server = createTestHarness({
    workers: [{ configPath: "./wrangler.jsonc", secrets: { SITE_SECRET } }],
  });
  await server.listen();
  await server.getWorker().applyD1Migrations("DB");
  running = server;
  return server;
}

async function startFresh(): Promise<TestHarness> {
  const server = await startedServer();
  await queryRows(server, "DELETE FROM rooms");
  await queryRows(server, "DELETE FROM accounts");
  return server;
}

async function close(): Promise<void> {
  const server = running;
  running = null;
  await server?.close();
}

export const SITE_SERVER = { startFresh, close };
