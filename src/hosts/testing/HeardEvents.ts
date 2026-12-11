import type { GameHost } from "../../shared/GameHost";
import type { GameHostEvent } from "../../shared/GameHostEvent";

export class HeardEvents {
  readonly events: Array<GameHostEvent> = [];
  readonly unsubscribe: () => void;

  constructor(host: GameHost) {
    this.unsubscribe = host.subscribe((event) => {
      this.events.push(event);
    });
  }
}
