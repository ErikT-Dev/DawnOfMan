export class UpdateQueue {
  private latest: Promise<void> = Promise.resolve();

  async afterEarlier(update: () => Promise<void>): Promise<void> {
    const earlier = this.latest;
    const updating = (async (): Promise<void> => {
      await Promise.allSettled([earlier]);
      await update();
    })();
    this.latest = updating;
    await updating;
  }
}
