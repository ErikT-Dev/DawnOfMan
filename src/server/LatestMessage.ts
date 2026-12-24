import { isOpen } from "./isOpen";

export class LatestMessage {
  private text: string | null = null;

  isKnown(): boolean {
    return this.text !== null;
  }

  forget(): void {
    this.text = null;
  }

  sendIfChanged(message: object, connections: ReadonlyArray<WebSocket>): boolean {
    const text = JSON.stringify(message);
    if (text === this.text) {
      return false;
    }
    this.text = text;
    for (const connection of connections) {
      connection.send(text);
    }
    return true;
  }

  sendAgainTo(connection: WebSocket): void {
    if (this.text !== null && isOpen(connection)) {
      connection.send(this.text);
    }
  }
}
