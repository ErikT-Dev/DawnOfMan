import { createExecutionContext } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { serveSite } from "./serveSite";

const CONTACT_ADDRESS_URL = "https://dawn-of-man.test/api/contact-address";
const CONTACT = { CONTACT_ADDRESS: "us@example.com" };
const NO_CONTACT = { CONTACT_ADDRESS: "" };

async function answerTo(
  request: Request,
  settings: Readonly<Record<string, string>>,
): Promise<Response | null> {
  return serveSite(request, { ...env, ...settings }, createExecutionContext());
}

describe("the contact address of the privacy notice", () => {
  it("goes to everyone, and nothing else with it", async () => {
    const response = await answerTo(new Request(CONTACT_ADDRESS_URL), CONTACT);

    expect(await response?.json()).toEqual({ address: "us@example.com" });
  });

  it("is not found while the site has none", async () => {
    const response = await answerTo(new Request(CONTACT_ADDRESS_URL), NO_CONTACT);

    expect(response).toBeNull();
  });

  it("is only read, never posted", async () => {
    const request = new Request(CONTACT_ADDRESS_URL, { method: "POST" });

    expect(await answerTo(request, CONTACT)).toBeNull();
  });
});
