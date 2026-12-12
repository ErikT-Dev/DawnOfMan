import * as v from "valibot";

const CHAT_MESSAGE_SCHEMA = v.object({ type: v.literal("chat"), text: v.string() });

export function chatTextsIn(messages: ReadonlyArray<string>): ReadonlyArray<string> {
  return messages.flatMap((raw) => {
    const message = v.safeParse(v.pipe(v.string(), v.parseJson(), CHAT_MESSAGE_SCHEMA), raw);
    return message.success ? [message.output.text] : [];
  });
}
