const READ_SWITCH = "SELECT EXISTS (SELECT 1 FROM maintenance) AS isOn";

export async function isUnderMaintenance(db: D1Database): Promise<boolean> {
  return (await db.prepare(READ_SWITCH).first("isOn")) === 1;
}
