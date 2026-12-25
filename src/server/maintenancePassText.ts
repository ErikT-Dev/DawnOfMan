export function maintenancePassText(endsAt: number): Uint8Array {
  return new TextEncoder().encode(`maintenance pass until ${String(endsAt)}`);
}
