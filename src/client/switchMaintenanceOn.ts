import type { MaintenanceAnswer } from "../hosts/MaintenanceAnswer";
import type { MaintenanceState } from "../shared/MaintenanceState";

const STEPS_THAT_MAY_CLOSE_NOTHING = 3;

export async function switchMaintenanceOn(
  closeSomeRooms: () => Promise<MaintenanceAnswer>,
  onStep: (state: MaintenanceState) => void,
): Promise<MaintenanceAnswer> {
  let stepsLeft = STEPS_THAT_MAY_CLOSE_NOTHING;
  let answer = await closeSomeRooms();
  while (answer.ok && answer.value.openRooms > 0 && stepsLeft > 0) {
    const { openRooms } = answer.value;
    onStep(answer.value);
    answer = await closeSomeRooms();
    if (answer.ok && answer.value.openRooms >= openRooms) {
      stepsLeft -= 1;
    }
  }
  return answer;
}
