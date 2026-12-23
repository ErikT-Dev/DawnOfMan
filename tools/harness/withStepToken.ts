import { accountNamed } from "./accountNamed.ts";
import { keepAccount } from "./keepAccount.ts";
import type { SiteContext } from "./SiteContext.ts";

const FORGED_TOKEN = "f".repeat(64);

type StepToken = "own" | "forged" | "other";

function tokenOfAnother(context: SiteContext, name: string): string {
  const other = [...context.accounts.values()].find(
    (account) => account.name !== name && account.token !== null,
  );
  if (other?.token === undefined || other.token === null) {
    throw new Error(`no other player is logged in whose token ${name} could send`);
  }
  return other.token;
}

export async function withStepToken<T>(
  context: SiteContext,
  name: string,
  token: StepToken,
  run: () => Promise<T>,
): Promise<T> {
  if (token === "own") {
    return run();
  }
  const own = accountNamed(context, name).token;
  const sent = token === "forged" ? FORGED_TOKEN : tokenOfAnother(context, name);
  keepAccount(context, { ...accountNamed(context, name), token: sent });
  try {
    return await run();
  } finally {
    keepAccount(context, { ...accountNamed(context, name), token: own });
  }
}
