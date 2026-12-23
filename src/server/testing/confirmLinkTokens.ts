import { emailsTo } from "./emailsTo";

const CONFIRM_LINK = /https:\/\/dawn-of-man\.test\/#confirm=(?<token>[0-9a-f]{64})\n/u;

export async function confirmLinkTokens(address: string): Promise<ReadonlyArray<string>> {
  const emails = await emailsTo(address);
  return emails.flatMap(({ text }) => CONFIRM_LINK.exec(text)?.groups?.["token"] ?? []);
}
