import { mutePlayer } from "./mutePlayer.ts";
import type { RoomRequestStep } from "./RoomRequestStep.ts";
import { sendChat } from "./sendChat.ts";
import { sendRematch } from "./sendRematch.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function runRoomRequestStep(
  context: SiteContext,
  step: RoomRequestStep,
): Promise<string> {
  switch (step.action) {
    case "send_chat":
      return sendChat(context, step.as, step.text);
    case "mute":
    case "unmute":
      return mutePlayer(context, step.as, step);
    case "ask_rematch":
      return sendRematch(context, step.as, { type: "ask_rematch" });
    case "answer_rematch":
      return sendRematch(context, step.as, { type: "answer_rematch", answer: step.answer });
  }
}
