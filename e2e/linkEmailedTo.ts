import { expect, type APIRequestContext } from "@playwright/test";
import { STAND_IN_SERVER } from "./STAND_IN_SERVER";

type EmailedLink = {
  readonly kind: "confirm" | "reset";
  readonly address: string;
};

async function textsSentTo(
  request: APIRequestContext,
  address: string,
): Promise<ReadonlyArray<string>> {
  const response = await request.get(`${STAND_IN_SERVER.url}/emails`);
  const emails: unknown = await response.json();
  return Array.isArray(emails)
    ? emails
        .filter((email: unknown) => JSON.stringify(email).includes(address))
        .map((email: unknown) => JSON.stringify(email))
    : [];
}

export async function linkEmailedTo(
  request: APIRequestContext,
  { kind, address }: EmailedLink,
): Promise<string> {
  const link = new RegExp(`https?://[^\\s"\\\\]+/#${kind}=[0-9a-f]+`, "u");
  let found: string | undefined;
  await expect
    .poll(async () => {
      const texts = await textsSentTo(request, address);
      found = texts.map((text) => link.exec(text)?.[0]).findLast((match) => match !== undefined);
      return found;
    })
    .toBeDefined();
  return found ?? "";
}
