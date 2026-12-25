export type MaintenanceState = {
  readonly isUnderMaintenance: boolean;
  readonly inProgress: number;
  readonly testMatchesInProgress: number;
  readonly openRooms: number;
};
