import { emailsTo } from "./emailsTo";

const LINK = /https:\/\/dawn-of-man\.test\/#(?<kind>[a-z]+)=(?<token>[0-9a-f]{64})\n/u;

export async function linkTokensTo(
  address: string,
  kind: "confirm" | "reset",
): Promise<ReadonlyArray<string>> {
  const links = (await emailsTo(address)).map(({ text }) => LINK.exec(text)?.groups);
  return links.flatMap((link) => (link?.["kind"] === kind ? (link["token"] ?? []) : []));
}
