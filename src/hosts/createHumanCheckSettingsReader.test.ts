import { describe, expect, it } from "vitest";
import { createHumanCheckSettingsReader } from "./createHumanCheckSettingsReader";

const SETTINGS = { siteKey: "key", scriptUrl: "https://check.test/api.js" };

describe("createHumanCheckSettingsReader", () => {
  it("asks the site once and remembers the settings", async () => {
    const asked: Array<string> = [];
    const read = createHumanCheckSettingsReader(async (url) => {
      asked.push(url);
      return Promise.resolve({ json: async () => Promise.resolve(SETTINGS) });
    });
    expect([await read(), await read()]).toEqual([SETTINGS, SETTINGS]);
    expect(asked).toEqual(["/api/human-check"]);
  });

  it("gives nothing when the site cannot be reached and asks again the next time", async () => {
    let isOffline = true;
    const read = createHumanCheckSettingsReader(async () =>
      isOffline
        ? Promise.reject(new Error("offline"))
        : Promise.resolve({ json: async () => Promise.resolve(SETTINGS) }),
    );
    expect(await read()).toBeNull();
    isOffline = false;
    expect(await read()).toEqual(SETTINGS);
  });
});
