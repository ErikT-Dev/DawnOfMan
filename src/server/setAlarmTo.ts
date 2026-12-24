export async function setAlarmTo(
  storage: DurableObjectStorage,
  deadline: number | null,
): Promise<void> {
  if ((await storage.getAlarm()) === deadline) {
    return;
  }
  await (deadline === null ? storage.deleteAlarm() : storage.setAlarm(deadline));
}
