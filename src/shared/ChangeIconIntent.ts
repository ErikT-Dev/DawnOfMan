import type { SiteEnvelope } from "./SiteEnvelope";

export type ChangeIconIntent = SiteEnvelope & {
  readonly type: "change_icon";
  readonly icon: {
    readonly picture: string;
    readonly color: string;
    readonly background: string;
  };
};
