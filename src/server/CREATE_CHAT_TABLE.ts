export const CREATE_CHAT_TABLE = `CREATE TABLE IF NOT EXISTS chat_messages (
  position INTEGER PRIMARY KEY,
  account TEXT NOT NULL,
  text TEXT NOT NULL,
  sent_at INTEGER NOT NULL
)`;
