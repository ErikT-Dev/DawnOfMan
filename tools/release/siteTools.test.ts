import { execFile } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterAll, beforeAll, expect, it } from "vitest";

const SECRET = "right-one";
const WRONG_SECRET = "another-one";

let isUnderMaintenance = true;
const site = createServer((request, response) => {
  if (request.url !== "/site/maintenance" || request.headers.authorization !== `Bearer ${SECRET}`) {
    response.writeHead(404).end("Not found");
    return;
  }
  if (request.method === "POST") {
    isUnderMaintenance = false;
  }
  response.end(
    JSON.stringify({ isUnderMaintenance, inProgress: 0, testMatchesInProgress: 0, openRooms: 0 }),
  );
});
const folder = mkdtempSync(join(tmpdir(), "release-"));

beforeAll(async () => {
  await new Promise<void>((done) => {
    site.listen(0, "127.0.0.1", done);
  });
  const address = site.address();
  const port = typeof address === "object" && address !== null ? address.port : 0;
  const liveUrl = `http://127.0.0.1:${String(port)}`;
  writeFileSync(join(folder, "kit.json"), JSON.stringify({ liveUrl }));
});

afterAll(() => {
  site.close();
  rmSync(folder, { recursive: true, force: true });
});

async function runTool(
  tool: string,
  secret: string,
): Promise<{ readonly isPassed: boolean; readonly output: string }> {
  return new Promise((done) => {
    execFile(
      process.execPath,
      [resolve("tools/release", tool)],
      { cwd: folder, env: { ...process.env, SITE_SECRET: secret } },
      (error, stdout, stderr) => {
        done({ isPassed: error === null, output: `${stdout}${stderr}` });
      },
    );
  });
}

it("tries the secret without switching anything, and never prints it", async () => {
  const [right, wrong, missing, broken] = await Promise.all([
    runTool("siteSecretTool.ts", `${SECRET}\n`),
    runTool("siteSecretTool.ts", WRONG_SECRET),
    runTool("siteSecretTool.ts", ""),
    runTool("siteSecretTool.ts", `${WRONG_SECRET}\n${WRONG_SECRET}`),
  ]);
  expect(right).toEqual({ isPassed: true, output: "The secret opens the live site.\n" });
  expect(wrong.isPassed).toBe(false);
  expect(wrong.output).toContain("refuses this secret");
  expect(missing.isPassed).toBe(false);
  expect(missing.output).toContain("secret is missing");
  expect(broken.isPassed).toBe(false);
  expect(broken.output).toContain("not one line");
  expect(wrong.output + broken.output).not.toContain(WRONG_SECRET);
  expect(isUnderMaintenance).toBe(true);
});

it("switches maintenance off, or fails and names the command to do it by hand", async () => {
  writeFileSync(join(folder, ".env.site-secret"), `${SECRET}\r\n`);
  const wrong = await runTool("maintenanceOffTool.ts", WRONG_SECRET);
  expect(wrong.isPassed).toBe(false);
  expect(wrong.output).toContain("MAINTENANCE IS STILL ON");
  expect(wrong.output).toContain("npm run maintenance:off");
  expect(wrong.output).not.toContain(WRONG_SECRET);
  expect(isUnderMaintenance).toBe(true);
  expect(await runTool("maintenanceOffTool.ts", "")).toEqual({
    isPassed: true,
    output: "Maintenance is off: the site is open.\n",
  });
  expect(isUnderMaintenance).toBe(false);
});
