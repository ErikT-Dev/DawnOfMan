import type { HumanCheckAnswer } from "./HumanCheckAnswer";

type AnswerReceiver = (answer: HumanCheckAnswer) => void;

export class HumanCheckDesk {
  private readonly listeners = new Set<() => void>();
  private waiting: AnswerReceiver | null = null;
  private asked = 0;

  readonly openCheckNumber = (): number | null => (this.waiting === null ? null : this.asked);

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  readonly ask = async (): Promise<HumanCheckAnswer> => {
    this.answer({ kind: "cancelled" });
    return new Promise((resolve) => {
      this.asked += 1;
      this.wait(resolve);
    });
  };

  readonly answer = (answer: HumanCheckAnswer): void => {
    const receiver = this.waiting;
    if (receiver !== null) {
      this.wait(null);
      receiver(answer);
    }
  };

  private wait(receiver: AnswerReceiver | null): void {
    this.waiting = receiver;
    for (const listener of [...this.listeners]) {
      listener();
    }
  }
}
