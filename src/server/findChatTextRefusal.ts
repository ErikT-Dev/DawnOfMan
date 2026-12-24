import type { ChatRefusal } from "../shared/ChatRefusal";

const MOST_CHARACTERS = 200;
const MOST_BYTES = 800;
const VISIBLE_CHARACTER = /[^\p{White_Space}\p{Default_Ignorable_Code_Point}]/u;

export function findChatTextRefusal(cleanText: string): ChatRefusal | null {
  if (!VISIBLE_CHARACTER.test(cleanText)) {
    return "message_empty";
  }
  if (new TextEncoder().encode(cleanText).length > MOST_BYTES) {
    return "message_too_long";
  }
  const characters = [...new Intl.Segmenter("en").segment(cleanText)].length;
  return characters > MOST_CHARACTERS ? "message_too_long" : null;
}
