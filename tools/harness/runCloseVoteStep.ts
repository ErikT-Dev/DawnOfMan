import { postAs } from "./postAs.ts";
import { runningRoomCodeFor } from "./runningRoomCodeFor.ts";
import type { SiteContext } from "./SiteContext.ts";
import type { SiteReply } from "./SiteReply.ts";
import type { SiteStep } from "./SiteStep.ts";

type CloseVoteStep = Extract<
  SiteStep,
  { readonly action: "call_close_vote" | "answer_close_vote" }
>;

export async function runCloseVoteStep(
  context: SiteContext,
  step: CloseVoteStep,
): Promise<SiteReply> {
  const code = await runningRoomCodeFor(context, step.as);
  return step.action === "call_close_vote"
    ? postAs(context, step.as, step.action, { code })
    : postAs(context, step.as, step.action, { code, answer: step.answer });
}
