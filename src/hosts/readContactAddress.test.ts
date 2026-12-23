import { describe, expect, it } from "vitest";
import { readContactAddress } from "./readContactAddress";

describe("readContactAddress", () => {
  it("asks the site for the contact address", async () => {
    const asked: Array<string> = [];
    const address = await readContactAddress(async (url) => {
      asked.push(url);
      return Promise.resolve({ json: async () => Promise.resolve({ address: "us@example.com" }) });
    });
    expect(address).toBe("us@example.com");
    expect(asked).toEqual(["/api/contact-address"]);
  });

  it("gives nothing when the site cannot be reached or has no address", async () => {
    expect(await readContactAddress(async () => Promise.reject(new Error("offline")))).toBeNull();
    expect(
      await readContactAddress(async () =>
        Promise.resolve({ json: async () => Promise.reject(new SyntaxError("Not found")) }),
      ),
    ).toBeNull();
  });
});
