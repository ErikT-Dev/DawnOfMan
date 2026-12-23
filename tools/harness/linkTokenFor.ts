import type { SentEmail } from "./SentEmail.ts";
import type { SiteContext } from "./SiteContext.ts";

type EmailedLink = {
  readonly by: string;
  readonly kind: SentEmail["kind"];
  readonly isStale: boolean;
};

export function linkTokenFor(context: SiteContext, { by, kind, isStale }: EmailedLink): string {
  const tokens = context.emails
    .filter((email) => email.by === by && email.kind === kind)
    .flatMap(({ linkToken }) => (linkToken === null ? [] : [linkToken]));
  const latest = tokens.at(-1);
  const token = isStale ? (tokens.at(-2) ?? latest) : latest;
  if (token === undefined) {
    throw new Error(`${by} was sent no ${kind} link`);
  }
  return token;
}
