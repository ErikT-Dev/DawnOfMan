export type ChatIntent =
  | { readonly type: "send_chat"; readonly text: string }
  | { readonly type: "mute" | "unmute"; readonly player: number };
