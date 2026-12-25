import { describe, expect, it } from "vitest";
import { readSiteStatus } from "./readSiteStatus";
import type { SiteStatus } from "./SiteStatus";

async function statusFrom(answer: unknown): Promise<SiteStatus> {
  return readSiteStatus(async () => Promise.resolve({ json: async () => Promise.resolve(answer) }));
}

describe("readSiteStatus", () => {
  it("asks the site whether maintenance closes it to this browser", async () => {
    const asked: Array<string> = [];
    await readSiteStatus(async (url) => {
      asked.push(url);
      return Promise.reject(new Error("offline"));
    });
    expect(asked).toEqual(["/api/site-status"]);
    expect(await statusFrom({ isUnderMaintenance: true })).toBe("closed");
    expect(await statusFrom({ isUnderMaintenance: false })).toBe("open");
  });

  it("says that the site cannot be reached when no readable answer comes", async () => {
    expect(await statusFrom("Not found")).toBe("unreachable");
    expect(await readSiteStatus(async () => Promise.reject(new Error("offline")))).toBe(
      "unreachable",
    );
  });
});
