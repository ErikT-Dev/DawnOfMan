export const CREATE_CHAT_TABLES = `CREATE TABLE IF NOT EXISTS chat_messages (
  id INTEGER PRIMARY KEY,
  account TEXT NOT NULL,
  action_id TEXT NOT NULL,
  text TEXT NOT NULL,
  sent_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS chat_players (
  id INTEGER PRIMARY KEY,
  account TEXT NOT NULL UNIQUE,
  username TEXT NOT NULL,
  joined_after INTEGER NOT NULL,
  is_here INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS chat_mutes (
  account TEXT NOT NULL,
  muted TEXT NOT NULL,
  PRIMARY KEY (account, muted)
) WITHOUT ROWID;`;
